import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasEntryCookie, hasOwnerSession } from "@/lib/insights/session";
import { isInsightsConfigured, isValidEntryKey } from "@/lib/insights/secrets";
import { buildSnapshot, getStore } from "@/lib/insights/store";
import type { InsightsSnapshot } from "@/lib/insights/types";
import InsightsLogin from "@/components/insights/InsightsLogin";
import InsightsDashboard from "@/components/insights/InsightsDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Visitor Insights",
  description: "Private owner dashboard.",
  // Never let the private dashboard be crawled or appear in search results.
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

interface InsightsPageProps {
  searchParams: Promise<{ k?: string }>;
}

async function loadSnapshot(): Promise<InsightsSnapshot> {
  try {
    const store = await getStore();
    return await store.load({ range: "7d" });
  } catch (error) {
    // Storage problems surface as a banner inside the dashboard rather than
    // as a failed page — the owner stays signed in and sees the reason.
    console.error("[insights] Initial snapshot failed:", error);
    const message =
      error instanceof Error ? error.message.slice(0, 200) : "Storage unavailable";
    return buildSnapshot({
      backend: "file",
      persistent: false,
      note: `Storage error: ${message}`,
      events: [],
      leads: [],
      query: { range: "7d" },
    });
  }
}

/**
 * Two independent gates (the proxy is the outer one; this is the inner one,
 * which also covers prefetch requests the proxy skips):
 *   1. entry  — `?k=` key or `insights_entry` cookie → the route exists at all
 *   2. session— signed `insights_session` cookie     → the data is readable
 * Without gate 1 the response is the site's ordinary 404.
 */
export default async function InsightsPage({ searchParams }: InsightsPageProps) {
  const isDev = process.env.NODE_ENV !== "production";
  const params = await searchParams;

  const entryOk = isDev || (await hasEntryCookie()) || isValidEntryKey(params.k);
  if (!entryOk) notFound();

  const configured = isInsightsConfigured();
  if (!configured || !(await hasOwnerSession())) {
    return <InsightsLogin configured={configured} />;
  }

  return <InsightsDashboard initial={await loadSnapshot()} />;
}
