/**
 * Pure aggregation helpers — shared by every storage backend so the numbers
 * shown in the dashboard are identical no matter where events are persisted.
 */

import type {
  InsightsRange,
  InsightsStats,
  Lead,
  StatBucket,
  VisitContext,
  VisitorEvent,
} from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;
const SERIES_DAYS = 14;
const TOP_N = 5;

export function rangeToCutoff(range: InsightsRange, now = new Date()): number {
  if (range === "all") return 0;
  const hours = range === "24h" ? 24 : range === "7d" ? 24 * 7 : 24 * 30;
  return now.getTime() - hours * 60 * 60 * 1000;
}

function topBuckets(values: Array<string | null | undefined>, limit = TOP_N): StatBucket[] {
  const counts = new Map<string, number>();
  for (const value of values) {
    if (!value) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .slice(0, limit);
}

function utcDayKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function computeStats(
  events: VisitorEvent[],
  leads: Lead[],
  now = new Date()
): InsightsStats {
  const todayKey = utcDayKey(now);

  const series: InsightsStats["series"] = [];
  const perDay = new Map<string, number>();
  for (const event of events) {
    const key = event.ts.slice(0, 10);
    perDay.set(key, (perDay.get(key) ?? 0) + 1);
  }
  for (let index = SERIES_DAYS - 1; index >= 0; index -= 1) {
    const day = new Date(now.getTime() - index * DAY_MS);
    const key = utcDayKey(day);
    series.push({ date: key, count: perDay.get(key) ?? 0 });
  }

  const uniqueVisitors = new Set<string>();
  let todayEvents = 0;
  for (const event of events) {
    if (event.visitorId) uniqueVisitors.add(event.visitorId);
    if (event.ts.slice(0, 10) === todayKey) todayEvents += 1;
  }

  return {
    totalEvents: events.length,
    uniqueVisitors: uniqueVisitors.size,
    todayEvents,
    totalLeads: leads.length,
    series,
    topCountries: topBuckets(events.map((event) => event.country)),
    topPages: topBuckets(
      events.map((event) => event.path),
      6
    ),
    topBrowsers: topBuckets(events.map((event) => event.browser)),
    topCities: topBuckets(events.map((event) => event.city)),
  };
}

/** Case-insensitive search across the fields an owner actually scans. */
export function matchesQuery(
  event: VisitContext & { visitorId?: string | null },
  rawQuery: string | undefined,
  country: string | undefined
): boolean {
  if (country && country !== "all" && (event.country ?? "") !== country) return false;

  const query = rawQuery?.trim().toLowerCase();
  if (!query) return true;

  return [
    event.ip,
    event.city,
    event.region,
    event.country,
    event.path,
    event.referrer,
    event.browser,
    event.os,
    event.device,
    event.edge,
    event.visitorId,
  ]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(query));
}

export function filterRange<T extends { ts: string }>(
  rows: T[],
  range: InsightsRange,
  now = new Date()
): T[] {
  const cutoff = rangeToCutoff(range, now);
  if (cutoff === 0) return rows;
  return rows.filter((row) => Date.parse(row.ts) >= cutoff);
}
