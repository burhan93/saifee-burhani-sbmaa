# Approvals register

**No approval has been given for anything in this build.** Every row is PENDING. Do not mark a row
approved without the approver's name, date and a link or reference to the written decision.

Release gate (standard §25 J): design owner + SEO owner + client/legal + K Bizz owner must approve
before production. No DNS change, `main` merge or production-domain switch without explicit authorization.

## Design (owner: Amir/Rimi or designated design owner)

| # | Decision needed | Proposed | Status |
| --- | --- | --- | --- |
| D1 | Approve Travisa demo as the design source; record version/date and licence | as built | PENDING |
| D2 | White plate behind the SBMAA logo in the transparent header | as built | PENDING |
| D3 | Navigation grouped into About / Programs / Conferences / Members dropdowns; mobile menu below 1280px | as built | PENDING |
| D4 | Inner-page templates (no reference frames exist) | as built | PENDING |
| D5 | Cookie bar, accessibility widget, footer legal block styling | as built | PENDING |
| D6 | Home section mapping (which SBMAA content fills each reference section) | `docs/design-inventory.md` | PENDING |

## SEO (owner: SEO team)

| # | Decision needed | Proposed | Status |
| --- | --- | --- | --- |
| S1 | URL plan — all 26 legacy URLs kept at the same path; 4 new policy/sitemap URLs | `docs/seo/URL-PLAN.csv` | PENDING |
| S2 | Redirects for `/home-v2/`, `/home-v3/`, `/author/sfbmasa/` and feeds | `docs/seo/REDIRECT-MAP.csv` | PENDING |
| S3 | 28 proposed meta descriptions (legacy had only 2) | `URL-PLAN.csv` | PENDING |
| S4 | Titles and H1s (legacy values kept) | `URL-PLAN.csv` | PENDING |
| S5 | `/donate/` stays noindex (as legacy) | noindex | PENDING |
| S6 | Schema: NGO + WebSite, BreadcrumbList, BlogPosting, ItemList/Person | as built | PENDING |
| S7 | Time-bound 2026 conference pages: keep / update / archive | kept verbatim | PENDING |
| S8 | Internal-link plan | `docs/seo/INTERNAL-LINKS.csv` | PENDING |

## Client / business (owner: SBMAA)

| # | Decision needed | Status |
| --- | --- | --- |
| C1 | Final production domain (`https://sbmedical.org` assumed) | PENDING |
| C2 | Contact/sponsor form delivery destination (`CONTACT_WEBHOOK_URL`) and who receives leads | PENDING |
| C3 | Analytics: use GA4? Provide measurement ID | PENDING |
| C4 | Officer list and biographies current? | PENDING |
| C5 | Publish a phone number or office address? (none published today; none invented) | PENDING |
| C6 | MILES button labels ("Register", "Join WhatsApp", "Join StepUp") replacing raw URLs | PENDING |
| C7 | Wire-transfer details as text instead of image | PENDING |
| C8 | Media rights: confirm SBMAA owns/may use all migrated photos, logos (incl. sponsor logos) and PDFs | PENDING |
| C9 | Footer disclaimer wording (PART 1) | PENDING |
| C10 | Home counters "1000+" and "30+" (taken from legacy copy) still accurate | PENDING |

## Legal (owner: client's legal reviewer)

| # | Decision needed | Status |
| --- | --- | --- |
| L1 | Privacy Policy draft | PENDING |
| L2 | Accessibility Policy & Statement draft | PENDING |
| L3 | Terms of Use draft (governing law: California proposed) | PENDING |
| L4 | Applicability conclusions in `docs/privacy-applicability.md` (CalOPPA, CCPA, state laws, HIPAA, PIPEDA) | PENDING |
| L5 | Whether medical-practice notices (HIPAA NPP, non-discrimination, medical disclaimer) are needed | PENDING |

## Release (owner: K Bizz owner)

| # | Decision needed | Status |
| --- | --- | --- |
| R1 | Connect Vercel project to this repo (request to Rimi/Hatim or designated admin) | PENDING |
| R2 | Approve the Vercel review deployment | PENDING |
| R3 | Push to `main` | AUTHORIZED by repo owner (burhan93) in chat, 2026-12-03; `main` created at `601efea`. Does not approve SEO, design, legal or production launch |
| R4 | Set `SITE_INDEXABLE=true` in Production | NOT AUTHORIZED |
| R5 | DNS / production domain switch | NOT AUTHORIZED |
