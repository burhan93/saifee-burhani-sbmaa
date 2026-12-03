# Accessibility verification (target: WCAG 2.2 AA)

Date: 2026-12-03. Build: `next build` + `next start`, review mode. Browser: Playwright Chromium.

> No claim of "ADA compliance" or legal conformance is made. Automated tools find only a subset of
> issues; the accessibility widget does not make a site accessible. Results below are evidence of
> the tested scope only.

## 1. Automated — axe-core 4.14.1

Rule tags: `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa, best-practice`.
Viewports: desktop 1440×900 and mobile 390×844 → 31 URLs × 2 = 62 scans (home listed once).
Raw results: `evidence/axe-results.json`.

**Result: PASSED — 0 violations in 62 scans.**

| Route | Desktop violations | Mobile violations | Rules passed (D/M) | Needs manual review | Result |
| --- | --- | --- | --- | --- | --- |
| `/` | 0 | 0 | 46/46 | color-contrast | PASSED |
| `/about-us/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/abstract/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/accessibility-policy/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/ashara-scholarships/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/category/past-events/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/conference-2025/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/conference-registration/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/conference/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/conference/niyaz-e-hussain-as/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/conferences/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/contact-us/` | 0 | 0 | 48/48 | color-contrast | PASSED |
| `/donate/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/healthcare-professionals/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/important-links/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/live/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/mentorship/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/miles/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/news-and-events/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/officers/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/privacy-policy/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/sbmaa-annual-medical-conference-2022/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/sbmaa-annual-medical-conference-2023/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/sbmaa-annual-medical-conference-2024/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/shukran/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/sitemap/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/sponsor/` | 0 | 0 | 48/48 | color-contrast | PASSED |
| `/terms-of-use/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/testimonials/` | 0 | 0 | 44/44 | color-contrast | PASSED |
| `/this-route-does-not-exist/` | 0 | 0 | 43/43 | color-contrast | PASSED |
| `/webinar/` | 0 | 0 | 44/44 | color-contrast | PASSED |

Violation fixed during QA: `landmark-unique` on `/important-links/` (two regions with the same
accessible name) — renamed; re-scan clean.

### "Needs review" items (axe `incomplete`)

`color-contrast` is reported as *incomplete* wherever text sits on a photograph (home hero, inner
page heroes, in-memoriam banner) because axe cannot compute contrast against an image.

Manual calculation: in all three components the photo is rendered at 25–30% opacity over a solid navy
`#29313c` layer, and the text is white. Worst case is a pure-white photo area:

| Component | Photo opacity | Worst-case background | White-text contrast | AA (4.5:1) |
| --- | --- | --- | --- | --- |
| `.page-hero` | 0.25 | rgb(94,100,109) | 5.97:1 | PASSED |
| `.hero` (home) | 0.28 | rgb(101,107,115) | 5.38:1 | PASSED |
| `.banner` | 0.30 | rgb(105,111,118) | 5.08:1 | PASSED |

Status: **PASSED (calculated)**. The high-contrast widget mode also removes these photos entirely.

## 2. Keyboard and focus — scripted (Playwright)

| Check | Result |
| --- | --- |
| First Tab lands on "Skip to main content" | PASSED |
| Skip link moves focus to `<main id="main">` | PASSED |
| Cookie "Preferences" opens dialog with keyboard; focus moves inside | PASSED |
| Esc closes the preferences dialog | PASSED |
| Desktop submenu opens with Enter; `aria-expanded` updates | PASSED |
| Tab moves into the open submenu | PASSED |
| Esc closes submenu and returns focus to its toggle | PASSED |
| Visible focus indicator (3px solid outline) | PASSED |
| Accessibility widget opens/closes by keyboard (Enter / Esc) | PASSED |
| Mobile (390px) menu opens with keyboard and closes with Esc | PASSED |
| Contact form: empty submit marks fields `aria-invalid`, shows linked errors, moves focus to the status message | PASSED |

## 3. Built-in accessibility features

- Semantic landmarks (`header`, `nav` with labels, `main`, `footer`), one `h1` per page, sequential headings
  (legacy heading skips normalised).
- Skip link; visible `:focus-visible` outline everywhere; no keyboard traps; menus close on Esc and outside click.
- Links opening a new tab announce "(opens in a new tab)"; external links use `rel="noopener noreferrer"`.
- Forms: visible labels, `autocomplete`, required indication, error text linked by `aria-describedby`,
  status region with focus management; honeypot is hidden from assistive tech.
- Embeds: click-to-load buttons with descriptive names + a plain link to the provider; iframes have titles.
- Images: meaningful alt text or `alt=""` for decoration (register: `docs/alt-text-added.md`).
- Motion: `prefers-reduced-motion` honoured; widget can also stop animations.
- Reflow: 0 horizontal-overflow issues on all 31 pages at 1920/1440/1366/768/390/375 (scripted).
- Accessibility widget (bottom-left): text size −/+, high contrast, underline links, stop motion,
  text spacing, reset; settings persist in localStorage (`sbmaa-a11y-v1`) and apply before first paint.
- Lighthouse accessibility score: 100 on all 16 measured runs (7 pages; home mobile ×3) (`docs/verification/evidence/lighthouse-summary.json`).

## 4. Not tested (UNTESTED)

| Item | Status |
| --- | --- |
| Screen-reader walkthrough (NVDA/JAWS/VoiceOver) | UNTESTED — recommended before launch |
| Windows High Contrast / forced-colors mode | UNTESTED |
| 200%/400% browser zoom manual pass (reflow test at 375px covers 320 CSS px reflow only approximately) | UNTESTED |
| Third-party content (Jotform forms, YouTube/Vimeo players, Google Maps, external directory/SOS sites) | UNTESTED — outside this codebase; vendor responsibility |
| Legacy PDFs (essays, agendas, schedules) | UNTESTED — PDF tagging not verified |
| Image of text: `/donate/` wire-transfer image | Known issue (WCAG 1.4.5) — text alternative offered by email; client to supply text |
| Cognitive/plain-language review | UNTESTED |
