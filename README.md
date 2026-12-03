# Saifee Burhani Medical Association America — website

Next.js rebuild of **https://sbmedical.org** (Saifee Burhani Medical Association America, "SBMAA"),
built to the *K Business Solutions Inc. Internal New-Build Standard V1 (aligned to Migration V12)*.

> **Status: review build, not live.** Nothing here changes DNS, the production domain or the `main`
> branch. Every SEO item, content decision and legal page is **PROPOSED / NEEDS CONFIRMATION** —
> see [`docs/APPROVALS.md`](docs/APPROVALS.md) and [`docs/BLOCKERS.md`](docs/BLOCKERS.md).
> Full results: [`docs/FINAL-REPORT.md`](docs/FINAL-REPORT.md).

## Stack

- Next.js 16 (App Router), React 19, native JavaScript/JSX, standard CSS (`src/app/globals.css`),
  semantic HTML. No Tailwind, Bootstrap, jQuery or WordPress.
- Every route is statically generated (SSG). The only server code is `POST /api/contact/`.
- Fonts self-hosted through `next/font` (Roboto + Open Sans, as in the approved design).
- Images: client media migrated from the legacy site under the same `/wp-content/uploads/...` paths
  (so legacy image URLs keep working), served through `next/image` (AVIF/WebP) where useful.

## Run locally

```bash
npm ci
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Production build and local server:

```bash
npm run build && npm start
```

Node 20+ is required.

## Environment variables (set in Vercel, never committed)

| Variable | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | all | Canonical origin. Default `https://sbmedical.org`. **Never** a `vercel.app` URL. |
| `SITE_INDEXABLE` | Production only, after release approval | `true` enables indexing (robots, meta robots, `X-Robots-Tag`) and allows tracking. Anything else = noindex everywhere, no analytics. |
| `NEXT_PUBLIC_GA4_ID` | Production | GA4 measurement ID. Loaded only after the visitor allows Analytics. Empty = no analytics. |
| `NEXT_PUBLIC_GTM_ID` | Production | Reserved; not loaded by the current build (see `docs/verification/TRACKING-CONSENT.md`). |
| `CONTACT_WEBHOOK_URL` | Production only | Server-side delivery endpoint for the contact/sponsor forms. Unset = 503 in production; Preview always runs in sandbox mode and delivers nothing. |

Preview deployments (`VERCEL_ENV=preview`) never load analytics and never deliver leads, whatever
the variables say.

## Project layout

```
src/app/                 routes (one folder per URL, trailing-slash URLs preserved from WordPress)
src/app/api/contact/     form endpoint (validation, origin check, rate limit, honeypot, sandbox)
src/components/          Header, NavMenu, Footer, ConsentManager, A11yWidget, Embed facade, forms…
src/content/pages/*.json migrated page copy (generated from docs/audit/content/*.md)
src/content/media.json   image dimension manifest (prevents layout shift)
src/lib/site.js          verified organization facts + navigation
src/lib/routes.js        route registry = implemented URL plan (titles, descriptions, index flags)
src/lib/seo.js           metadata helper (canonical always on the production domain)
public/wp-content/       migrated client media (same paths as the legacy site)
scripts/audit/           legacy-content → JSON pipeline + curation patches
scripts/seo/             regenerates docs/seo/*.csv from the registry and a running build
docs/                    audit, SEO plan, verification evidence, approvals, blockers, final report
```

## Content pipeline

1. Legacy pages were captured to Markdown in `docs/audit/content/` (2026-12-03 crawl).
2. `scripts/audit/build-content.sh` converts them to `src/content/pages/*.json`
   (`md-to-blocks.py`) and applies the logged structural fixes (`patch-blocks.py`).
3. `scripts/build-media-manifest.py` refreshes `src/content/media.json` after adding images.

To edit copy, edit the JSON (or the Markdown and re-run the pipeline). Page-specific layouts live
in `src/app/<route>/page.jsx`.

## Adding a page

1. Add the route to `src/lib/routes.js` (path, title, description, group, `index`).
2. Create `src/app/<path>/page.jsx` exporting `metadata = pageMetadata("<path>")`.
3. Rebuild. The page then appears in `sitemap.xml` (if indexable), the HTML sitemap and breadcrumbs.
4. Run `node scripts/seo/generate-seo-docs.mjs http://localhost:3000` to refresh the SEO CSVs.

## Quality gates (see `docs/verification/`)

W3C Nu HTML (0 errors, every route), CSS syntax validation, axe-core WCAG 2.2 AA (desktop + mobile),
keyboard test, Lighthouse mobile/desktop, consent network tests, responsive overflow test at
1920/1440/1366/768/390/375, redirect checks, `npm audit`.

## Deployment

Deployment is Vercel (Git integration). The Vercel project is **not yet connected**; this needs
K Bizz access (see `docs/BLOCKERS.md`). Do not switch DNS, add the production domain or merge to `main`
without written authorization.

### Vercel setup checklist (for the admin who connects the project)

1. Import `burhan93/saifee-burhani-sbmaa` (framework preset: Next.js; `vercel.json` included).
2. Preview environment: set **nothing** except optionally `NEXT_PUBLIC_SITE_URL=https://sbmedical.org`.
   Previews are always noindex, load no analytics and deliver no form submissions.
3. Production environment (only after the release gate): `SITE_INDEXABLE=true`, `CONTACT_WEBHOOK_URL`,
   optionally `NEXT_PUBLIC_GA4_ID`.
4. Do **not** add the `sbmedical.org` domain or change DNS without written authorization.

## Rollback

- The legacy WordPress site stays untouched and live until cutover; rollback before DNS change = do nothing.
- After cutover: point DNS back to the legacy host (keep the old host running for at least 30 days),
  or use Vercel "Instant Rollback" to a previous production deployment for code regressions.
- Legacy media paths (`/wp-content/uploads/...`) are preserved, so rolling either way keeps image URLs valid.

## Ownership and handoff

| Area | Owner |
| --- | --- |
| Design approval | Design owner (Amir/Rimi or designated) |
| SEO plan, titles, descriptions, schema | K Bizz SEO team |
| Content, facts, legal drafts | SBMAA (client) + client legal |
| Repo, Vercel, DNS | K Bizz admin (Rimi/Hatim or designated) |
| Code | K Bizz development |

Open items: `docs/APPROVALS.md`, `docs/BLOCKERS.md`. Support: contact K Business Solutions Inc.
(https://www.kbizzsolutions.com/).
