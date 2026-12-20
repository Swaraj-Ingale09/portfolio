export type StandardCategory =
  | "Security"
  | "Resilience"
  | "Performance"
  | "Growth & SEO"
  | "Accessibility"
  | "Future-Proofing";

export type Priority = "P0" | "P1" | "P2";

export interface StandardItem {
  id: string;
  category: StandardCategory;
  priority: Priority;
  title: string;
  detail: string;
  verification: string;
  status: "enforced" | "automated" | "monitored";
}

export const STANDARD_CATEGORIES: StandardCategory[] = [
  "Security",
  "Resilience",
  "Performance",
  "Growth & SEO",
  "Accessibility",
  "Future-Proofing",
];

export const ENGINEERING_STANDARDS: StandardItem[] = [
  // Security
  {
    id: "SEC-01",
    category: "Security",
    priority: "P0",
    title: "Per-request nonce Content Security Policy",
    detail: "Next.js 16 proxy generates a fresh cryptographic nonce per HTML response (`script-src 'self' 'nonce-…' 'strict-dynamic'`), blocking injected scripts, objects, base-tag hijacks, and clickjacking.",
    verification: "Inspect Content-Security-Policy header on GET /",
    status: "enforced",
  },
  {
    id: "SEC-02",
    category: "Security",
    priority: "P0",
    title: "Strict HTTPS & downgrade protection",
    detail: "HSTS (`max-age=63072000; includeSubDomains; preload`) and `upgrade-insecure-requests` enforced in production to eliminate SSL-stripping and MITM downgrades.",
    verification: "Check Strict-Transport-Security in production response",
    status: "enforced",
  },
  {
    id: "SEC-03",
    category: "Security",
    priority: "P0",
    title: "OWASP browser defense headers",
    detail: "Enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-DNS-Prefetch-Control: off` across every route.",
    verification: "Verify headers in DevTools Network tab",
    status: "enforced",
  },
  {
    id: "SEC-04",
    category: "Security",
    priority: "P1",
    title: "Strict Permissions-Policy lockdown",
    detail: "Explicitly denies unused APIs: camera, microphone, geolocation, payment, USB, browsing-topics, and interest-cohort.",
    verification: "Inspect Permissions-Policy response header",
    status: "enforced",
  },
  {
    id: "SEC-05",
    category: "Security",
    priority: "P1",
    title: "Cross-origin isolation headers",
    detail: "`Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Resource-Policy: same-origin` block XS-Leaks and unauthorized resource embedding.",
    verification: "Inspect COOP / CORP response headers",
    status: "enforced",
  },
  {
    id: "SEC-06",
    category: "Security",
    priority: "P1",
    title: "Zero fingerprinting & source-map leaks",
    detail: "`poweredByHeader: false` strips `X-Powered-By`, and `productionBrowserSourceMaps: false` prevents exposing raw client source maps.",
    verification: "Confirm no X-Powered-By header is returned",
    status: "enforced",
  },
  {
    id: "SEC-07",
    category: "Security",
    priority: "P0",
    title: "XSS-safe JSON-LD serialization",
    detail: "Structured data escapes `<`, `>`, `&`, and Unicode line separators (`\\u2028`, `\\u2029`) and carries the request CSP nonce.",
    verification: "Review `src/lib/sanitize.ts` safeJsonLd()",
    status: "enforced",
  },
  {
    id: "SEC-08",
    category: "Security",
    priority: "P0",
    title: "Input hygiene & header-injection prevention",
    detail: "Contact form strips CR/LF and ASCII control characters, validates email syntax, and enforces strict `maxLength` bounds before handoff.",
    verification: "Review `buildSafeMailtoHref()` in `src/lib/sanitize.ts`",
    status: "enforced",
  },
  {
    id: "SEC-09",
    category: "Security",
    priority: "P1",
    title: "Safe external link hygiene",
    detail: "Every external `target=\"_blank\"` link enforces `rel=\"noopener noreferrer\"` and `mailto:` links never spawn blank tabs.",
    verification: "Verified live by the in-browser audit below",
    status: "enforced",
  },
  {
    id: "SEC-10",
    category: "Security",
    priority: "P0",
    title: "Minimal attack surface (Zero exposed secrets)",
    detail: "No exposed database, no admin routes, no unauthenticated write endpoints, and zero client-bundled API keys or credentials.",
    verification: "Audit codebase & environment boundaries",
    status: "enforced",
  },
  {
    id: "SEC-11",
    category: "Security",
    priority: "P2",
    title: "RFC 9116 vulnerability disclosure file",
    detail: "Publishes `/.well-known/security.txt` with contact email, canonical URL, policy link, and explicit renewal expiry (`2027-12-20`).",
    verification: "GET /.well-known/security.txt",
    status: "enforced",
  },
  {
    id: "SEC-12",
    category: "Security",
    priority: "P2",
    title: "Hardened `/api/health` readiness probe",
    detail: "Returns minimal status + ISO timestamp with `Cache-Control: no-store` and zero leaked version, runtime, or host metadata.",
    verification: "Live probe runs directly on this page",
    status: "enforced",
  },

  // Resilience
  {
    id: "ERR-01",
    category: "Resilience",
    priority: "P0",
    title: "Route-level error boundary with recovery",
    detail: "`src/app/error.tsx` catches unexpected runtime errors, hides raw stack traces from visitors, shows a reference digest, and offers one-click retry.",
    verification: "Inspect `src/app/error.tsx`",
    status: "enforced",
  },
  {
    id: "ERR-02",
    category: "Resilience",
    priority: "P0",
    title: "Root global error boundary",
    detail: "`src/app/global-error.tsx` handles unrecoverable root-layout failures cleanly with styled reload UI.",
    verification: "Inspect `src/app/global-error.tsx`",
    status: "enforced",
  },
  {
    id: "ERR-03",
    category: "Resilience",
    priority: "P1",
    title: "Dedicated loading & 404 boundaries",
    detail: "Branded `loading.tsx` streaming fallback and `not-found.tsx` using Next.js `<Link>` for instant client recovery.",
    verification: "Visit any nonexistent route to verify",
    status: "enforced",
  },
  {
    id: "ERR-04",
    category: "Resilience",
    priority: "P0",
    title: "Zero animation / RAF memory leaks",
    detail: "Fixed infinite `requestAnimationFrame` loop in `SmoothScroll.tsx` and uncancelled timers in `Preloader.tsx` with clean unmount teardown.",
    verification: "Review cleanup hooks in both components",
    status: "enforced",
  },
  {
    id: "ERR-05",
    category: "Resilience",
    priority: "P0",
    title: "Event-delegated cursor (No listener leaks)",
    detail: "Replaced `MutationObserver` document re-binding in `CustomCursor.tsx` with a single delegated `mouseover` listener.",
    verification: "Review `src/components/CustomCursor.tsx`",
    status: "enforced",
  },
  {
    id: "ERR-06",
    category: "Resilience",
    priority: "P1",
    title: "React 19 strict-effect safety",
    detail: "Eliminated synchronous `setState` inside `useEffect` in `ProjectModal.tsx` by deriving lightbox state from the active project title.",
    verification: "ESLint `react-hooks/set-state-in-effect` passes",
    status: "enforced",
  },
  {
    id: "ERR-07",
    category: "Resilience",
    priority: "P1",
    title: "Strict TypeScript with zero `any` drift",
    detail: "`strict: true` enforced with proper Framer Motion `UseScrollOptions['offset']` types across scroll reveal helpers.",
    verification: "`tsc --noEmit` exits 0",
    status: "automated",
  },
  {
    id: "ERR-08",
    category: "Resilience",
    priority: "P1",
    title: "Graceful clipboard & storage fallbacks",
    detail: "Copy Email, Copy Checklist, and `sessionStorage` intro state handle strict-privacy browser denials without throwing.",
    verification: "Inspect try/catch guards across handlers",
    status: "enforced",
  },

  // Performance
  {
    id: "PERF-01",
    category: "Performance",
    priority: "P0",
    title: "Server Component root page architecture",
    detail: "Root `src/app/page.tsx` renders directly on the server without a `\"use client\"` root wrapper for leaner hydration and better crawlability.",
    verification: "Confirm no `\"use client\"` in `src/app/page.tsx`",
    status: "enforced",
  },
  {
    id: "PERF-02",
    category: "Performance",
    priority: "P0",
    title: "Zero LCP-blocking preloader gate",
    detail: "Removed the 3.5-second full-screen `opacity: 0` wall. Hero headline and profile photo paint immediately; replaced with a subtle non-blocking toast.",
    verification: "Hero renders at opacity 1 on first frame",
    status: "enforced",
  },
  {
    id: "PERF-03",
    category: "Performance",
    priority: "P0",
    title: "AVIF / WebP responsive `next/image` pipeline",
    detail: "Upgraded 1.9–2.25MB raw PNGs in Hero, Projects, and ProjectModal to `next/image` with AVIF/WebP negotiation, responsive `sizes`, and `priority` on the hero portrait.",
    verification: "Inspect `next.config.ts` images config",
    status: "enforced",
  },
  {
    id: "PERF-04",
    category: "Performance",
    priority: "P1",
    title: "Dynamic lazy loading for secondary overlays",
    detail: "`Chatbot`, `Mascot`, `ParticleCanvas`, `FloatingElements`, `CustomCursor`, and `CommandPalette` load via `next/dynamic` (`ssr: false`).",
    verification: "Inspect `src/components/PortfolioEnhancements.tsx`",
    status: "enforced",
  },
  {
    id: "PERF-05",
    category: "Performance",
    priority: "P1",
    title: "GPU-composited cursor & visibility-aware canvas",
    detail: "Cursor animates via `transform: translate3d` (no layout thrashing) and skips touch devices. Particle canvas pauses on hidden tabs, caps DPR at 2, and uses squared-distance checks.",
    verification: "Review `ParticleCanvas.tsx` & `CustomCursor.tsx`",
    status: "enforced",
  },
  {
    id: "PERF-06",
    category: "Performance",
    priority: "P2",
    title: "Immutable caching for project media",
    detail: "Sets `Cache-Control: public, max-age=31536000, immutable` on `/projects/:path*` so repeat visitors load demos instantaneously.",
    verification: "Inspect `next.config.ts` headers()",
    status: "enforced",
  },
  {
    id: "PERF-07",
    category: "Performance",
    priority: "P2",
    title: "Self-hosted fonts via `next/font/google`",
    detail: "Removed redundant external Google Fonts preconnect hints; fonts ship locally with `display: 'swap'` and zero layout flash.",
    verification: "Inspect `src/app/layout.tsx`",
    status: "enforced",
  },
  {
    id: "PERF-08",
    category: "Performance",
    priority: "P1",
    title: "HTTP compression enabled",
    detail: "Explicit `compress: true` in `next.config.ts` with clean Tailwind v4 CSS bundle and zero unused dependencies.",
    verification: "Inspect `next.config.ts` & `package.json`",
    status: "enforced",
  },

  // Growth & SEO
  {
    id: "SEO-01",
    category: "Growth & SEO",
    priority: "P0",
    title: "Canonical URLs & metadataBase",
    detail: "Defines `metadataBase`, per-route title templates, rich descriptions, keywords, and `alternates.canonical` across `/` and `/standards`.",
    verification: "Inspect `<head>` metadata tags",
    status: "enforced",
  },
  {
    id: "SEO-02",
    category: "Growth & SEO",
    priority: "P1",
    title: "Rich Schema.org JSON-LD entity graph",
    detail: "Emits `Person`, `WebSite`, and `ItemList` (`SoftwareSourceCode` / `SoftwareApplication`) schema for richer search results and knowledge-graph clarity.",
    verification: "Inspect inline `application/ld+json` script",
    status: "enforced",
  },
  {
    id: "SEO-03",
    category: "Growth & SEO",
    priority: "P1",
    title: "Dynamic OpenGraph & Twitter preview cards",
    detail: "Generates crisp 1200×630 social cards via `opengraph-image.tsx` to maximize click-through rate on LinkedIn, X, Discord, and Slack.",
    verification: "GET /opengraph-image",
    status: "enforced",
  },
  {
    id: "SEO-04",
    category: "Growth & SEO",
    priority: "P0",
    title: "Complete sitemap.xml & robots.txt",
    detail: "Lists `/` and `/standards`, exposes sitemap location, and disallows indexing of `/api/`.",
    verification: "GET /sitemap.xml & /robots.txt",
    status: "enforced",
  },
  {
    id: "SEO-05",
    category: "Growth & SEO",
    priority: "P2",
    title: "Web App Manifest (PWA metadata)",
    detail: "`src/app/manifest.ts` provides standalone display mode, theme colors, SVG icon, and Apple touch icon.",
    verification: "GET /manifest.webmanifest",
    status: "enforced",
  },
  {
    id: "SEO-06",
    category: "Growth & SEO",
    priority: "P1",
    title: "Low-friction conversion & sharing tools",
    detail: "One-click Copy Email fallback, instant `⌘K` Command Palette, Resume PDF access, and shareable Copy-as-Markdown checklist to boost retention and referrals.",
    verification: "Test Copy Email, ⌘K, and Copy Markdown",
    status: "enforced",
  },
  {
    id: "SEO-07",
    category: "Growth & SEO",
    priority: "P2",
    title: "Privacy-friendly analytics readiness",
    detail: "Ready for cookieless analytics (Plausible, Umami, or Vercel Web Analytics) with explicit CSP allowlisting so user privacy stays intact.",
    verification: "Post-deploy growth phase",
    status: "monitored",
  },

  // Accessibility
  {
    id: "A11Y-01",
    category: "Accessibility",
    priority: "P0",
    title: "Universal `prefers-reduced-motion` support",
    detail: "Respected across CSS, Framer Motion `MotionConfig`, `SmoothScroll`, `ParticleCanvas`, `CustomCursor`, and the intro indicator.",
    verification: "Toggle OS Reduce Motion preference",
    status: "enforced",
  },
  {
    id: "A11Y-02",
    category: "Accessibility",
    priority: "P0",
    title: "Zero nested interactive elements",
    detail: "Refactored `ProjectCard` to semantic `<article>` so GitHub/Live links and the `Explore Project` button are never nested inside another button role.",
    verification: "Inspect `src/components/Projects.tsx`",
    status: "enforced",
  },
  {
    id: "A11Y-03",
    category: "Accessibility",
    priority: "P0",
    title: "WCAG-compliant Contact form associations",
    detail: "Wires `<label htmlFor>` + `useId()`, `autoComplete`, `inputMode=\"email\"`, `aria-invalid`, `aria-describedby`, and `role=\"alert\"` error text.",
    verification: "Inspect `src/components/Contact.tsx`",
    status: "enforced",
  },
  {
    id: "A11Y-04",
    category: "Accessibility",
    priority: "P0",
    title: "Icon-only buttons carry explicit `aria-label`",
    detail: "Every icon-only control (including mobile menu, Command Palette, modal controls, and Footer back-to-top) is clearly labeled for screen readers.",
    verification: "Keyboard + screen-reader tab pass",
    status: "enforced",
  },
  {
    id: "A11Y-05",
    category: "Accessibility",
    priority: "P1",
    title: "Keyboard-first navigation & Escape traps",
    detail: "Mobile drawer (`aria-expanded`/`aria-controls`), ProjectModal, and Command Palette all close cleanly on `Escape` and support full arrow/tab navigation.",
    verification: "Navigate exclusively with keyboard",
    status: "enforced",
  },
  {
    id: "A11Y-06",
    category: "Accessibility",
    priority: "P1",
    title: "Scroll containment on overlays",
    detail: "Applies `overscroll-behavior: contain` on modal and palette dialogs so background scroll never leaks through.",
    verification: "Scroll inside modal/palette to confirm",
    status: "enforced",
  },
  {
    id: "A11Y-07",
    category: "Accessibility",
    priority: "P0",
    title: "Landmarks, skip link & visible focus rings",
    detail: "Semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `#main-content` skip link, `scroll-margin-top: 80px`, and high-visibility `:focus-visible` outlines.",
    verification: "Press Tab from top of page",
    status: "enforced",
  },
  {
    id: "A11Y-08",
    category: "Accessibility",
    priority: "P2",
    title: "`aria-live` status announcements",
    detail: "Clipboard copy actions, form draft handoff, and live posture checks announce changes politely to assistive technologies.",
    verification: "Click Copy Email or Run Live Checks",
    status: "enforced",
  },

  // Future-Proofing
  {
    id: "OPS-01",
    category: "Future-Proofing",
    priority: "P0",
    title: "Automated CI quality & security gate",
    detail: "GitHub Actions workflow runs deterministic `npm ci`, `npm audit --omit=dev --audit-level=high`, ESLint, TypeScript check, and production build on every push & PR.",
    verification: "`.github/workflows/quality-gate.yml`",
    status: "automated",
  },
  {
    id: "OPS-02",
    category: "Future-Proofing",
    priority: "P1",
    title: "Weekly Dependabot CVE & package updates",
    detail: "Grouped weekly PRs keep npm packages and GitHub Actions patched against newly disclosed vulnerabilities.",
    verification: "`.github/dependabot.yml`",
    status: "automated",
  },
  {
    id: "OPS-03",
    category: "Future-Proofing",
    priority: "P1",
    title: "Native Next.js 16 conventions (`proxy.ts`)",
    detail: "Uses Next.js 16's `proxy.ts` rather than deprecated `middleware.ts` and avoids legacy APIs to simplify future major upgrades.",
    verification: "Inspect `src/proxy.ts`",
    status: "enforced",
  },
  {
    id: "OPS-04",
    category: "Future-Proofing",
    priority: "P1",
    title: "Deterministic lockfile & reproducible builds",
    detail: "Commits `package-lock.json` and runs `npm ci` in CI with pinned Node 22 LTS for consistent cross-environment builds.",
    verification: "Inspect CI workflow & lockfile",
    status: "automated",
  },
  {
    id: "OPS-05",
    category: "Future-Proofing",
    priority: "P2",
    title: "Annual security.txt & post-deploy audit cadence",
    detail: "Documents ongoing Lighthouse, securityheaders.com, Rich Results Test, Search Console, and DNSSEC/CAA verification schedule.",
    verification: "Review checklist cadence in repository",
    status: "monitored",
  },
];

export function standardsToMarkdown(items: StandardItem[]): string {
  const lines: string[] = [
    "# Swaraj Ingale Portfolio — Engineering & Security Checklist",
    "",
    `Total enforced standards: ${items.length}`,
    "",
  ];
  for (const cat of STANDARD_CATEGORIES) {
    const group = items.filter((i) => i.category === cat);
    if (!group.length) continue;
    lines.push(`## ${cat}`);
    lines.push("");
    for (const item of group) {
      lines.push(`- [x] **${item.id}** (${item.priority}) — **${item.title}**: ${item.detail}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}
