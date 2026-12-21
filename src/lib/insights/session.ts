/**
 * Cookie layer for the owner session (`next/headers` only — secret material
 * lives in `./secrets` so the proxy can reuse it without pulling in React).
 *
 *   • `insights_entry`  — proof the visitor knows the private entry key.
 *                          Hides `/insights` behind a `404` for everyone else.
 *   • `insights_session`— the real, HMAC-signed authentication cookie.
 *
 * Both are httpOnly + sameSite=lax (+ secure in production) and are only ever
 * written from a server action or route handler.
 */

import { cookies } from "next/headers";
import {
  cookieAttributes,
  createSessionToken,
  ENTRY_COOKIE_NAME,
  ENTRY_TTL_SECONDS,
  getEntryCookieValue,
  INSIGHTS_COOKIE_NAME,
  isValidEntryCookie,
  isValidSessionToken,
  SESSION_TTL_SECONDS,
} from "./secrets";

export const INSIGHTS_COOKIE = INSIGHTS_COOKIE_NAME;
export const ENTRY_COOKIE = ENTRY_COOKIE_NAME;

export function sessionCookieOptions() {
  return cookieAttributes(SESSION_TTL_SECONDS);
}

export function entryCookieOptions() {
  return cookieAttributes(ENTRY_TTL_SECONDS);
}

/** Reads the owner session from the current request. */
export async function hasOwnerSession(): Promise<boolean> {
  const store = await cookies();
  return isValidSessionToken(store.get(INSIGHTS_COOKIE_NAME)?.value);
}

/** Reads the entry proof from the current request. */
export async function hasEntryCookie(): Promise<boolean> {
  const store = await cookies();
  return isValidEntryCookie(store.get(ENTRY_COOKIE_NAME)?.value);
}

export async function createOwnerSession(): Promise<void> {
  const store = await cookies();
  store.set(INSIGHTS_COOKIE_NAME, createSessionToken(), sessionCookieOptions());
}

/** Marks the current browser as having proven knowledge of the entry key. */
export async function createOwnerEntry(): Promise<void> {
  const store = await cookies();
  const value = getEntryCookieValue();
  if (value) store.set(ENTRY_COOKIE_NAME, value, entryCookieOptions());
}

/** Ends the signed session only — the entry cookie (30 days) survives so the
 *  owner's bookmarked `/insights` keeps working on their own browser while
 *  everyone else still receives a 404. */
export async function clearOwnerSession(): Promise<void> {
  const store = await cookies();
  store.delete(INSIGHTS_COOKIE_NAME);
}
