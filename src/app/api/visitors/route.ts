import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hasOwnerSession } from "@/lib/insights/session";
import { resolveClientIp } from "@/lib/insights/context";
import { getStore } from "@/lib/insights/store";
import { rateLimit } from "@/lib/insights/rate-limit";
import type { InsightsRange } from "@/lib/insights/types";

export const dynamic = "force-dynamic";

/**
 * Owner-only read API for `/insights`. Returns the newest events, leads and
 * aggregate stats in one payload; every field is verified against the signed
 * session cookie before a single row is loaded.
 */

const querySchema = z.object({
  range: z.enum(["24h", "7d", "30d", "all"]).optional().default("7d"),
  q: z.string().max(120).optional(),
  country: z.string().max(64).optional(),
});

const noStore = "no-store, no-cache, must-revalidate, proxy-revalidate";

function json(body: unknown, status: number, headers: Record<string, string> = {}) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": noStore, "X-Content-Type-Options": "nosniff", ...headers },
  });
}

export async function GET(request: NextRequest) {
  // 404 (not 401) so the endpoint's existence is never confirmed to anyone
  // who is not already signed in.
  if (!(await hasOwnerSession())) {
    return json({ ok: false, error: "not_found" }, 404);
  }

  const ip = resolveClientIp(request.headers);
  if (!rateLimit(`insights:${ip}`, { max: 60, windowMs: 60_000 })) {
    return json({ ok: false, error: "rate_limited" }, 429);
  }

  const params = request.nextUrl.searchParams;
  const parsed = querySchema.safeParse({
    range: params.get("range") ?? undefined,
    q: params.get("q") ?? undefined,
    country: params.get("country") ?? undefined,
  });

  if (!parsed.success) {
    return json({ ok: false, error: "invalid_query" }, 400);
  }

  try {
    const store = await getStore();
    const snapshot = await store.load({
      range: parsed.data.range as InsightsRange,
      q: parsed.data.q,
      country: parsed.data.country,
    });
    return json({ ok: true, snapshot }, 200);
  } catch (error) {
    console.error("[insights] Snapshot failed:", error);
    return json({ ok: false, error: "storage_unavailable" }, 503);
  }
}
