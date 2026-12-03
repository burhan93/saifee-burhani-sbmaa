# Final report — SBMAA new build (review stage)

Date: 2026-12-03. Every result is **PASSED / FAILED / UNTESTED** and backed by the evidence named.
Scores and counts are measured, not estimated. **Nothing is approved** (see `APPROVALS.md`).

**Overall status: review build complete and pushed. NOT production-ready.** Approvals are pending,
and the Vercel review deployment is blocked by missing project access (`BLOCKERS.md` B1).

| # | Item | Result |
| --- | --- | --- |
| 1 | Project type | **Replacement of an indexed site** (mode b): sbmedical.org, WordPress/Divi |
| 2 | Design source | Travisa demo, https://gutenverse.jegstudio.com/travisa/ (live HTML; no Figma). Version/approval date: **NEEDS CONFIRMATION** |
| 3 | URL counts | Legacy 200 URLs: 29. Planned (proposed) routes: 30. **Approved: 0.** Built (200): 30. In sitemap.xml: 29 |
| 4 | URL-plan compliance | PASSED. All 30 routes in `URL-PLAN.csv` are built at exactly those paths; no extra or renamed slugs |
| 5 | Service/city pages | None created; no doorway pages. PASSED |
| 6 | Legacy URL preservation | PASSED. 26/26 kept legacy URLs return 200 at the same path; 9 redirects (3 pages + 6 feeds) return 301 in a single hop to the corresponding page (`REDIRECT-MAP.csv`, verified locally). Unknown paths return 404 |
| 7 | Design at six viewports | PASSED for layout, section order and overflow (186 page-widths, 0 issues). Visual comparison with the reference at 1440 and 390. Pixel diff UNTESTED (not meaningful with different content). On Vercel: UNTESTED (`verification/DESIGN-QA.md`) |
| 8 | Titles, descriptions, H1, canonicals, schema | PASSED (technical). Unique title and description on every route; one H1 per page; canonical = `https://sbmedical.org/<path>/` (never vercel.app, also on Preview); JSON-LD NGO+WebSite / BreadcrumbList / BlogPosting / ItemList. Content: PROPOSED |
| 9 | Unique content and internal links | PASSED. 175 internal links extracted from the rendered HTML, **0** non-200 (`INTERNAL-LINKS.csv`). No orphan routes (all linked from nav, footer or HTML sitemap) |
| 10 | Alt text and media rights | Alt: PASSED (0 content images with empty legacy alt; decorative images `alt=""`; register in `alt-text-added.md`). Media rights: **NEEDS CONFIRMATION** (client photos from legacy site; no demo or stock imagery used) |
| 11 | Forms / conversions | Validation, origin check, honeypot, size limit, sandbox: PASSED. End-to-end delivery: **UNTESTED** (no destination). Jotform embeds load after click: PASSED |
| 12 | Cookie consent / tracking | PASSED. Deny/Allow/Preferences/GPC/withdraw network tests on review, preview-with-prod-vars and production-simulation builds: 0 third-party requests before consent; GA only after Analytics consent and only in production; `_ga` cookies cleared on withdrawal (`verification/TRACKING-CONSENT.md`) |
| 13 | Accessibility | axe-core 4.14.1, WCAG 2.2 AA tags: **0 violations in 62 scans** (31 pages × desktop/mobile). Keyboard script: 15/15 PASSED. Contrast on photo backgrounds checked by calculation: PASSED. Screen reader: UNTESTED (`verification/ACCESSIBILITY.md`). No ADA compliance claim |
| 14 | W3C | HTML (Nu checker 26.11.28): **0 errors, 0 warnings on all 31 pages**. PASSED. CSS: csstree validation PASSED; online W3C CSS service UNTESTED (blocked by its bot challenge) (`verification/W3C.md`) |
| 15 | Lighthouse 13.7.0 (local production build, indexable mode, no GA) | See table below. PASSED against the 90–100 targets on all 16 measured runs |
| 16 | Core Web Vitals / field data | Lab: LCP 0.3–0.5 s desktop and 1.4–2.4 s mobile; CLS ≤ 0.012; TBT ≤ 180 ms mobile. Field (CrUX) data: **UNTESTED / not available** (new site not deployed) |
| 17 | Agentic browsing | Lighthouse "agentic-browsing" category 100 on all runs. No other AI-agent test run. `llms.txt` provided |
| 18 | Policies | Created as DRAFT: Privacy Policy, Accessibility Policy & Statement, Terms of Use; HTML Sitemap built. Legacy had no policy pages (`/privacy-policy/` was 404). Applicability: `privacy-applicability.md`. All approvals PENDING |
| 19 | Git / Vercel | Repo `burhan93/saifee-burhani-sbmaa`, branch `claude/determined-feynman-bw0a7h`, build commit `f1c4684` (later commits on this branch add only this report). **Vercel review URL: none — BLOCKED** (no project connected; GitHub shows no deployments or statuses) |
| 20 | Hosting, rollback, blockers | See below and `BLOCKERS.md` |
| 21 | Approvals | Design, SEO, client, legal, K Bizz owner: **all PENDING** (`APPROVALS.md`) |

