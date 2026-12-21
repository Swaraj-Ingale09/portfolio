/**
 * Storage layer for visitor insights.
 *
 * Two interchangeable backends behind one interface:
 *   • `postgres` — used automatically when `DATABASE_URL` is set (Neon /
 *     Vercel Postgres / Supabase free tiers). History survives deploys.
 *   • `file`      — append-only JSONL under `.data/`, used for local dev and
 *     as a safe fallback so the feature never hard-fails. On serverless hosts
 *     that filesystem is ephemeral, which is why the dashboard states which
 *     backend is active.
 *
 * Reads are bounded (newest N rows) — a personal portfolio never needs more,
 * and it keeps both backends fast without aggregate queries.
 */

import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import type {
  InsightsQuery,
  InsightsSnapshot,
  Lead,
  VisitorEvent,
} from "./types";
import { computeStats, filterRange, matchesQuery } from "./stats";

const EVENT_PAGE_SIZE = 300;
const LEAD_PAGE_SIZE = 200;
const MAX_ROWS_PER_FILE = 50_000;

export interface InsightsStore {
  backend: "postgres" | "file";
  /** `true` when history survives a redeploy. */
  persistent: boolean;
  /** Owner-facing description of where the data lives. */
  note: string;
  insertEvent(event: VisitorEvent): Promise<void>;
  insertLead(lead: Lead): Promise<void>;
  load(query: InsightsQuery): Promise<InsightsSnapshot>;
}

export function newId(): string {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/* ────────────────────────────── file backend ────────────────────────────── */

class FileStore implements InsightsStore {
  readonly backend = "file" as const;
  readonly persistent = false;
  readonly note: string;

  private readonly directory: string;
  private writeFailure: string | null = null;

  constructor(note: string) {
    this.note = note;
    this.directory = process.env.INSIGHTS_DATA_DIR?.trim() || path.join(process.cwd(), ".data");
  }

  private file(name: "events" | "leads"): string {
    return path.join(this.directory, `${name}.jsonl`);
  }

  private async read(name: "events" | "leads"): Promise<Array<Record<string, unknown>>> {
    try {
      const raw = await readFile(this.file(name), "utf8");
      const lines = raw.split("\n").filter(Boolean);
      const tail = lines.length > MAX_ROWS_PER_FILE ? lines.slice(-MAX_ROWS_PER_FILE) : lines;
      const rows: Array<Record<string, unknown>> = [];
      for (const line of tail) {
        try {
          rows.push(JSON.parse(line) as Record<string, unknown>);
        } catch {
          // Ignore a partially-written trailing line.
        }
      }
      return rows;
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") {
        console.error(`[insights] Could not read ${name}.jsonl:`, error);
      }
      return [];
    }
  }

  private async append(name: "events" | "leads", row: unknown): Promise<void> {
    try {
      await mkdir(this.directory, { recursive: true });
      await appendFile(this.file(name), `${JSON.stringify(row)}\n`, "utf8");
      this.writeFailure = null;
    } catch (error) {
      // Serverless filesystems are read-only — never let tracking break a page.
      this.writeFailure =
        error instanceof Error ? error.message : "local filesystem is not writable";
      console.error(`[insights] Could not append to ${name}.jsonl:`, error);
    }
  }

  async insertEvent(event: VisitorEvent): Promise<void> {
    await this.append("events", event);
  }

  async insertLead(lead: Lead): Promise<void> {
    await this.append("leads", lead);
  }

  async load(query: InsightsQuery): Promise<InsightsSnapshot> {
    const [rawEvents, rawLeads] = await Promise.all([this.read("events"), this.read("leads")]);

    const events = rawEvents
      .map((row) => row as unknown as VisitorEvent)
      .sort((a, b) => (a.ts < b.ts ? 1 : a.ts > b.ts ? -1 : 0));
    const leads = rawLeads
      .map((row) => row as unknown as Lead)
      .sort((a, b) => (a.ts < b.ts ? 1 : a.ts > b.ts ? -1 : 0));

    return buildSnapshot({
      backend: this.backend,
      persistent: this.persistent,
      note: this.writeFailure
        ? `Local file storage is not writable (${this.writeFailure}). Set DATABASE_URL for persistent history.`
        : this.note,
      events,
      leads,
      query,
    });
  }
}

/* ────────────────────────────── snapshot helper ─────────────────────────── */

export interface SnapshotInput {
  backend: "postgres" | "file";
  persistent: boolean;
  note: string;
  events: VisitorEvent[];
  leads: Lead[];
  query: InsightsQuery;
}

export function buildSnapshot(input: SnapshotInput): InsightsSnapshot {
  const rangedEvents = filterRange(input.events, input.query.range);
  const rangedLeads = filterRange(input.leads, input.query.range);

  const matchedEvents = rangedEvents.filter((event) =>
    matchesQuery(event, input.query.q, input.query.country)
  );
  const matchedLeads = rangedLeads.filter((lead) =>
    matchesQuery(lead, input.query.q, input.query.country)
  );

  const countries = [
    ...new Set(rangedEvents.map((event) => event.country).filter(Boolean)),
  ].sort() as string[];

  return {
    backend: input.backend,
    persistent: input.persistent,
    note: input.note,
    generatedAt: new Date().toISOString(),
    events: matchedEvents.slice(0, EVENT_PAGE_SIZE),
    leads: matchedLeads.slice(0, LEAD_PAGE_SIZE),
    stats: computeStats(matchedEvents, matchedLeads),
    countries,
    matched: matchedEvents.length,
  };
}

/* ─────────────────────────────── factory ────────────────────────────────── */

let storePromise: Promise<InsightsStore> | null = null;

export function getStore(): Promise<InsightsStore> {
  storePromise ??= createStore();
  return storePromise;
}

async function createStore(): Promise<InsightsStore> {
  const configured =
    Boolean(process.env.DATABASE_URL?.trim()) || Boolean(process.env.PGHOST?.trim());

  if (configured) {
    try {
      const { createPostgresStore } = await import("./store-postgres");
      return await createPostgresStore();
    } catch (error) {
      console.error("[insights] Postgres store unavailable, falling back to file store:", error);
      return new FileStore(
        `DATABASE_URL is set but unreachable — showing the local file store instead.`
      );
    }
  }

  return new FileStore(
    `Local file store (set DATABASE_URL to keep history across deploys).` +
      (process.env.NODE_ENV === "production"
        ? " File storage is ephemeral on serverless hosts."
        : "")
  );
}
