import { NextRequest, NextResponse } from "next/server";
import {
  cookieAttributes,
  ENTRY_COOKIE_NAME,
  ENTRY_TTL_SECONDS,
  getEntryCookieValue,
  isValidEntryCookie,
  isValidEntryKey,
} from "@/lib/insights/secrets";

/* ───────────────────────── private dashboard entry ───────────────────────── */

/**
 * Mints the 30-day `insights_entry` cookie value when the owner presents a
 * valid `?k=` key and this browser doesn't already hold a valid cookie.
 * Returns null for every other request (including valid-cookie ones, which
 * need no re-mint). The page, the data API and the tracker each re-check
 * independently — this is only the cookie minter, not the gate itself.
 */
function entryUnlock(request: NextRequest): string | null {
  const { pathname, searchParams } = request.nextUrl;
  if (pathname !== "/insights" && !pathname.startsWith("/insights/")) return null;
  if (isValidEntryCookie(request.cookies.get(ENTRY_COOKIE_NAME)?.value)) return null;
  if (!isValidEntryKey(searchParams.get("k"))) return null;
  return getEntryCookieValue();
}

/**
 * True when the request targets the hidden dashboard without proving owner
 * access (no valid `?k=` key, no valid `insights_entry` cookie).
 *
 * In production such requests are then rewritten to a nonexistent path, so
 * they fall through to the app's not-found handler — **not** answered with a
 * bespoke empty 404, which would fingerprint the path for anyone diffing
 * responses. The rewrite yields the same status, body and headers as any
 * typo'd URL, so `/insights` is indistinguishable from a route that never
 * existed. Development always passes through so local setup and login stay
 * reachable.
 */
function shouldHideInsights(request: NextRequest, unlock: string | null): boolean {
  if (unlock !== null) return false; // valid ?k= key → owner, pass through
  if (process.env.NODE_ENV !== "production") return false;
  const { pathname } = request.nextUrl;
  if (pathname !== "/insights" && !pathname.startsWith("/insights/")) return false;
  return !isValidEntryCookie(request.cookies.get(ENTRY_COOKIE_NAME)?.value);
}

function isLoopbackHost(hostHeader: string | null): boolean {
  if (!hostHeader) return false;
  // Strip the port without breaking IPv6 literals: "[::1]:3210" → "[::1]" → "::1".
  let host = hostHeader.trim().toLowerCase();
  if (host.startsWith("[")) {
    const end = host.indexOf("]");
    host = end === -1 ? host.slice(1) : host.slice(1, end);
  } else {
    const colon = host.lastIndexOf(":");
    // Only strip a port when there is exactly one colon (IPv4/hostname:port).
    if (colon !== -1 && host.indexOf(":") === colon) host = host.slice(0, colon);
  }
  return host === "localhost" || host === "127.0.0.1" || host === "::1" || host === "0.0.0.0";
}

function buildCsp(nonce: string, isDev: boolean, enforceHttps: boolean): string {
  const directives = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
    // React/Framer Motion require inline style attributes; script execution remains strictly nonce-gated.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data: https://*.google-analytics.com https://*.googletagmanager.com",
    "media-src 'self' blob:",
    "font-src 'self' data:",
    // Vercel Analytics/Speed Insights beacons (same-origin /_vercel/* is covered by 'self').
    "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
    "frame-src https://www.googletagmanager.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(enforceHttps ? ["upgrade-insecure-requests"] : []),
  ];
  return directives.join("; ");
}

export function proxy(request: NextRequest) {
  const unlock = entryUnlock(request);

  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = Buffer.from(nonceBytes).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const enforceHttps = !isDev && !isLoopbackHost(request.headers.get("host"));
  const csp = buildCsp(nonce, isDev, enforceHttps);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  // No proof of access → never render the dashboard. The request is rewritten
  // to a path that matches no route, so it falls through to the app's
  // not-found handler exactly like any typo'd URL: same 404 status, same
  // body (which echoes the *original* path, not the rewrite target), same
  // security headers. Note: rewriting to the built-in `/_not-found` route
  // directly is NOT equivalent — when that route is matched explicitly the
  // platform responds 200; only an unmatched path yields a genuine 404.
  // A valid `?k=` key never lands here — `entryUnlock` mints the cookie above.
  const response = shouldHideInsights(request, unlock)
    ? NextResponse.rewrite(new URL("/this-page-does-not-exist", request.url), {
        request: { headers: requestHeaders },
      })
    : NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });

  // A valid `?k=` entry key proves this browser may see the dashboard.
  if (unlock) {
    response.cookies.set(ENTRY_COOKIE_NAME, unlock, cookieAttributes(ENTRY_TTL_SECONDS));
  }

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-DNS-Prefetch-Control", "off");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()"
  );
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-origin");
  if (enforceHttps) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload"
    );
  }

  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!api|_next/static|_next/image|favicon\\.ico|icon\\.svg|apple-icon|opengraph-image|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|\\.well-known|humans\\.txt|projects/|profile\\.png|resume-swaraj-ingale\\.pdf).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
