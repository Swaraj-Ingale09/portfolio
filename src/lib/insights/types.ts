/**
 * Shared shapes for the private visitor-insights feature.
 *
 * `VisitContext` is the single snapshot of "what we know about a request" and
 * is captured server-side only (never from client-supplied identity data).
 */

export interface VisitContext {
  ip: string;
  country: string | null;
  region: string | null;
  city: string | null;
  lat: number | null;
  lng: number | null;
  timezone: string | null;
  /** Vercel edge colo, e.g. `bom1` (from `x-vercel-id`). */
  edge: string | null;
  browser: string | null;
  os: string | null;
  device: string | null;
  ua: string | null;
  path: string;
  referrer: string | null;
  lang: string | null;
  /** `WIDTHxHEIGHT` of the visitor viewport when known. */
  viewport: string | null;
}

export interface VisitorEvent extends VisitContext {
  id: string;
  /** ISO-8601 timestamp. */
  ts: string;
  /** Opaque first-party id (cookie) used for unique-visitor counts. */
  visitorId: string;
}

export interface Lead extends VisitContext {
  id: string;
  ts: string;
  visitorId: string | null;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type InsightsRange = "24h" | "7d" | "30d" | "all";

export interface InsightsQuery {
  range: InsightsRange;
  /** Free-text search over ip / location / path / browser. */
  q?: string;
  country?: string;
}

export interface StatBucket {
  key: string;
  count: number;
}

export interface InsightsStats {
  totalEvents: number;
  uniqueVisitors: number;
  todayEvents: number;
  totalLeads: number;
  /** Newest-first daily counts for the last 14 days (UTC dates). */
  series: { date: string; count: number }[];
  topCountries: StatBucket[];
  topPages: StatBucket[];
  topBrowsers: StatBucket[];
  topCities: StatBucket[];
}

export interface InsightsSnapshot {
  backend: "postgres" | "file";
  /** True when history survives a redeploy (Postgres). */
  persistent: boolean;
  /** Human-readable storage note shown in the dashboard. */
  note: string;
  generatedAt: string;
  events: VisitorEvent[];
  leads: Lead[];
  stats: InsightsStats;
  countries: string[];
  /** Events matched by the filter vs. events returned (capped). */
  matched: number;
}
