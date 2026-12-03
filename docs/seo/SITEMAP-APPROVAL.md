# Sitemap approval — SEO blueprint gate

**Status: PROPOSED — NEEDS CONFIRMATION by the SEO team.** No URL is marked APPROVED. Nothing here
represents an SEO-team decision; it is the developer proposal the SEO team must review before production.

## Basis

The project replaces an indexed site, so the proposal **preserves every legacy URL that returned 200**
(crawl 2026-12-03, `docs/audit/crawl-status.txt`, legacy XML sitemap in `docs/audit/legacy-sitemap-index.xml`)
at the identical path, including WordPress-style trailing slashes. No slug was renamed, so no
indexed page needs a redirect. Every slug is already lowercase and hyphenated; none is keyword-stuffed.

## Counts (measured from `src/lib/routes.js` and the build)

| Measure | Count |
| --- | --- |
| Legacy URLs that returned 200 | 29 |
| Legacy URLs preserved at the same path | 26 |
| Legacy URLs redirected (theme demos + author archive) | 3 (+ 6 feed URLs) |
| New URLs (required policy pages + HTML sitemap) | 4 legal/sitemap (`/privacy-policy/`, `/accessibility-policy/`, `/terms-of-use/`, `/sitemap/`) + **0** keyword pages |
| Built routes (200) | 30 |
| In `sitemap.xml` | 29 (all except `/donate/`, which was noindex on the legacy site) |
| Location / city / service-area pages | 0 — none proposed (no doorway pages) |

Note: `/privacy-policy/` returned **404** on the legacy site, so it is a new URL.

## Proposed page groups and ownership

| Group | URLs | Content owner | SEO status |
| --- | --- | --- | --- |
| Homepage | `/` | SBMAA | PROPOSED |
| About / team | `/about-us/`, `/officers/`, `/testimonials/` | SBMAA | PROPOSED |
| Programs | `/mentorship/`, `/ashara-scholarships/`, `/webinar/`, `/healthcare-professionals/`, `/miles/` | SBMAA | PROPOSED |
| News | `/news-and-events/` | SBMAA | PROPOSED |
| Conferences | `/conference/`, `/conference/niyaz-e-hussain-as/`, `/conference-registration/`, `/abstract/`, `/live/`, `/shukran/`, `/conferences/`, `/conference-2025/`, 3 conference posts, `/category/past-events/`, `/sponsor/` | SBMAA | PROPOSED — several are time-bound (see below) |
| Members | `/important-links/`, `/donate/` (noindex) | SBMAA | PROPOSED |
| Contact | `/contact-us/` | SBMAA | PROPOSED |
| Policies | `/privacy-policy/`, `/accessibility-policy/`, `/terms-of-use/` | Client legal | DRAFT — NEEDS LEGAL REVIEW |
| HTML sitemap | `/sitemap/` | K Bizz | PROPOSED |
| 404 | any unknown path | K Bizz | PROPOSED |

The full per-route record (final URL, title, H1, description and its source, index flag, parent, group,
status) is in `URL-PLAN.csv`. `CONTENT-MAP.csv`, `INTERNAL-LINKS.csv` and `REDIRECT-MAP.csv` are
regenerated from the code with `scripts/seo/generate-seo-docs.mjs`.

## Questions for the SEO team (each blocks APPROVED status)

1. **Meta descriptions.** The legacy site published a description only on `/` and `/conferences/`.
   Proposed descriptions were drafted for the other routes from each page's own copy. Approve or rewrite.
2. **`/conferences/` legacy description** still advertises the 2024 conference ("Join us Nov. 8th to 10th
   for the 4th Annual SBMAA Conference in Los Angeles"). Kept verbatim; recommend updating.
3. **Time-bound pages.** `/conference/`, `/live/`, `/shukran/`, `/conference-registration/`,
   `/abstract/`, `/conference/niyaz-e-hussain-as/` describe the October 2026 conference, which has now
   passed. Keep, update or archive? (No change made without approval.)
4. **Overlap:** `/conferences/` vs `/category/past-events/` both list past conferences. Proposed: keep
   both (both indexed on legacy); consider canonicalising the category archive later.
5. **`/donate/`** was `noindex, nofollow` on the legacy site; preserved as noindex. Index it?
6. **Titles** are the legacy `<title>` values, unchanged for all 26 preserved URLs
   (template "Page - Saifee Burhani Medical Association America"). Approve, or supply optimised titles.
7. **Schema** in use: Organization/NGO + WebSite (site-wide), BreadcrumbList (inner pages),
   BlogPosting (3 conference posts), ItemList of Person (`/officers/`). Approve.
8. **Redirect targets** for `/home-v2/`, `/home-v3/` (theme demos → `/`) and `/author/sfbmasa/`
   (→ `/category/past-events/`). Approve.

## Sign-off

| Role | Name | Decision | Date |
| --- | --- | --- | --- |
| SEO owner | — | PENDING | — |
| Design owner | — | PENDING | — |
| Client | — | PENDING | — |
| K Bizz owner | — | PENDING | — |
