# W3C validation

Date: 2026-12-03. Build: `next build` (Next.js 16.5.0) served by `next start`, review mode
(`SITE_INDEXABLE` unset). HTML fetched with `curl` exactly as served (static HTML, before hydration).

## HTML — W3C Nu Html Checker

Tool: the official W3C Nu Html Checker, `vnu-jar` 26.11.28 (c15d66a), run locally
(`java -jar vnu.jar --format json`). This is the same checker that powers validator.w3.org/nu.
Raw per-file counts: `evidence/w3c-nu-summary.json`.

**Result: PASSED — 0 errors, 0 warnings on all 30 routes and the 404 page.**

The only messages are *info*-level notes "Trailing slash on void elements has no effect" (React/Next.js
serialise `<meta … />`, `<img … />`, `<link … />`). They are not errors or warnings and do not affect
conformance.

| Route | Errors | Warnings | Info | Result |
| --- | --- | --- | --- | --- |
| `/` | 0 | 0 | 54 | PASSED |
| `/about-us/` | 0 | 0 | 39 | PASSED |
| `/abstract/` | 0 | 0 | 35 | PASSED |
| `/accessibility-policy/` | 0 | 0 | 35 | PASSED |
| `/ashara-scholarships/` | 0 | 0 | 35 | PASSED |
| `/category/past-events/` | 0 | 0 | 41 | PASSED |
| `/conference-2025/` | 0 | 0 | 52 | PASSED |
| `/conference-registration/` | 0 | 0 | 35 | PASSED |
| `/conference/` | 0 | 0 | 41 | PASSED |
| `/conference/niyaz-e-hussain-as/` | 0 | 0 | 35 | PASSED |
| `/conferences/` | 0 | 0 | 38 | PASSED |
| `/contact-us/` | 0 | 0 | 44 | PASSED |
| `/donate/` | 0 | 0 | 36 | PASSED |
| `/healthcare-professionals/` | 0 | 0 | 35 | PASSED |
| `/important-links/` | 0 | 0 | 35 | PASSED |
| `/live/` | 0 | 0 | 35 | PASSED |
| `/mentorship/` | 0 | 0 | 36 | PASSED |
| `/miles/` | 0 | 0 | 38 | PASSED |
| `/news-and-events/` | 0 | 0 | 50 | PASSED |
| `/officers/` | 0 | 0 | 51 | PASSED |
| `/privacy-policy/` | 0 | 0 | 37 | PASSED |
| `/sbmaa-annual-medical-conference-2022/` | 0 | 0 | 101 | PASSED |
| `/sbmaa-annual-medical-conference-2023/` | 0 | 0 | 83 | PASSED |
| `/sbmaa-annual-medical-conference-2024/` | 0 | 0 | 126 | PASSED |
| `/shukran/` | 0 | 0 | 36 | PASSED |
| `/sitemap/` | 0 | 0 | 35 | PASSED |
| `/sponsor/` | 0 | 0 | 45 | PASSED |
| `/terms-of-use/` | 0 | 0 | 35 | PASSED |
| `/testimonials/` | 0 | 0 | 35 | PASSED |
| `/this-route-does-not-exist/` | 0 | 0 | 20 | PASSED |
| `/webinar/` | 0 | 0 | 35 | PASSED |

Errors fixed during QA (all re-verified above): element IDs containing spaces (checkbox IDs in the
sponsor form, now sanitised); Private Use Area icon-font characters in migrated copy (stripped);
"section lacks heading" on the 404 page (changed to `div`).

## CSS

| Check | Tool | Result |
| --- | --- | --- |
| Syntax/property validation of the production CSS bundle (`.next/static/chunks/*.css`, one file, all routes share it) | `csstree-validator` (CSSTree syntax definitions, current CSS specs) | **PASSED** — 0 errors |
| W3C CSS Validation Service (jigsaw.w3.org) | online service | **UNTESTED** — the service returned HTTP 429 and then a Cloudflare bot challenge to automated requests on 2026-12-03 (three attempts). The only downloadable build of the W3C validator (Maven `org.w3c.css:css-validator` 20100131) predates custom properties and is not a meaningful test. **Action:** upload `.next/static/chunks/*.css` manually at https://jigsaw.w3.org/css-validator/ from a browser after the Vercel review deploy and record the result here. |

Note on expected W3C CSS output: the stylesheet uses current, widely supported features (custom
properties, `clamp()`, `aspect-ratio`, `:focus-visible`, `inset`). Older W3C profiles can flag
some of these as warnings; record any such item rather than removing the feature.

## Re-run

```bash
node scripts/seo/generate-seo-docs.mjs http://localhost:3000
```

(That script verifies links and redirects. W3C/axe/Lighthouse were run from a scratch QA harness;
the commands are documented in `docs/FINAL-REPORT.md` §Reproduce.)