## Lighthouse (lab, Chromium, local `next start`, `SITE_INDEXABLE=true`)

Mobile = default Lighthouse mobile emulation (slow 4G, 4× CPU). Desktop = `--preset=desktop`.
Raw data: `verification/evidence/lighthouse-summary.json`.

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (run 1/2/3) | Mobile | 96 / 98 / 97 | 100 | 100 | 100 | 2.3 / 1.6 / 1.6 s | 0.012 | 160–180 ms |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 0.001 | 10 ms |
| `/about-us/` | Mobile / Desktop | 98 / 100 | 100 | 100 | 100 | 2.2 / 0.3 s | 0.012 / 0.001 | 100 / 0 ms |
| `/contact-us/` | Mobile / Desktop | 100 / 100 | 100 | 100 | 100 | 1.4 / 0.5 s | 0.012 / 0.001 | 80 / 0 ms |
| `/officers/` | Mobile / Desktop | 99 / 100 | 100 | 100 | 100 | 1.6 / 0.5 s | 0.012 / 0.001 | 90 / 0 ms |
| `/mentorship/` | Mobile / Desktop | 100 / 100 | 100 | 100 | 100 | 1.4 / 0.4 s | 0.012 / 0.001 | 80 / 10 ms |
| `/sponsor/` | Mobile / Desktop | 97 / 100 | 100 | 100 | 100 | 2.4 / 0.3 s | 0.012 / 0.001 | 130 / 0 ms |
| `/sbmaa-annual-medical-conference-2024/` | Mobile / Desktop | 99 / 100 | 100 | 100 | 100 | 1.6 / 0.5 s | 0.012 / 0.001 | 130 / 10 ms |

Notes: in review mode (noindex) Lighthouse SEO is 69 **by design** (the `is-crawlable` audit fails on purpose).
An earlier mobile home run scored 82 because two collage images were served at full size; fixed with
responsive `next/image`, then re-measured above. Runs on Vercel's CDN: UNTESTED.

## Build and dependency checks

| Check | Result |
| --- | --- |
| Fresh copy → `npm ci` → `npm run build` | PASSED (35 static outputs incl. 30 pages, sitemap.xml, robots.txt, 404, icons) |
| `npm audit` | PASSED, 0 vulnerabilities |
| Preview noindex / production metadata separation | PASSED: Preview has noindex header, robots `Disallow: /` and meta noindex, even with `SITE_INDEXABLE=true` set by mistake; canonicals always on the production domain |
| Secrets | PASSED, none in the repo or client bundle |
| Security headers / CSP | PASSED (present); `'unsafe-inline'` trade-off documented (`verification/SECURITY.md`) |
| Content pipeline reproducible | PASSED (re-run is byte-identical) |

## Changes made during QA (all re-verified)

W3C ID and Private Use Area character fixes; 404 landmark; `/important-links/` landmark name;
legacy redirects changed from 308 to 301; responsive images for the home collage; `/miles/` buttons
relabelled (raw URLs overflowed on phones); `.btn` wrap safeguard; `_ga` cookie cleanup on withdrawal;
Preview can never be indexable; malformed `Origin` returns 403 (was 500); removed the dead `lint` script.

## Hosting cost projection

The site is static (30 pre-rendered pages, about 60 MB of media) plus one small serverless form endpoint.
Vercel's Hobby plan is for non-commercial personal use, and an organisation's site would normally run on a
paid team plan. Pricing and plan terms must be checked on vercel.com/pricing at setup time. This report
gives **no dollar figure**, because none was verified in this session. Expected usage drivers: image
optimisation (next/image transformations) and bandwidth for the conference galleries. Both are small
for an association-size audience, but unmeasured. NEEDS CONFIRMATION by the K Bizz admin.

## Rollback plan

Before cutover there is nothing to roll back: the legacy site stays live and untouched. After an
authorized cutover, use Vercel Instant Rollback for code regressions, or point DNS back to the legacy
host, which must be kept running for at least 30 days. Legacy `/wp-content/uploads/` URLs are identical
on both, so image links survive either way.

## Repository observations for the K Bizz admin

- The GitHub repository is **public** (`private: false`). All committed content is already public on
  the legacy site, and no secrets are committed. Confirm that public visibility is intended.
- The repository was empty, so the working branch became the GitHub **default branch**. At the repo
  owner's request (2026-12-03), `main` was created from commit `601efea`. The default branch is still the
  working branch; switching it to `main` is a repo setting for the owner. If a Vercel project is later
  connected with `main` as its production branch, pushes to `main` deploy to Production, but the site stays
  noindex with no analytics and no lead delivery until `SITE_INDEXABLE=true` is set.

## Reproduce

```bash
npm ci && npm run build && npm start
```

```bash
node scripts/seo/generate-seo-docs.mjs http://localhost:3000
```

The W3C Nu (`vnu-jar`), axe-core, Lighthouse and Playwright consent, keyboard and responsive scripts ran
from a scratch QA harness outside the repo. Their settings and results are recorded in `docs/verification/`.
