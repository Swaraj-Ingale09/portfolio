import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  buildVisitContext,
  isOwnTraffic,
  looksAutomated,
  resolveClientIp,
  sanitizePath,
  sanitizeReferrer,
} from "@/lib/insights/context";
import { INSIGHTS_COOKIE } from "@/lib/insights/session";
import { isValidSessionToken } from "@/lib/insights/secrets";
import { rateLimit } from "@/lib/insights/rate-limit";
import {
  recordEvent,
  VISITOR_COOKIE,
  VISITOR_COOKIE_MAX_AGE,
} from "@/lib/insights/record";

export const dynamic = "force-dynamic";

/**
 * Same-origin page-view beacon. Captures the visitor's IP and Vercel geo
 * headers server-side (nothing identity-bearing is trusted from the client)
 * and stores one row. Always answers `204` so tracking can never surface an
 * error in the UI.
 */

const payloadSchema = z.object({
  /** Pathname (+ query) of the page being viewed. */
  p: z.string().min(1).max(400),
  /** `document.referrer` (empty on direct entry). */
  r: z.string().max(500).optional().default(""),
  vw: z.number().int().min(0).max(40_000).optional(),
  vh: z.number().int().min(0).max(40_000).optional(),
});

const RATE = { max: 45, windowMs: 60_000 };

function noContent(extra?: (response: NextResponse) => void): NextResponse {
  const response = new NextResponse(null, { status: 204 });
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  response.headers.set("X-Content-Type-Options", "nosniff");
  extra?.(response);
  return response;
}

export async function POST(request: NextRequest) {
  // The owner's own dashboard visits are never recorded.
  if (isValidSessionToken(request.cookies.get(INSIGHTS_COOKIE)?.value)) {
    return noContent();
  }

  const ip = resolveClientIp(request.headers);

  // Same-origin guard: rejects cross-site forged beacons. Browsers always
  // send `Origin` on POST, so a missing header means a non-browser client.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return noContent();
  try {
    if (new URL(origin).host !== host) return noContent();
  } catch {
    return noContent();
  }

  if (!rateLimit(`track:${ip}`, RATE)) return noContent();

  let payload: z.output<typeof payloadSchema>;
  try {
    const parsed = payloadSchema.safeParse(await request.json());
    if (!parsed.success) return noContent();
    payload = parsed.data;
  } catch {
    return noContent();
  }

  const context = buildVisitContext(request.headers, {
    path: sanitizePath(payload.p) ?? "/",
    referrer: sanitizeReferrer(payload.r),
    viewport: payload.vw && payload.vh ? `${payload.vw}x${payload.vh}` : undefined,
    ip,
  });

  if (isOwnTraffic(context, false) || looksAutomated(context)) return noContent();

  const existingVisitorId = request.cookies.get(VISITOR_COOKIE)?.value;
  const visitorId =
    existingVisitorId && /^[a-zA-Z0-9-]{8,64}$/.test(existingVisitorId)
      ? existingVisitorId
      : crypto.randomUUID();

  await recordEvent(context, visitorId);

  const response = noContent();
  if (visitorId !== existingVisitorId) {
    response.cookies.set(VISITOR_COOKIE, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: VISITOR_COOKIE_MAX_AGE,
    });
  }
  return response;
}
