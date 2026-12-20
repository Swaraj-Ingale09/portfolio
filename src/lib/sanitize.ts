/**
 * Security & input-hygiene helpers — zero external dependencies.
 * Prevents CRLF/header injection, unsafe URL schemes, oversized payloads,
 * and JSON-LD script-breakout injection.
 */

export const MAX_FIELD_LENGTHS = {
  name: 100,
  email: 254,
  subject: 160,
  message: 2000,
} as const;

const EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/** Strip ASCII control chars and CR/LF sequences for single-line fields (e.g. email headers). */
export function sanitizeSingleLine(value: string, maxLength: number): string {
  return value
    .replace(/[\u0000-\u001F\u007F]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/** Normalize multi-line text while removing unsafe ASCII control characters (preserving LF/tab). */
export function sanitizeMultiLine(value: string, maxLength: number): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(value: string): boolean {
  const cleaned = value.trim();
  return cleaned.length > 3 && cleaned.length <= MAX_FIELD_LENGTHS.email && EMAIL_RE.test(cleaned);
}

/** Allow only safe external URL protocols (`https:` or `mailto:`). Blocks `javascript:`, `data:`, `vbscript:`. */
export function isSafeUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "mailto:";
  } catch {
    return false;
  }
}

/** Build a hardened `mailto:` URI stripped of CR/LF injection vectors and bounded in length. */
export function buildSafeMailtoHref(params: {
  recipient: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
}): string {
  const cleanName = sanitizeSingleLine(params.name, MAX_FIELD_LENGTHS.name);
  const cleanEmail = sanitizeSingleLine(params.email, MAX_FIELD_LENGTHS.email);
  const cleanSubject = sanitizeSingleLine(
    params.subject?.trim() || `Portfolio enquiry from ${cleanName}`,
    MAX_FIELD_LENGTHS.subject
  );
  const cleanMessage = sanitizeMultiLine(params.message, MAX_FIELD_LENGTHS.message);
  const body = `${cleanMessage}\n\n— ${cleanName}\n${cleanEmail}`;

  return `mailto:${encodeURIComponent(params.recipient)}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(body)}`;
}

/** Safely serialize JSON-LD for inline `<script type="application/ld+json">` tags. */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
