"use server";

import { cookies, headers } from "next/headers";
import { Resend } from "resend";
import {
  sanitizeMultiLine,
  sanitizeSingleLine,
  MAX_FIELD_LENGTHS,
} from "@/lib/sanitize";
import { contactSchema } from "@/lib/contact-schema";
import { SITE } from "@/lib/site";
import { buildVisitContext } from "@/lib/insights/context";
import { recordLead, VISITOR_COOKIE } from "@/lib/insights/record";

/**
 * Contact form Server Action — delivers messages to the owner's inbox via Resend.
 *
 * Env vars (set in .env.local / Vercel project settings — never committed):
 *   RESEND_API_KEY      — required; API key from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL    — optional; defaults to swarajingale33@gmail.com
 *   CONTACT_FROM_EMAIL  — optional; defaults to Resend's onboarding sender.
 *                         After verifying a domain in Resend (e.g. swaraj.dev),
 *                         set this to something like "Portfolio <hi@swaraj.dev>".
 */

export type ContactFieldErrors = Partial<
  Record<"name" | "email" | "subject" | "message", string>
>;

export interface ContactFormState {
  status: "idle" | "sent" | "error";
  message: string;
  errors: ContactFieldErrors;
}

const DEFAULT_TO = "swarajingale33@gmail.com";
const DEFAULT_FROM = "Swaraj Portfolio <onboarding@resend.dev>";

