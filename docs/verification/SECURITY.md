# Security verification

Date: 2026-12-03. Local `next start` (Vercel adds its own TLS/edge layer; not yet tested — no project).

## HTTP response headers (all routes, from `next.config.mjs`)

| Header | Value | Result |
| --- | --- | --- |
| Content-Security-Policy | `default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com; font-src 'self'; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; frame-src https://www.youtube-nocookie.com https://vimeo.com https://player.vimeo.com https://www.google.com https://form.jotform.com https://pci.jotform.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` | PASSED (present) |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains` | PASSED (present; effective only over HTTPS) |
| X-Content-Type-Options | `nosniff` | PASSED |
| X-Frame-Options | `DENY` | PASSED |
| Referrer-Policy | `strict-origin-when-cross-origin` | PASSED |
| Permissions-Policy | camera, microphone, geolocation, payment, usb, interest-cohort disabled | PASSED |
| Cross-Origin-Opener-Policy | `same-origin` | PASSED |
| X-Powered-By | removed | PASSED |
| X-Robots-Tag (non-production) | `noindex, nofollow, noarchive` | PASSED |

**Known trade-off:** `script-src` includes `'unsafe-inline'`. Next.js inlines its hydration data and the
Consent Mode boot script; a nonce-based CSP would force every page to render dynamically and lose static
generation. The site has no user-generated HTML, all migrated content is rendered as React text (no
`dangerouslySetInnerHTML` except the escaped JSON-LD and the fixed boot script), which limits XSS exposure.
Revisit with hash-based CSP if Next.js adds static hashing support. NEEDS CONFIRMATION (K Bizz security owner).

## Form endpoint `POST /api/contact/`

| Control | Test | Result |
| --- | --- | --- |
| Origin check | foreign origin → 403; malformed `Origin: null` → 403 (was a 500 before the fix) | PASSED |
| Method | GET → 405 | PASSED |
| Validation | empty/invalid fields → 422 with per-field messages | PASSED |
| Size limit | 25 KB body → 413 | PASSED |
| Rate limit | 5 per 10 min per IP (in-memory, per instance — best effort) | Code review; NOTE: not shared across serverless instances |
| Bot defence | honeypot field + minimum fill time; silently accepted | PASSED (honeypot) |
| Sandbox on non-production | delivery only when `VERCEL_ENV=production` **and** `SITE_INDEXABLE=true` | PASSED (sandbox response) |
| Logging | submitted content never logged | Code review |
| Secrets | `CONTACT_WEBHOOK_URL` is server-only (no `NEXT_PUBLIC_` prefix) | PASSED — not present in `.next/static` |

## Repository and dependencies

| Check | Result |
| --- | --- |
| `npm audit` (2026-12-03) | PASSED — 0 vulnerabilities |
| Runtime dependencies | 3 (`next`, `react`, `react-dom`) |
| Secrets in repo | PASSED — no `.env` files committed (`.gitignore` excludes `.env*`; only `.env.example` without values) |
| Secrets in client bundle (grep for webhook/key patterns in `.next/static`) | PASSED — none |
| Patient/personal data in repo | None. Officer names/bios and photos are those already published on the public legacy site |
| External links | `target="_blank"` always paired with `rel="noopener noreferrer"` | PASSED (code review of `SmartLink`) |

## Not tested

| Item | Status |
| --- | --- |
| TLS configuration / HSTS preload on Vercel | UNTESTED — no deployment |
| securityheaders.com / Mozilla Observatory scan | UNTESTED — needs a public URL |
| Penetration testing | Out of scope |
