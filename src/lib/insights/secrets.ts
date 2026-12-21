/**
 * Pure secret material for the private insights dashboard.
 *
 * Deliberately free of `next/headers` / React imports so it can be used from
 * the proxy (edge-of-app gate), server actions, route handlers and pages.
 *
 * Two independent secrets protect the dashboard:
 *
 *   1. `INSIGHTS_KEY` — the *entry key* in the URL (`/insights?k=…`). Without
 *      it the route answers `404`, so the dashboard is not even visible to
 *      anyone else. Falls back to a value derived from the password so a
 *      single environment variable is enough to get started.
 *   2. `INSIGHTS_PASSWORD` — what you actually type. Verifies the signed
 *      httpOnly session cookie; it is never stored in, or recoverable from,
 *      the cookie itself.
 */

import { createHmac, timingSafeEqual } from "node:crypto";

const MIN_PASSWORD_LENGTH = 8;
const MIN_ENTRY_KEY_LENGTH = 16;

const SESSION_CONTEXT = "swaraj.dev/insights/session/v1";
const ENTRY_KEY_CONTEXT = "swaraj.dev/insights/entry/v1";
const ENTRY_COOKIE_CONTEXT = "swaraj.dev/insights/entry-cookie/v1";

export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const ENTRY_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

/** Cookie names live here so the proxy can gate without `next/headers`. */
export const INSIGHTS_COOKIE_NAME = "insights_session";
export const ENTRY_COOKIE_NAME = "insights_entry";

export function cookieAttributes(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

/** The configured password, or `null` when unset/too short (feature off). */
export function getInsightsPassword(): string | null {
  const raw = process.env.INSIGHTS_PASSWORD;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return trimmed.length >= MIN_PASSWORD_LENGTH ? trimmed : null;
}

export function isInsightsConfigured(): boolean {
  return getInsightsPassword() !== null;
}

/**
 * The secret embedded in the owner's bookmarked URL.
 * Explicit `INSIGHTS_KEY` wins; otherwise a deterministic derivation of the
 * password (so the URL never contains the password itself).
 */
export function getInsightsKey(): string | null {
  const explicit = process.env.INSIGHTS_KEY?.trim();
  if (explicit && explicit.length >= MIN_ENTRY_KEY_LENGTH) return explicit;

  const password = getInsightsPassword();
  if (!password) return null;
  return createHmac("sha256", password).update(ENTRY_KEY_CONTEXT).digest("hex").slice(0, 32);
}

/** Value stored in the `insights_entry` cookie (not the URL key itself). */
export function getEntryCookieValue(): string | null {
  const key = getInsightsKey();
  if (!key) return null;
  return createHmac("sha256", key).update(ENTRY_COOKIE_CONTEXT).digest("hex");
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length || a.length === 0) return false;
  // Length is not secret (both values are fixed-shape hex); contents are.
  return timingSafeEqual(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

/** Validates the `?k=` entry key from the URL (constant time). */
export function isValidEntryKey(candidate: string | null | undefined): boolean {
  const expected = getInsightsKey();
  if (!expected || !candidate) return false;
  return constantTimeEquals(candidate.trim(), expected);
}

/** Validates the `insights_entry` cookie (constant time). */
export function isValidEntryCookie(candidate: string | null | undefined): boolean {
  const expected = getEntryCookieValue();
  if (!expected || !candidate) return false;
  return constantTimeEquals(candidate.trim(), expected);
}

/** Constant-time password check (hash-then-compare keeps lengths equal). */
export function verifyInsightsPassword(input: string): boolean {
  const expected = getInsightsPassword();
  if (expected === null) return false;
  const digest = (value: string) =>
    createHmac("sha256", "insights.password.v1").update(value).digest("hex");
  return constantTimeEquals(digest(input.trim()), digest(expected));
}

function sessionKey(): Buffer {
  const password = getInsightsPassword() ?? "";
  return createHmac("sha256", password).update(SESSION_CONTEXT).digest();
}

function signSession(payload: string): string {
  return createHmac("sha256", sessionKey()).update(payload).digest("hex");
}

/** Session cookie value: `<expiryUnixSeconds>.<hex signature>`. */
export function createSessionToken(): string {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  return `${expiresAt}.${signSession(`exp=${expiresAt}`)}`;
}

export function isValidSessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const separator = token.indexOf(".");
  if (separator <= 0) return false;

  const expiresAt = Number.parseInt(token.slice(0, separator), 10);
  const signature = token.slice(separator + 1);
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) return false;

  const expected = signSession(`exp=${expiresAt}`);
  return constantTimeEquals(signature, expected);
}

export const SESSION_TTL = SESSION_TTL_SECONDS;