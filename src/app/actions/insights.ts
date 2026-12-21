"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import {
  clearOwnerSession,
  createOwnerSession,
} from "@/lib/insights/session";
import { isInsightsConfigured, verifyInsightsPassword } from "@/lib/insights/secrets";
import { rateLimit } from "@/lib/insights/rate-limit";

export interface InsightsLoginState {
  error?: string;
}

async function clientIp(): Promise<string> {
  const requestHeaders = await headers();
  return (
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown"
  );
}

/**
 * Verifies the owner password and issues the signed, httpOnly session cookie.
 * Attempt-limited per IP; the password is compared in constant time.
 */
export async function insightsLogin(
  _previous: InsightsLoginState,
  formData: FormData
): Promise<InsightsLoginState> {
  const ip = await clientIp();

  if (!rateLimit(`insights-login:${ip}`, { max: 8, windowMs: 60_000 })) {
    return { error: "Too many attempts — wait a minute and try again." };
  }

  if (!isInsightsConfigured()) {
    return {
      error:
        "INSIGHTS_PASSWORD is not set. Add it to .env.local (dev) or your Vercel project settings (prod), then reload.",
    };
  }

  const password = String(formData.get("password") ?? "");
  if (password.length === 0) return { error: "Enter your dashboard password." };

  if (!verifyInsightsPassword(password)) {
    return { error: "Incorrect password." };
  }

  await createOwnerSession();
  revalidatePath("/insights");
  return {};
}

export async function insightsLogout(): Promise<void> {
  await clearOwnerSession();
  revalidatePath("/insights");
}
