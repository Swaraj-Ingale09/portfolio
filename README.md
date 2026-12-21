# Swaraj Ingale — Portfolio

[![Quality Gate](https://github.com/Swaraj-Ingale09/portfolio/actions/workflows/quality-gate.yml/badge.svg)](https://github.com/Swaraj-Ingale09/portfolio/actions/workflows/quality-gate.yml)

Personal portfolio and engineering-résumé site for **Swaraj Ingale** — Backend Engineer (Python, Django, DRF, FastAPI, PostgreSQL, Redis, Docker).

> **Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis · Resend · Zod

## Highlights

- **Cinematic single-page portfolio** — warm editorial design, physics-driven motion, parallax, particle canvas, and a full `prefers-reduced-motion` story.
- **Working contact form** — React Server Action + Zod validation, honeypot, per-IP rate limiting, sanitized HTML email delivery via [Resend](https://resend.com).
- **Strict per-request nonce CSP** (`src/proxy.ts`) plus OWASP headers: HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP, `poweredByHeader: false`.
- **SEO baked in** — metadata + Open Graph + Twitter card, JSON-LD (`Person`, `ProfilePage`, `WebSite`, `ItemList`), `sitemap.xml`, `robots.txt`, generated OG image.
- **⌘K / Ctrl+K command palette**, AI-ish rule-based chatbot, GitHub contribution heatmap, interactive project case studies.
- **`/standards`** — a 48-point engineering & security standards dashboard with live browser posture checks.
- **Automated quality gate** — every push runs lint → typecheck → `npm audit` (fails on high/critical) → production build.

## Project structure

```text
portfolio/
├── .github/workflows/quality-gate.yml   # CI: install, lint, tsc, audit, build
├── public/                              # profile, resume PDF, project media
├── scripts/
│   ├── measure-bundle.mjs               # gzipped size of everything the page loads
│   └── test-contact-action.mjs          # end-to-end contact action test
└── src/
    ├── proxy.ts                         # Next 16 proxy: nonce CSP + security headers
    ├── lib/                             # site config, sanitizing, Zod schemas
    ├── data/                            # standards checklist + project content
    ├── app/                             # layout, page, /standards, api/health, sitemap…
    └── components/                      # UI (Hero, Projects, Contact, Chatbot, …)
```

## Getting started

Requires **Node.js ≥ 22** (see `engines` in `package.json`).

```bash
git clone https://github.com/Swaraj-Ingale09/portfolio.git
cd portfolio
npm ci            # installs exactly what package-lock.json pins
```

Create `.env.local` (never commit it):

```bash
RESEND_API_KEY=re_xxxxxxxxxxxx   # required for the contact form
# Optional overrides:
# CONTACT_TO_EMAIL=you@example.com
# CONTACT_FROM_EMAIL=Portfolio <hi@yourdomain.com>
# NEXT_PUBLIC_SITE_URL=https://yourdomain.com

# Private visitor insights (/insights) — see the section below
INSIGHTS_PASSWORD=your-login-password
INSIGHTS_KEY=your-entry-key
```

Then:

```bash
npm run dev       # development server → http://localhost:3000
npm run build     # production build
npm run start     # serve the production build (test this, not just dev)
npm run lint      # eslint, zero warnings tolerated in CI
```

### Useful scripts

```bash
npm run insights:setup                                  # generate INSIGHTS_PASSWORD / INSIGHTS_KEY
node scripts/measure-bundle.mjs [url]                   # gzip payload of a running page
ACTION_ID=<id> node scripts/test-contact-action.mjs     # E2E contact-form test
```

## Private visitor insights (`/insights`)

A self-hosted, **owner-only** analytics dashboard — no third-party tracker, no
paid plan, and it is invisible to everyone else.

**What it records** (server-side, from the request itself):

- IP address, country/region/city, timezone and approximate coordinates
  (Vercel's free `x-vercel-ip-*` headers — no external IP/geo API)
- Serving edge colo (`x-vercel-id`, e.g. `bom1`) — where the request was served
- Browser, OS, device class, viewport, language and page path
- Unique visitors via a first-party `vid` cookie; contact-form leads are
  correlated to their visit, so a **name** appears when someone identifies
  themselves through the form

**How it stays private** (layered):

1. **Entry key** — the URL `/insights?k=<INSIGHTS_KEY>` is the only way the
   route exists. Without it (or the 30-day `insights_entry` cookie it mints)
   the response is an ordinary **404** from `src/proxy.ts` — for browsers,
   prefetches and crawlers alike.
2. **Password** — `INSIGHTS_PASSWORD` verifies a signed, httpOnly
   `insights_session` cookie (7 days) before any data is served. The data API
   answers `404`, never `401`, to unauthenticated callers.
3. **Crawlers** — `robots.txt` + `X-Robots-Tag: noindex` + `no-store` headers
   on `/insights` and `/api/visitors/*`.

**Setup:**

```bash
npm run insights:setup        # prints a password, key and your private URL
```

Paste the printed `INSIGHTS_PASSWORD` / `INSIGHTS_KEY` into `.env.local`
(never use `$` or `#` in the password — Next.js expands `$VARS` in `.env`
files) and restart. In development the route is reachable without the key so
the setup/login screens stay accessible; in production the key is mandatory.

**Storage:**

| Backend | When | Notes |
|---|---|---|
| Postgres (`DATABASE_URL`) | set on Neon / Vercel Postgres / Supabase free tier | history survives deploys, table auto-created |
| JSONL file (`.data/`) | default, local dev | gitignored; ephemeral on serverless — the dashboard says which backend is active |

The dashboard itself offers ranges (24 h / 7 d / 30 d / all), search, country
filter, Visitors/Leads tabs, a 14-day activity strip, per-row detail drawer,
CSV export, live refresh, and a `Sign out` that clears only the session cookie
so your bookmarked URL keeps working on your own browser.

## Quality gates

CI fails the build on any of:

| Gate | Command |
|---|---|
| Lint | `npx eslint . --max-warnings 0` |
| Types | `npx tsc --noEmit` |
| Security | `npm audit --omit=dev` (high/critical) |
| Build | `npm run build` |

## Deployment

Designed for **Vercel** (hobby plan is fine for a personal portfolio):

1. Import the repo — Framework preset auto-detects Next.js, Root Directory `portfolio/`.
2. Set `RESEND_API_KEY` (and optional overrides) in Project → Environment Variables for Production.
3. Set `INSIGHTS_PASSWORD` (and optionally `INSIGHTS_KEY`) for the private `/insights` dashboard, plus `DATABASE_URL` if you want visitor history to survive deploys.
4. Set Node.js version ≥ 22, then deploy.
5. Connect the custom domain and set `NEXT_PUBLIC_SITE_URL` to the final origin so canonical URLs, sitemap, and OG tags agree.

Your private dashboard URL is then `https://<domain>/insights?k=<INSIGHTS_KEY>` — bookmark it; anyone else gets a 404.

## License

Content and code © Swaraj Ingale. Screenshots and third-party marks belong to their respective owners.
