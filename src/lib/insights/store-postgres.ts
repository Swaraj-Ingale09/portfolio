/**
 * Postgres backend for visitor insights (Neon / Vercel Postgres / Supabase or
 * a local `postgres` server). Selected automatically when `DATABASE_URL`
 * (or `PGHOST`) is configured.
 *
 * Schema is created idempotently on first use — no migration step to run.
 * Every query is parameterised (SQL-injection safe) and every failure degrades
 * into a readable dashboard note instead of a broken page.
 */

import postgres from "postgres";
import type { InsightsQuery, InsightsSnapshot, Lead, VisitorEvent } from "./types";
import { buildSnapshot, newId, type InsightsStore, type SnapshotInput } from "./store";

const MAX_EVENT_ROWS = 50_000;
const MAX_LEAD_ROWS = 5_000;

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS insight_events (
    id          text PRIMARY KEY,
    ts          timestamptz NOT NULL,
    visitor_id  text NOT NULL,
    ip          text NOT NULL,
    country     text,
    region      text,
    city        text,
    lat         double precision,
    lng         double precision,
    timezone    text,
    edge        text,
    browser     text,
    os          text,
    device      text,
    ua          text,
    path        text NOT NULL,
    referrer    text,
    lang        text,
    viewport    text
  );

  CREATE INDEX IF NOT EXISTS insight_events_ts_idx ON insight_events (ts DESC);
  CREATE INDEX IF NOT EXISTS insight_events_visitor_idx ON insight_events (visitor_id);

  CREATE TABLE IF NOT EXISTS insight_leads (
    id          text PRIMARY KEY,
    ts          timestamptz NOT NULL,
    visitor_id  text,
    ip          text NOT NULL,
    country     text,
    region      text,
    city        text,
    lat         double precision,
    lng         double precision,
    timezone    text,
    edge        text,
    browser     text,
    os          text,
    device      text,
    ua          text,
    path        text NOT NULL,
    referrer    text,
    lang        text,
    viewport    text,
    name        text NOT NULL,
    email       text NOT NULL,
    subject     text,
    message     text
  );

  CREATE INDEX IF NOT EXISTS insight_leads_ts_idx ON insight_leads (ts DESC);
