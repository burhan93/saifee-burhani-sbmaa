# Design QA — reference vs build

Reference: https://gutenverse.jegstudio.com/travisa/ (live HTML demo; no Figma frames supplied —
see `docs/design-inventory.md`). Build: local `next build` + `next start`, 2026-12-03, Chromium.

## Method

1. Full-page screenshots of the reference home page at 1440 and 390px, and of the build at
   1920 / 1440 / 1366 / 768 / 390 / 375px (home and contact pages), after scrolling to trigger lazy images.
2. Side-by-side visual comparison of the home page at 1440 and 390px. (The reference screenshots show the
   vendor's demo stock photography, so they are **not committed**; build screenshots are in `design-qa/`.)
3. Scripted responsive check of **all 31 pages × 6 widths = 186 page-widths**: horizontal overflow and
   console/page errors.

## Results

| Check | Result |
| --- | --- |
| Home section order matches reference (top bar → header with CTA block → hero → 3 numbered overlapping cards → about collage + icon list → CTA panel over dark band → dark 3×2 card grid → 4-card grid with outline button → testimonial with counters → full-width image banner → news grid → footer) | PASSED (1440, 390) |
| Typography: Roboto split headings (300/800), uppercase blue eyebrows, Open Sans body | PASSED (visual) |
| Colours: primary #125fcd, navy #29313c, footer #1d222a | PASSED (tokens copied from the reference CSS) |
| Buttons: 1px outline, letter-spaced uppercase label with arrow | PASSED (visual) |
| Mobile stacking order at 390px matches reference | PASSED (visual) |
| No horizontal overflow, 186 page-widths | PASSED (after fixing `/miles/` raw-URL buttons at 390/375) |
| No JavaScript errors in console, 186 page-widths | PASSED |
| Pixel-level diff against the reference | UNTESTED — content, images and text lengths differ by design (SBMAA content replaces demo content), so a pixel diff is not meaningful |
| Hover / focus / open-menu states vs reference | PARTIAL — hover colours follow the reference CSS; no reference frames exist for focus/error states |
| Inner page templates | UNTESTED against a reference — the reference has no equivalents for SBMAA's inner pages; built from the same tokens (NEEDS CONFIRMATION) |
| Comparison on the Vercel review URL | UNTESTED — Vercel project not connected |

## Screenshots in this folder

`build-home-{1920,1440,1366,768,390,375}.jpg`, `build-contact-us-{…}.jpg` (downscaled to ≤720px wide).
Note: the cookie bar is position-fixed, so in full-page captures it appears part-way down the page.

## Visual differences requiring design-owner approval

See `docs/design-inventory.md` §Deviations and §Client-requested changes: white logo, red accent, sticky header, home animations; grouped navigation; 1279px mobile
breakpoint; cookie bar + accessibility widget + footer legal block; click-to-load embeds; SBMAA photos
replacing demo imagery; inner templates without reference frames. Approval status: **PENDING**.

## Re-check after client changes (2026-12-04)

| Check | Result |
| --- | --- |
| Overflow + console errors, 31 pages × 6 widths (after fixing side-reveal overflow with `main { overflow-x: clip }`) | PASSED, 0 issues |
| W3C Nu, all routes | PASSED, 0 errors / 0 warnings |
| axe-core WCAG 2.2 AA, 62 scans | PASSED, 0 violations |
| Keyboard script | PASSED 15/15 |
| Reduced motion: no reveal hiding; JS disabled: nothing hidden | PASSED |
| Lighthouse home (indexable build): mobile 89 / 99 / 99 (first run cold), desktop 100; LCP 1.8 s mobile (warm), CLS ≤ 0.012 | PASSED |
| Screenshots in this folder regenerated (scrolled first so revealed sections appear) | Done |

## Re-check after submenu + lightbox changes (2026-12-04)

| Check | Result |
| --- | --- |
| Lightbox script: opens without navigating, correct counter, image loads, arrows + buttons, focus stays in dialog, Esc returns focus, backdrop closes, no console errors; axe on open dialog | PASSED, 0 violations |
| Image links still opening a new tab on the 6 lightbox pages | PASSED, 0 remaining |
| Overflow + console errors, 31 pages × 6 widths | PASSED, 0 issues |
| W3C Nu, all routes | PASSED, 0 errors |
| axe-core WCAG 2.2 AA, 62 scans | PASSED, 0 violations |
| Keyboard script | PASSED 15/15 |
| Screen reader test of the lightbox | UNTESTED |

## Re-check after the constellation hero overlay (2026-12-04)

| Check | Result |
| --- | --- |
| Overlay renders over the photo, no console errors, no horizontal scroll at 1440 / 390 | PASSED |
| Reduced motion: still frame (no animation loop) | PASSED |
| White hero text, worst single pixel behind the text block (3 random layouts) | PASSED: 6.2–6.7:1 desktop, 5.4–6.0:1 mobile, 6.4–6.8:1 still frame (≥ 4.5:1). First mask let nodes reach 1.65:1 at the right end of the headline; mask strengthened |
| Lighthouse home, mobile (3 runs) | Perf 93 / 100 / 99, A11y 100, BP 100; LCP 1.8 s (hero photo, as before); TBT 60–310 ms; CLS 0.012 |
| Lighthouse home, desktop | 100 / 100 / 100; LCP 0.5 s; TBT 0 ms |
| W3C Nu all routes / axe 62 scans / 186 page-widths / keyboard 15 | PASSED / 0 violations / 0 issues / 15 PASSED |
| Real-device behaviour | UNTESTED (headless Chromium only) |

## Re-check after the back-to-top button (2026-12-04)

| Check | Result |
| --- | --- |
| Button script (desktop + mobile): hidden at top, shown after scroll, ring 50.0% at half scroll and full at the bottom, Enter/tap scrolls to top, focus to top of page, next Tab in header, hides again, instant jump with reduced motion, no JS errors | PASSED 21/21 |
| Accessibility + back-to-top buttons clear of the cookie bar and of each other at 320 / 375 / 390 / 768 / 1024 / 1366 / 1440 / 1920 | PASSED 8/8 (accessibility button was covered at 320–1366 before the fix) |
| axe on a scrolled page with the button visible, idle and focused, desktop + mobile | PASSED, 0 violations |
| W3C Nu all routes / axe 62 scans / 186 page-widths / keyboard 15 | PASSED / 0 violations / 0 issues / 15 PASSED |
| Screen reader announcement of the button | UNTESTED |
