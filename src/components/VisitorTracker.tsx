"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ENDPOINT = "/api/visitors/track";
const DEBOUNCE_MS = 400;
const OWNER_PREFIX = "/insights";

/**
 * Silent page-view beacon for the private insights dashboard.
 *
 * • Sends only a pathname, referrer and viewport — identity (IP, location,
 *   device) is derived server-side from request headers.
 * • Debounced so React's StrictMode double-invoke never double-counts, and
 *   `keepalive` keeps the beacon alive across instant client-side navigations.
 * • Failures are swallowed: analytics must never affect the experience.
 */
export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || typeof window === "undefined") return;
    if (pathname.startsWith(OWNER_PREFIX)) return;

    const timer = window.setTimeout(() => {
      try {
        void fetch(ENDPOINT, {
          method: "POST",
          keepalive: true,
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            p: `${window.location.pathname}${window.location.search}`,
            r: document.referrer || "",
            vw: window.innerWidth,
            vh: window.innerHeight,
          }),
        }).catch(() => undefined);
      } catch {
        // Never let telemetry throw into the app.
      }
    }, DEBOUNCE_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