`;

function needsSsl(connectionString: string): boolean {
  try {
    const host = new URL(connectionString).hostname.toLowerCase();
    return !(
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host === "0.0.0.0" ||
      host.endsWith(".local")
    );
  } catch {
    return false;
  }
}

function createConnection(): postgres.Sql {
  const connectionString = process.env.DATABASE_URL?.trim();

  if (connectionString) {
    return postgres(connectionString, {
      max: 5,
      connect_timeout: 10,
      // Transaction-pooled endpoints (Neon/PgBouncer) reject prepared statements.
      prepare: false,
      ...(needsSsl(connectionString) ? { ssl: "require" as const } : {}),
      onnotice: () => {},
    });
  }

  return postgres({
    host: process.env.PGHOST || "localhost",
    port: Number.parseInt(process.env.PGPORT ?? "5432", 10),
    database: process.env.PGDATABASE || "portfolio",
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || process.env.DB_PASSWORD || "",
    max: 5,
    connect_timeout: 10,
    prepare: false,
    onnotice: () => {},
  });
}

/* ───────────────────────────── row mapping ──────────────────────────────── */

function text(value: unknown): string | null {
  if (value === null || value === undefined) return null;
  const asString = typeof value === "string" ? value : String(value);
  return asString.length > 0 ? asString : null;
}

function requiredText(value: unknown, fallback = ""): string {
  return text(value) ?? fallback;
}

function numberOrNull(value: unknown): number | null {
  if (value === null || value === undefined) return null;
  const parsed = typeof value === "number" ? value : Number.parseFloat(String(value));
  return Number.isFinite(parsed) ? parsed : null;
}

function timestamp(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  const parsed = new Date(String(value));
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

interface Row {
  id: string;
  ts: string;
  visitor_id: string | null;
  ip: string;
  country: string | null;
  region: string | null;
  city: string | null;
  lat: number | null;
  lng: number | null;
  timezone: string | null;
  edge: string | null;
  browser: string | null;
  os: string | null;
  device: string | null;
  ua: string | null;
  path: string;
  referrer: string | null;
  lang: string | null;
  viewport: string | null;
  name?: string;
  email?: string;
  subject?: string | null;
  message?: string | null;
}

function toVisitContext(row: Row) {
  return {
    ip: requiredText(row.ip, "unknown"),
    country: text(row.country)?.toUpperCase() ?? null,
    region: text(row.region),
    city: text(row.city),
    lat: numberOrNull(row.lat),
    lng: numberOrNull(row.lng),
    timezone: text(row.timezone),
    edge: text(row.edge),
    browser: text(row.browser),
    os: text(row.os),
    device: text(row.device),
    ua: text(row.ua),
    path: requiredText(row.path, "/"),
    referrer: text(row.referrer),
    lang: text(row.lang),
    viewport: text(row.viewport),
  };
}

function toEvent(row: Row): VisitorEvent {
  return {
    id: requiredText(row.id, newId()),
    ts: timestamp(row.ts),
    visitorId: requiredText(row.visitor_id, "unknown"),
    ...toVisitContext(row),
  };
}

function toLead(row: Row): Lead {
  return {
    id: requiredText(row.id, newId()),
    ts: timestamp(row.ts),
    visitorId: text(row.visitor_id),
    name: requiredText(row.name),
    email: requiredText(row.email),
    subject: text(row.subject) ?? "",
    message: text(row.message) ?? "",
    ...toVisitContext(row),
  };
}

/* ─────────────────────────────── store ──────────────────────────────────── */

export async function createPostgresStore(): Promise<InsightsStore> {
  const sql = createConnection();

  // Idempotent schema bootstrap — fails fast (and falls back) when the
  // database is unreachable, so the dashboard always renders something.
  await sql.unsafe(SCHEMA);

  let degraded: string | null = null;

  const snapshot = (input: Omit<SnapshotInput, "backend" | "persistent" | "note">) => ({
    ...buildSnapshot({
      ...input,
      backend: "postgres" as const,
      persistent: true,
      note: degraded
        ? `Postgres unreachable (${degraded}) — no data was read.`
        : "Postgres — persistent history across deploys.",
    }),
  });

  return {
    backend: "postgres",
    persistent: true,
    get note() {
      return degraded
        ? `Postgres unreachable (${degraded}) — no data was read.`
        : "Postgres — persistent history across deploys.";
    },

    async insertEvent(event) {
      try {
        await sql`
          INSERT INTO insight_events (
            id, ts, visitor_id, ip, country, region, city, lat, lng, timezone, edge,
            browser, os, device, ua, path, referrer, lang, viewport
          ) VALUES (
            ${event.id}, ${event.ts}, ${event.visitorId}, ${event.ip}, ${event.country},
            ${event.region}, ${event.city}, ${event.lat}, ${event.lng}, ${event.timezone},
            ${event.edge}, ${event.browser}, ${event.os}, ${event.device}, ${event.ua},
            ${event.path}, ${event.referrer}, ${event.lang}, ${event.viewport}
          )
          ON CONFLICT (id) DO NOTHING
        `;
        degraded = null;
      } catch (error) {
        degraded = describeError(error);
        console.error("[insights] Failed to insert event:", error);
      }
    },

    async insertLead(lead) {
      try {
        await sql`
          INSERT INTO insight_leads (
            id, ts, visitor_id, ip, country, region, city, lat, lng, timezone, edge,
            browser, os, device, ua, path, referrer, lang, viewport, name, email, subject, message
          ) VALUES (
            ${lead.id}, ${lead.ts}, ${lead.visitorId}, ${lead.ip}, ${lead.country},
            ${lead.region}, ${lead.city}, ${lead.lat}, ${lead.lng}, ${lead.timezone},
            ${lead.edge}, ${lead.browser}, ${lead.os}, ${lead.device}, ${lead.ua},
            ${lead.path}, ${lead.referrer}, ${lead.lang}, ${lead.viewport},
            ${lead.name}, ${lead.email}, ${lead.subject}, ${lead.message}
          )
          ON CONFLICT (id) DO NOTHING
        `;
        degraded = null;
      } catch (error) {
        degraded = describeError(error);
        console.error("[insights] Failed to insert lead:", error);
      }
    },

    async load(query: InsightsQuery): Promise<InsightsSnapshot> {
      try {
        const [eventRows, leadRows] = await Promise.all([
          sql`SELECT * FROM insight_events ORDER BY ts DESC LIMIT ${MAX_EVENT_ROWS}`,
          sql`SELECT * FROM insight_leads ORDER BY ts DESC LIMIT ${MAX_LEAD_ROWS}`,
        ]);
        degraded = null;

        return snapshot({
          events: (eventRows as unknown as Row[]).map(toEvent),
          leads: (leadRows as unknown as Row[]).map(toLead),
          query,
        });
      } catch (error) {
        degraded = describeError(error);
        console.error("[insights] Failed to read insights:", error);
        return snapshot({ events: [], leads: [], query });
      }
    },
  };
}

function describeError(error: unknown): string {
  if (error instanceof Error) return error.message.slice(0, 160);
  return String(error).slice(0, 160);
}
