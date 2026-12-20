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
node scripts/measure-bundle.mjs [url]     # gzip payload of a running page
ACTION_ID=<id> node scripts/test-contact-action.mjs   # E2E contact-form test
```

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
3. Set Node.js version ≥ 22, then deploy.
4. Connect the custom domain and set `NEXT_PUBLIC_SITE_URL` to the final origin so canonical URLs, sitemap, and OG tags agree.

## License

Content and code © Swaraj Ingale. Screenshots and third-party marks belong to their respective owners.
