/** Display-only helpers for the insights dashboard (pure, dependency-free). */

import type { VisitContext } from "@/lib/insights/types";

const RELATIVE_STEPS: Array<[number, Intl.RelativeTimeFormatUnit]> = [
  [60, "second"],
  [3600, "minute"],
  [86_400, "hour"],
  [604_800, "day"],
  [2_592_000, "week"],
  [31_536_000, "month"],
];

const relativeFormatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const dateTimeFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function relativeTime(iso: string): string {
  const timestamp = Date.parse(iso);
  if (Number.isNaN(timestamp)) return "—";
  const deltaSeconds = Math.round((timestamp - Date.now()) / 1000);
  const magnitude = Math.abs(deltaSeconds);

  for (const [limit, unit] of RELATIVE_STEPS) {
    if (magnitude < limit) {
      const divisor = unit === "second" ? 1 : unit === "minute" ? 60 : unit === "hour" ? 3600 : unit === "day" ? 86_400 : unit === "week" ? 604_800 : 2_592_000;
      return relativeFormatter.format(Math.round(deltaSeconds / divisor), unit);
    }
  }
  return relativeFormatter.format(Math.round(deltaSeconds / 31_536_000), "year");
}

export function formatDateTime(iso: string): string {
  const timestamp = Date.parse(iso);
  return Number.isNaN(timestamp) ? "—" : dateTimeFormatter.format(timestamp);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en").format(value);
}

/** 🇮🇳 from an ISO-3166-1 alpha-2 code (returns "" when unavailable). */
export function flagEmoji(country: string | null | undefined): string {
  if (!country || country.length !== 2 || !/^[a-z]{2}$/i.test(country)) return "";
  return String.fromCodePoint(
    ...country
      .toUpperCase()
      .split("")
      .map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65)
  );
}

export function locationLabel(row: Pick<VisitContext, "city" | "region" | "country">): string {
  const parts = [row.city, row.region, row.country].filter(Boolean);
  if (parts.length === 0) return "—";
  // Avoid "Pune, Maharashtra, MH" style duplication when region == country.
  const deduped = parts.filter((part, index) => parts.indexOf(part) === index);
  return deduped.join(", ");
}

export function deviceLabel(
  row: Pick<VisitContext, "browser" | "os" | "device">
): string {
  return [row.browser, row.os, row.device].filter(Boolean).join(" · ") || "Unknown";
}

export function shortId(id: string | null | undefined): string {
  if (!id) return "—";
  return id.length > 12 ? `${id.slice(0, 8)}…` : id;
}

export function hostOf(referrer: string | null | undefined): string {
  if (!referrer) return "—";
  return referrer.split("/")[0] || referrer;
}

export function truncate(value: string | null | undefined, max = 42): string {
  if (!value) return "—";
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}
