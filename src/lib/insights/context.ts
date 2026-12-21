/**
 * Server-side capture of everything we can know about a request.
 *
 * Sources (all free, all read from request headers — no third-party IP API):
 *   • IP            → `x-forwarded-for` / `x-real-ip` / `NextRequest.ip`
 *   • Location      → Vercel geo headers (`x-vercel-ip-*`), populated on every
 *                     Vercel plan including Hobby. Empty during local dev.
 *   • Edge ("server") → first segment of `x-vercel-id` (the colo that served it)
 *   • Device        → parsed from `user-agent`
 */

import type { VisitContext } from "./types";
import { parseUserAgent } from "./ua";

const MAX_PATH = 300;
const MAX_URL = 400;

function firstIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const candidate = raw.split(",")[0]?.trim();
  if (!candidate) return null;
  const v4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(candidate);
  const v6 = candidate.includes(":") && /^[0-9a-f:.]+$/i.test(candidate);
  return v4 || v6 ? candidate : null;
}

/** Vercel percent-encodes some geo values (e.g. city names with spaces). */
function decodeGeo(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    return decodeURIComponent(trimmed).trim() || null;
  } catch {
    return trimmed;
  }
}

function coord(value: string | null | undefined, min: number, max: number): number | null {
  const parsed = Number.parseFloat(value ?? "");
  if (!Number.isFinite(parsed) || parsed < min || parsed > max) return null;
  return Math.round(parsed * 10_000) / 10_000;
}

/** `/standards?x=1#top` → `/standards` (bounded, control-char free). */
export function sanitizePath(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const withoutHash = raw.split("#")[0] ?? "";
  if (!withoutHash.startsWith("/")) return null;
  const clean = withoutHash
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .slice(0, MAX_PATH);
  return clean || "/";
}

/** Keep only http(s) referrers and bound them; drop the origin for privacy. */
export function sanitizeReferrer(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const url = new URL(raw.trim());
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    const compact = `${url.host}${url.pathname}${url.search}`;
    return compact === "/" ? null : compact.slice(0, MAX_URL);
  } catch {
    return null;
  }
}

export interface VisitContextOptions {
  /** Request path when it is not available via `referer` (e.g. beacon posts). */
  path?: string | null;
  referrer?: string | null;
  /** `WIDTHxHEIGHT` from the client, when the beacon supplies it. */
  viewport?: string | null;
  /** Explicit client IP (already resolved from headers). */
  ip?: string | null;
}

/** Best-effort client IP from proxy headers (`x-forwarded-for` first hop). */
export function resolveClientIp(headers: Headers): string {
  return (
    firstIp(headers.get("x-forwarded-for")) ??
    firstIp(headers.get("x-real-ip")) ??
    "unknown"
  );
}

export function buildVisitContext(headers: Headers, options: VisitContextOptions = {}): VisitContext {
  const uaRaw = headers.get("user-agent");
  const parsed = parseUserAgent(uaRaw);

  const ip =
    firstIp(options.ip ?? null) ??
    firstIp(headers.get("x-forwarded-for")) ??
    firstIp(headers.get("x-real-ip")) ??
    "unknown";

  // Vercel edge colo → the "server"/region that served the request.
  const vercelId = headers.get("x-vercel-id");
  const edgeCandidate = vercelId?.split("::")[0]?.trim().toLowerCase() ?? null;
  const edge =
    edgeCandidate && /^[a-z0-9]{2,8}$/.test(edgeCandidate) ? edgeCandidate : null;

  let refererPath: string | null = null;
  try {
    const referer = headers.get("referer");
    if (referer) refererPath = sanitizePath(new URL(referer).pathname);
  } catch {
    refererPath = null;
  }
  const viewport =
    typeof options.viewport === "string" && /^\d{2,5}x\d{2,5}$/.test(options.viewport)
      ? options.viewport.slice(0, 12)
      : null;

  const langHeader = headers.get("accept-language");
  const lang = langHeader ? (langHeader.split(",")[0]?.split(";")[0]?.trim().slice(0, 35) || null) : null;

  return {
    ip,
    country: decodeGeo(headers.get("x-vercel-ip-country"))?.toUpperCase() ?? null,
    region: decodeGeo(headers.get("x-vercel-ip-country-region")),
    city: decodeGeo(headers.get("x-vercel-ip-city")),
    lat: coord(headers.get("x-vercel-ip-latitude"), -90, 90),
    lng: coord(headers.get("x-vercel-ip-longitude"), -180, 180),
    timezone: decodeGeo(headers.get("x-vercel-ip-timezone")),
    edge,
    browser: parsed.browser,
    os: parsed.os,
    device: parsed.device,
    ua: uaRaw ? uaRaw.slice(0, 400) : null,
    path: sanitizePath(options.path) ?? refererPath ?? "/",
    referrer: sanitizeReferrer(options.referrer ?? headers.get("referer")),
    lang,
    viewport,
  };
}

/** True when the request came from our own owner session (skip self-tracking). */
export function isOwnTraffic(context: Pick<VisitContext, "path">, hasOwnerSession: boolean): boolean {
  return hasOwnerSession || context.path.startsWith("/insights");
}

/** Coarse bot filter — crawlers and uptime probes never enter the dataset. */
export function looksAutomated(context: Pick<VisitContext, "device" | "ua">): boolean {
  if (context.device === "Bot") return true;
  const ua = context.ua ?? "";
  if (ua.trim().length === 0) return true;
  return parseUserAgent(ua).bot;
}
