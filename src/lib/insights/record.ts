/**
 * Fire-and-forget persistence helpers.
 *
 * Insights are deliberately best-effort: a storage failure must never break a
 * page view or a contact-form submission, so every call swallows and logs.
 */

import type { Lead, VisitContext, VisitorEvent } from "./types";
import { getStore, newId } from "./store";

export const VISITOR_COOKIE = "vid";
export const VISITOR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export async function recordEvent(context: VisitContext, visitorId: string): Promise<void> {
  try {
    const event: VisitorEvent = {
      id: newId(),
      ts: new Date().toISOString(),
      visitorId,
      ...context,
    };
    const store = await getStore();
    await store.insertEvent(event);
  } catch (error) {
    console.error("[insights] Could not record page view:", error);
  }
}

export interface LeadDetails {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function recordLead(
  context: VisitContext,
  visitorId: string | null,
  details: LeadDetails
): Promise<void> {
  try {
    const lead: Lead = {
      id: newId(),
      ts: new Date().toISOString(),
      visitorId,
      ...context,
      ...details,
    };
    const store = await getStore();
    await store.insertLead(lead);
  } catch (error) {
    console.error("[insights] Could not record lead:", error);
  }
}
