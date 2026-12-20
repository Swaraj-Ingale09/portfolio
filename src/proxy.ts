import { NextRequest, NextResponse } from "next/server";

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
  const nonceBytes = new Uint8Array(16);
  crypto.getRandomValues(nonceBytes);
  const nonce = Buffer.from(nonceBytes).toString("base64");
  const isDev = process.env.NODE_ENV === "development";
  const enforceHttps = !isDev && !isLoopbackHost(request.headers.get("host"));
  const csp = buildCsp(nonce, isDev, enforceHttps);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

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
