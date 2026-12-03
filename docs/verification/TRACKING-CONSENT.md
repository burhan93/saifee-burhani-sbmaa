# Tracking & consent verification

Date: 2026-12-03. Tool: Playwright Chromium; every request to Google Tag Manager / Google Analytics /
DoubleClick / Facebook / YouTube / Vimeo / Jotform / Google Maps was intercepted and counted.
Test scripts were run from the scratch QA harness (summarised in `docs/FINAL-REPORT.md` §Reproduce).

## Implementation summary

| Item | Implementation |
| --- | --- |
| Consent Mode v2 defaults | Inline `<head>` script before any tag: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` = **denied**; `functionality_storage`, `security_storage` = granted; `wait_for_update: 500`; `ads_data_redaction: true` |
| Stored choice | `localStorage["sbmaa-consent-v1"]` = `{analytics, advertising, gpc, ts}`; re-applied in `<head>` before tags on later visits |
| Cookie bar | Equal-weight **Allow \| Deny \| Preferences** buttons; no pre-ticked boxes; bar stays until a choice is made |
| Preferences dialog | Native `<dialog>`: Strictly necessary (always on, disabled), Analytics, Advertising; Save choices / Deny all |
| Reopen / withdraw | Footer **"Privacy settings"** button on every page reopens the dialog |
| Withdrawal | Consent update → denied; first-party `_ga`, `_ga_*` cookies deleted |
| GPC | `navigator.globalPrivacyControl === true` → advertising forced to denied and its checkbox disabled; message shown in the bar |
| DNT | Not used as a signal (deprecated, inconsistent); disclosed in the Privacy Policy draft |
| Tags | Only GA4 (`NEXT_PUBLIC_GA4_ID`), loaded **only** after Analytics consent, **only** when `SITE_INDEXABLE=true`, **not** on Vercel Preview. `NEXT_PUBLIC_GTM_ID` is reserved and not loaded. No advertising pixels exist in the build. |
| Data sent | `anonymize_ip`; no form content, names, emails or other personal data are pushed to `dataLayer` or analytics |
| Embeds | YouTube (rewritten to `youtube-nocookie.com`), Vimeo, Google Maps and Jotform load **only after a click** on a facade; a plain link to the provider is always offered |
| Fonts | Self-hosted (`next/font`) — no request to Google Fonts |

## Network tests

`preConsent` = third-party requests on first load before any choice. "Loaded" lists the requests the
choice caused. Each scenario then reloaded the page to check that the stored choice is honoured.

### A. Review build (SITE_INDEXABLE unset — what the Vercel review URL serves)

| Scenario | Pre-consent 3rd-party | After choice | After reload | Consent update pushed | Result |
| --- | --- | --- | --- | --- | --- |
| Deny | 0 | none | 0 | all denied | PASSED |
| Allow | 0 | none (tracking disabled on review builds) | 0 | analytics + ads granted | PASSED |
| Preferences → Analytics only | 0 | none | 0 | analytics granted, ads denied | PASSED |
| Allow with GPC on | 0 | none | 0 | analytics granted, **ads denied** (GPC) | PASSED |
| Allow → footer Privacy settings → Deny all | 0 | none | 0 | granted → then all denied | PASSED |

### B. Vercel Preview with production variables set by mistake (`VERCEL_ENV=preview`, `SITE_INDEXABLE=true`, GA ID set)

| Scenario | Pre-consent | After choice | After reload | Result |
| --- | --- | --- | --- | --- |
| Deny / Allow / Analytics only / GPC / Withdraw | 0 | none | 0 | PASSED — no analytics on Preview |
| robots | `X-Robots-Tag: noindex, nofollow, noarchive`, robots.txt `Disallow: /`, meta `noindex` | | | PASSED |

### C. Production simulation (`SITE_INDEXABLE=true`, `NEXT_PUBLIC_GA4_ID=G-TEST000000`, no VERCEL_ENV) — GA responses mocked

| Scenario | Pre-consent | After choice | After reload | Result |
| --- | --- | --- | --- | --- |
| Deny | 0 | none | 0 | PASSED |
| Allow | 0 | `gtag/js?id=G-TEST000000` | loaded again (stored consent) | PASSED |
| Preferences → Analytics only | 0 | `gtag/js` | loaded again | PASSED |
| Allow with GPC | 0 | `gtag/js` (analytics allowed); `ad_*` stay denied | loaded again | PASSED |
| Allow → Privacy settings → Deny all | 0 | `gtag/js` from the Allow; consent update → denied | **not** loaded after reload | PASSED |
| Cookies before any choice | none set | | | PASSED |
| Cookies after Allow (mocked GA sets `_ga`, `_ga_TEST000000`) → withdraw | `_ga*` deleted on withdrawal | | | PASSED |

### D. Embeds (review build)

| Page | 3rd-party before click | After clicking the facade | Result |
| --- | --- | --- | --- |
| `/sbmaa-annual-medical-conference-2023/` (YouTube playlist) | 0 | `www.youtube-nocookie.com` only | PASSED |
| `/abstract/` (Jotform) | 0 | `form.jotform.com` only | PASSED |
| `/conference/` (Google Maps) | 0 | `www.google.com` only | PASSED |
| `/` (home) | 0 | — (video cards link out; thumbnails self-hosted) | PASSED |

## Forms (lead safety)

| Test | Result |
| --- | --- |
| Valid submission on a non-production build | 200 `{"sandbox":true}` — "validated but NOT delivered" | PASSED |
| Honeypot filled | 200 generic thank-you, silently dropped | PASSED |
| Foreign `Origin` header | 403 | PASSED |
| `GET /api/contact/` | 405 | PASSED |
| Delivery to `CONTACT_WEBHOOK_URL` in production | **UNTESTED** — no destination configured (BLOCKERS) |
| Form submissions never logged, never sent to analytics | Verified by code review (`src/app/api/contact/route.js`, `InquiryForm.jsx`) |

## Not tested / pending

| Item | Status |
| --- | --- |
| Real GA4 property receiving hits with consent signals (Tag Assistant / DebugView) | UNTESTED — no GA4 ID supplied |
| Consent behaviour on the live Vercel review URL | UNTESTED — Vercel project not connected |
| Safari / Firefox / mobile browsers | UNTESTED — Chromium only |
| Brave/Firefox real GPC signal (simulated via `navigator.globalPrivacyControl`) | Simulated only |
