# Blockers, failures and missing items

Updated 2026-12-03.

## Blocking a review deployment

| # | Blocker | Impact | Owner / next step |
| --- | --- | --- | --- |
| B1 | **No Vercel project connected / no Vercel access in this session.** | No review URL. Tests on the deployed site (Lighthouse on Vercel, real headers over TLS, consent on the live preview) are UNTESTED. | Rimi/Hatim or designated admin: connect `burhan93/saifee-burhani-sbmaa` in Vercel, deploy branch `claude/determined-feynman-bw0a7h` as Preview; set no Production variables yet. |

## Blocking production (not the review)

| # | Blocker | Impact | Owner |
| --- | --- | --- | --- |
| B2 | Contact-form delivery destination unknown (`CONTACT_WEBHOOK_URL`) | Production forms return 503 until set; Preview sandbox only | Client + K Bizz |
| B3 | All SEO items PROPOSED, none approved | Route set not production-ready (standard §3.5) | SEO team |
| B4 | Design approval and licence for the Travisa reference | Design gate open | Design owner |
| B5 | Legal drafts (privacy, accessibility, terms) unreviewed | Cannot go live with drafts | Client legal |
| B6 | Final domain not stated in project inputs | `https://sbmedical.org` assumed | Client |
| B7 | Analytics ID not supplied | No measurement at launch (site works without it) | Client |

## Tests that could not run (UNTESTED)

| # | Test | Reason |
| --- | --- | --- |
| U1 | W3C CSS Validation Service (online) | jigsaw.w3.org returned HTTP 429 and a Cloudflare challenge to automated requests; local csstree validation PASSED. Run manually in a browser. |
| U2 | Lighthouse/CWV on Vercel; CrUX field data | No deployment; new site has no field data yet |
| U3 | Screen-reader walkthrough, forced-colors mode, Safari/Firefox | Not available in this environment |
| U4 | Real GA4 hits and consent signals in GA DebugView | No GA4 ID |
| U5 | Form delivery end-to-end | No destination (B2) |

## Missing assets / content

| # | Item | Status |
| --- | --- | --- |
| M1 | `ashara-clinics-cover.webp` | Download timed out repeatedly; used only by legacy `/home-v3/` (redirected), not needed by the new build |
| M2 | Vector / high-resolution SBMAA logo | Only 406×110 PNG exists; requested |
| M3 | Wire-transfer details as text | Currently an image (WCAG 1.4.5) |
| M4 | Per-photo descriptions for large galleries; sponsor names for the 2025 sponsor gallery | Generic legacy alts reused |
| M5 | Figma/XD frames, mobile frames, UI states | Not supplied; built from the live demo |
| M6 | Up-to-date content for the past October 2026 conference pages and the stale `/conferences/` description | Kept verbatim pending client |

## Known limitations (accepted for now, documented)

| # | Item | Note |
| --- | --- | --- |
| K1 | CSP `script-src 'unsafe-inline'` | Required for static generation without nonces (see `verification/SECURITY.md`) |
| K2 | Form rate limit is per serverless instance | Use a shared store (e.g. Vercel KV/Upstash) or a form provider's protection if spam appears |
| K3 | Non-trailing-slash variants of redirected legacy URLs (e.g. `/home-v3`) take two hops (308 slash normalisation → 301) | Legacy URLs always had trailing slashes, so indexed URLs are single-hop |
| K4 | Mobile Lighthouse TBT 80–180 ms (React runtime) | All measured pages ≥ 96 performance |