/** Best-effort in-memory rate limit: 5 messages / minute / IP (per server instance). */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const hitLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hitLog.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hitLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  hitLog.set(ip, recent);
  // Opportunistic cleanup so the map cannot grow without bound.
  if (hitLog.size > 1_000) {
    for (const [key, times] of hitLog) {
      if (times.every((t) => now - t >= RATE_WINDOW_MS)) hitLog.delete(key);
    }
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): string {
  const { name, email, subject, message } = params;
  const safeSubject = subject || "New portfolio message";
  const paragraphs = message
    .split("\n")
    .map((line) =>
      line.trim()
        ? `<p style="margin:0 0 12px;font-size:15px;line-height:1.7;color:#2d2a26;">${escapeHtml(line)}</p>`
        : `<p style="margin:0 0 12px;font-size:15px;line-height:1.7;">&nbsp;</p>`
    )
    .join("");

  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#faf7f2;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf7f2;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e8e0d8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:4px;background:linear-gradient(90deg,#b8956a,#c27c7c,#7d8c6e);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:28px 32px 8px;">
                <p style="margin:0 0 4px;font-family:ui-monospace,Menlo,monospace;font-size:10px;letter-spacing:0.24em;text-transform:uppercase;color:#75706a;">New portfolio message</p>
                <h1 style="margin:0 0 6px;font-size:26px;font-weight:700;color:#1a1816;line-height:1.25;">${escapeHtml(name)}</h1>
                <p style="margin:0 0 16px;font-size:14px;color:#6a6560;">sent you a message from your portfolio contact form.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px;">
                <div style="border-left:3px solid #b8956a;padding-left:16px;">${paragraphs}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px 8px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #ece5de;">
                  <tr>
                    <td style="padding:14px 0 4px;font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#75706a;">From</td>
                    <td align="right" style="padding:14px 0 4px;font-size:14px;color:#1a1816;"><strong>${escapeHtml(name)}</strong> &lt;<a href="mailto:${escapeHtml(email)}" style="color:#8a6540;text-decoration:none;">${escapeHtml(email)}</a>&gt;</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 4px;font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#75706a;">Subject</td>
                    <td align="right" style="padding:0 0 4px;font-size:14px;color:#1a1816;">${escapeHtml(safeSubject)}</td>
                  </tr>
                  <tr>
                    <td style="padding:0 0 14px;font-family:ui-monospace,Menlo,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#75706a;">Received</td>
                    <td align="right" style="padding:0 0 14px;font-size:13px;color:#5a5550;">${new Date().toUTCString()}</td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:16px 32px 28px;">
                <p style="margin:0;font-size:12px;color:#75706a;">Sent from the portfolio contact form at <a href="${SITE.url}" style="color:#8a6540;text-decoration:none;">${new URL(SITE.url).hostname}</a>. Hit <em>Reply</em> to respond directly to the visitor.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildVisitorConfirmationHtml(params: {
  name: string;
  subject: string;
}): string {
  const firstName = escapeHtml(params.name.split(" ")[0] || "there");
  const topic = escapeHtml(params.subject || "your message");
  const siteHost = new URL(SITE.url).hostname;
  return `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#faf7f2;font-family:Georgia,'Times New Roman',serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf7f2;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e8e0d8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:4px;background:linear-gradient(90deg,#b8956a,#c27c7c,#7d8c6e);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <tr>
              <td style="padding:30px 32px 10px;">
                <p style="margin:0 0 6px;font-family:ui-monospace,Menlo,monospace;font-size:10px;letter-spacing:0.24em;text-transform:uppercase;color:#75706a;">A little note from Swaraj</p>
                <h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:700;color:#1a1816;">Your message found its way to me <span style="color:#b8956a;">&#10024;</span></h1>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 32px 6px;">
                <p style="margin:0 0 14px;font-size:16px;line-height:1.8;color:#2d2a26;">Hi ${firstName},</p>
                <p style="margin:0 0 14px;font-size:16px;line-height:1.8;color:#2d2a26;">Thank you so much for reaching out &mdash; it genuinely made my day to see your note in my inbox. I’ve received your message about <em style="color:#6a6560;">“${topic}”</em>, and I wanted to send a small hello back while you wait.</p>
                <p style="margin:0 0 14px;font-size:16px;line-height:1.8;color:#2d2a26;">I read every message personally and I’ll get back to you as thoughtfully as I can, usually within <strong style="color:#1a1816;">24 hours</strong>. If it’s something time-sensitive, feel free to reply to this email and I’ll bump it to the top of my list.</p>
                <p style="margin:0 0 6px;font-size:16px;line-height:1.8;color:#2d2a26;">Until then, wishing you a lovely day ahead.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px 8px;">
                <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-top:1px solid #ece5de;">
                  <tr>
                    <td style="padding:18px 0 0;">
                      <p style="margin:0 0 4px;font-size:15px;color:#2d2a26;">Warmly,</p>
                      <p style="margin:0;font-size:20px;font-weight:700;color:#1a1816;font-family:Georgia,'Times New Roman',serif;">Swaraj Ingale</p>
                      <p style="margin:6px 0 0;font-size:12px;font-family:ui-monospace,Menlo,monospace;letter-spacing:0.06em;color:#75706a;">Backend Developer &middot; Python, Django &amp; REST APIs</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 32px 28px;">
                <p style="margin:0;font-size:12px;line-height:1.7;color:#75706a;">You’re receiving this because you sent a message via <a href="${SITE.url}" style="color:#8a6540;text-decoration:none;">${siteHost}</a>. No newsletters, no spam &mdash; just this one friendly confirmation.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function sendContactEmail(
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot: real visitors never see this field. Bots that fill it get a
  // fake success so they learn nothing and waste no further requests.
  // Support both names during rollout (old cached pages may still post "website").
  const honeypot = String(formData.get("company_website") ?? formData.get("website") ?? "").trim();
  if (honeypot !== "") {
    return {
      status: "sent",
      message: "Thanks! Your message has been sent.",
      errors: {},
    };
  }

  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message:
        "You've sent several messages in the last minute — please wait a moment and try again.",
      errors: {},
    };
  }

  // Authoritative server-side validation with Zod (never trust the client).
  const parsed = contactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  });

  if (!parsed.success) {
    const errors: ContactFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "name" || field === "email" || field === "subject" || field === "message") {
        // First issue per field wins (most specific).
        errors[field] ??= issue.message;
      }
    }
    return {
      status: "error",
      message: "Please fix the highlighted fields and try again.",
      errors,
    };
  }

  // Sanitize after validation: strip control chars / bound lengths before the
  // values are placed into the email subject or HTML body.
  const name = sanitizeSingleLine(
    parsed.data.name,
    MAX_FIELD_LENGTHS.name
  );
  const email = parsed.data.email;
  const subject = sanitizeSingleLine(
    parsed.data.subject,
    MAX_FIELD_LENGTHS.subject
  );
  const message = sanitizeMultiLine(
    parsed.data.message,
    MAX_FIELD_LENGTHS.message
  );

  // Best-effort: remember this lead together with the visitor's IP, location
  // and device so the private /insights dashboard can show who reached out.
  // Storage must never block or fail the email itself.
  try {
    const cookieStore = await cookies();
    const visitorId = cookieStore.get(VISITOR_COOKIE)?.value ?? null;
    const referer = requestHeaders.get("referer");
    let refererPath = "/";
    try {
      if (referer) refererPath = new URL(referer).pathname;
    } catch {
      refererPath = "/";
    }
    const visitContext = buildVisitContext(requestHeaders, {
      path: refererPath,
      referrer: referer ?? undefined,
    });
    await recordLead(visitContext, visitorId, { name, email, subject, message });
  } catch (leadError) {
    console.error("[contact] Lead not stored for insights (non-fatal):", leadError);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "[contact] RESEND_API_KEY is not set — message rejected. Add it to .env.local (dev) or Vercel project settings (prod)."
    );
    return {
      status: "error",
      message:
        "The contact service isn't configured yet — please email swarajingale33@gmail.com directly.",
      errors: {},
    };
  }

  try {
    const resend = new Resend(apiKey);
    const ownerTo = process.env.CONTACT_TO_EMAIL || DEFAULT_TO;
    const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
    const ownerSubject = `New portfolio message from ${name}${subject ? ` — ${subject}` : ""}`;

    const { error } = await resend.emails.send({
      from,
      to: [ownerTo],
      replyTo: email,
      subject: ownerSubject,
      text: `New portfolio message from ${name}\nSubject: ${subject || "(none)"}\n\n${message}\n\n— ${name}\n${email}`,
      html: buildEmailHtml({ name, email, subject: subject || "New portfolio message", message }),
    });

    if (error) {
      console.error("[contact] Resend API error:", error);
      return {
        status: "error",
        message:
          "Something went wrong while sending — please email swarajingale33@gmail.com directly.",
        errors: {},
      };
    }

    // Best-effort warm confirmation to the visitor. This must never fail the
    // main submission: the owner's notification above is the critical path.
    // Note: Resend's onboarding sender can only deliver to the account owner;
    // visitor confirmations will deliver once CONTACT_FROM_EMAIL uses a
    // verified domain.
    try {
      const { error: confirmError } = await resend.emails.send({
        from,
        to: [email],
        replyTo: ownerTo,
        subject: `I got your message, ${name.split(" ")[0] || "friend"} ✨`,
        text: `Hi ${name.split(" ")[0] || "there"},\n\nThank you so much for reaching out — it genuinely made my day to see your note in my inbox. I’ve received your message about “${subject || "your message"}”, and I wanted to send a small hello back while you wait.\n\nI read every message personally and I’ll get back to you as thoughtfully as I can, usually within 24 hours. If it’s something time-sensitive, feel free to reply to this email and I’ll bump it to the top of my list.\n\nUntil then, wishing you a lovely day ahead.\n\nWarmly,\nSwaraj Ingale\nBackend Developer · Python, Django & REST APIs\n${SITE.url}`,
        html: buildVisitorConfirmationHtml({ name, subject }),
      });
      if (confirmError) {
        console.error("[contact] Visitor confirmation not sent (non-fatal):", confirmError);
      }
    } catch (confirmErr) {
      console.error("[contact] Visitor confirmation failed (non-fatal):", confirmErr);
    }

    return {
      status: "sent",
      message: `Thanks ${name.split(" ")[0]} — your message is on its way. I usually reply within 24 hours.`,
      errors: {},
    };
  } catch (err) {
    console.error("[contact] Unexpected send failure:", err);
    return {
      status: "error",
      message:
        "Something went wrong while sending — please email swarajingale33@gmail.com directly.",
      errors: {},
    };
  }
}
