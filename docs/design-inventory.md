# Design inventory

## Source

| Item | Value |
| --- | --- |
| Approved design source (project input) | https://gutenverse.jegstudio.com/travisa/ — "Travisa" WordPress/Gutenverse theme demo by Jegstudio (live HTML prototype) |
| Source type | Live HTML demo. **No Figma/XD file, frame list, component library or mobile frames were supplied.** |
| Version / approval date | **NEEDS CONFIRMATION** — the brief names the URL but no version, snapshot or approval date. Reference viewed on 2026-12-03. |
| Licence | The demo's layout/visual language is reproduced in original code. **No demo code, demo photographs, demo copy or demo icons are used.** Whether the Travisa design is licensed for this client's use — NEEDS CONFIRMATION (design owner). |
| Fonts | Roboto (headings, 300/400/500/600/800) and Open Sans (body) — both Google Fonts (SIL OFL), self-hosted through `next/font`. |
| Design owner | Amir/Rimi or designated owner (per standard) — approval PENDING |

## Design tokens extracted from the reference

| Token | Value | Implemented in |
| --- | --- | --- |
| Primary accent | `#a32227` SBMAA red (client change 2026-12-04; reference blue was `#125fcd`) | `--c-primary`, hover `#82191d` |
| Navy (dark sections, top bar) | `#29313c` | `--c-navy` |
| Footer | `#1d222a` | `--c-footer` |
| Body text | `#2f2f2f` | `--c-text` |
| Container | 1270px | `.container` |
| Split heading | 46px Roboto 300 + 800 (bold second line/word) | `.split-heading` |
| Eyebrow | 15px uppercase, letter-spaced, primary blue | `.eyebrow` |
| Buttons | 1px outline, padding 16/25/16/30, 2.1px letter-spacing, arrow glyph | `.btn` |
| Header | Thin dark top bar (email + socials), transparent nav over hero, blue "Have Any Questions?" block at right | `Header.jsx` |
| Desktop/mobile breakpoint | Menu collapses below 1280px (the 7-item SBMAA menu does not fit at 1270px container otherwise) | `globals.css` |

## Section → component → route mapping

| Reference section (home) | SBMAA implementation | Content source |
| --- | --- | --- |
| Top bar + header + nav + CTA block | `Header`, `NavMenu` | legacy header (email, 501(c)(3) line, socials) |
| Full-bleed hero with eyebrow, split heading, outline button | Home hero | legacy home headline and description |
| 3 numbered overlapping feature cards | Directory / Mentorship / Annual Conferences | legacy home blurbs |
| About collage (2 stacked + 1 tall image) + icon list | "Mission of SBMAA" + Engage/Mentor/Collab | legacy home/about copy, SBMAA photos |
| CTA panel with image | "Why Join SBMAA" membership panel | legacy home |
| Dark services grid | 6 SBMAA programs | legacy nav/program pages |
| Card grid (destinations) | Conference cards 2022–2025 | legacy conference posts |
| Testimonial + counters | Founding quote + counters (1000+, 30+) | legacy home (figures as published) |
| Banner | In-memoriam banner (Dr. Hajar Poonawalla) | legacy home |
| News/blog grid | YouTube "Recent Updates" (click-to-load) | legacy home |
| Pre-footer CTA | "Support the work of SBMAA" → Donate | legacy donate copy |
| Footer (4 columns + bottom bar) | Brand + 3 menus + contact, then the mandatory 4-part legal block | standard §17 |
| Inner page hero with breadcrumbs | `PageHero` for every inner route | — |

Inner templates (no reference frames exist for these, so they are the **minimum safe implementation**
built from the same tokens — NEEDS CONFIRMATION by the design owner): legacy-content page (`LegacyPage`),
officers grid + profiles, testimonials quote grid, sponsor tiers (price cards), contact page
(info cards + form), important-links cards, donate, conference archive, HTML sitemap, policy pages, 404.

## Deviations from the reference (documented, need design approval)

1. **Logo.** ~~White plate~~ — replaced 2026-12-04 at the client's request by a white version of the logo
   (`sbmaa-header-logo-white.png`, generated from the original's alpha channel) in the header and footer.
   The original colour logo is kept for schema/social use.
2. **Navigation grouping.** The legacy site has more top-level items than the reference header holds;
   items are grouped into About / Programs / Conferences / Members dropdowns. Every legacy destination
   is kept. NEEDS CONFIRMATION (design + SEO).
3. **Mobile menu breakpoint 1279px** (reference collapses later) — required so the menu does not wrap.
4. **Cookie bar, accessibility widget, skip link, focus rings, footer legal block** — added per standard
   §2.6, styled with the design tokens.
5. **Embeds are click-to-load facades** (privacy + performance) instead of auto-loaded iframes.
6. **Reference demo imagery replaced** with SBMAA's own photographs; crops follow the reference aspect ratios.

## Missing material

- Figma/XD frames, mobile variants, hover/focus/error states, approval record → NEEDS CONFIRMATION.
- High-resolution / vector logo (only the legacy 406×110 PNG exists) → requested in `docs/BLOCKERS.md`.
- `ashara-clinics-cover.webp` (used only by the legacy `/home-v3/` demo page) could not be downloaded → not needed by the new build; logged in BLOCKERS.

## Client-requested changes (2026-12-04)

| # | Request | Implementation |
| --- | --- | --- |
| 1 | White logo, no white background, header + footer | `sbmaa-header-logo-white.png`; `.brand` plate removed |
| 2 | Sticky header | Header is `position: fixed`; after 40px of scroll the top bar collapses and the bar turns solid navy with a shadow (`StickyHeader.jsx`); `scroll-padding-top` keeps anchors clear of it |
| 3 | Crisper home photos | Home images served at quality 90 (was 75); hero photo shown at full strength under a navy gradient instead of 28% opacity; the two 450×280 founding-Ijtemaa collage photos replaced by 1600×1200 SBMAA photos of the Chicago Ijtemaa. **Limit:** most legacy originals are only 1200px wide (hero 1200×800, membership panel 680×400, video thumbnails 480×270) — no larger files exist on the legacy site, so full-width/retina sharpness needs original camera files from SBMAA |
| 4 | Blue → red `#a32227` | `--c-primary` and every blue tint replaced with red tints chosen for WCAG AA contrast on white and navy |
| 5 | Home-page animations | Hero entrance + background zoom; scroll reveals (fade/slide/zoom, staggered) on every home section; counter count-up; hover lift/zoom on cards and images; arrow nudge on links. Off for `prefers-reduced-motion` and the widget's "stop motion"; 3s fail-safe so content can never stay hidden |
| 6 | Hero background | `/wp-content/uploads/sbmaa-2024-conference-1484.jpg` |

### Second round (2026-12-04)

| # | Request | Implementation |
| --- | --- | --- |
| 7 | Modern, elegant submenus | Desktop: white rounded panel with a red top edge, caret and layered shadow; fades and slides in; items get a soft red background plus a growing accent line on hover/focus/current page. Mobile: indented items on a lighter navy panel with the same accent line |
| 8 | Conference and News & Events images open in a lightbox, not a new tab | `Lightbox.jsx` (native `<dialog>`): photos on `/conference/`, `/conference-2025/`, `/news-and-events/` and the 2022/2023/2024 conference posts open full-size in an overlay with caption, "n / total" counter, previous/next buttons, arrow keys, swipe, Esc/backdrop to close, and focus returned to the photo. Links keep the image URL, so they still work without JavaScript. `/conferences/` cards are navigation to conference pages, so they are unchanged |
| 9 | Upgrade the home hero (AnimatedWebs) | First try ("Bell Field" WebGL pattern replacing the photo) was not taken forward. Chosen direction: the client-selected 2024 conference photo stays, with `ConstellationField.jsx` laid over it, adapted from the free AnimatedWebs "Constellation Field" template (licence: free for personal and commercial sites; the prompt may not be resold). Pale nodes and links with some SBMAA-red ones drift and link when within 160px (85 nodes, 40 on phones), pulse gently and gather slightly toward the pointer. A CSS mask keeps the field faint behind the headline. Copy, button and other sections unchanged. Decorative (`aria-hidden`), Canvas 2D (no WebGL), starts after load + idle, pauses off-screen and in hidden tabs, still frame for reduced motion / "stop motion", hidden in the widget's high-contrast mode. Hero heading is now one text block (`<br>` instead of `display: block`), visually identical |
| 10 | Back-to-top button with scroll-progress border | `BackToTop.jsx` on every page: round white button, bottom-right, appears after 400px of scroll; a red ring around its edge fills with page scroll progress; red fill on hover/focus. Smooth scroll (instant for reduced motion / "stop motion"); focus moves to the top of the page so the next Tab continues in the header; hidden (not focusable) at the top; hidden in print. Fixed alongside: the cookie bar now publishes its real height (`--cookie-bar-h`), so the accessibility button and the back-to-top button sit above it at every width. **Before this, the cookie bar covered the accessibility button at widths below ~1440px** |
| 11 | Footer credit in bold on a white background, centred (2026-12-07) | "SEO & AI Powered by K Business Solutions Inc." is a bold white pill, centred in the footer legal block (text centred too when it wraps on phones): navy text, red underlined link (contrast 16:1 and 7:1). In the widget's high-contrast mode it switches to black with white/yellow text |
| 12 | Social icons 1.5x larger in header and footer (2026-12-07) | Icons 15px → 22.5px, round hit areas 32px → 48px (also meets the 44px touch-target guideline). Header top bar stays 50px; the top bar is hidden below 1280px as before, so phones show the footer icons only |
| 13 | Footer disclaimer and policy links centred (2026-12-07) | Disclaimer, copyright line (centred too, to keep the legal block consistent) and the policy link row are centred. Below 1024px the legal block gets 96px of bottom space so the floating accessibility and back-to-top buttons never cover the policy links at the end of the page (checked at 8 widths, 320–1920px) |
| 14 | No trailing separator after "Terms of Use" on mobile (2026-12-07) | `LineEndMarker.jsx` marks the last policy link on each wrapped line (re-checked on resize) and its "|" is hidden. Checked at 320–1440px: no separator at a line end, none missing between links. Without JavaScript the old trailing separator remains (cosmetic only) |
| 15 | Larger footer logo (2026-12-07) | Footer logo 1.5x the header logo: 354px wide on desktop (was 236px), 270px below 1280px (was 180px), never wider than the screen. Header logo unchanged. **Limit:** the only logo file is 406×110px, so on high-density (retina) screens it is upscaled and slightly soft; a vector (SVG) or 1200px+ logo from SBMAA would make it crisp (see BLOCKERS) |
| 16 | Larger header logo (2026-12-07) | Sized to the room the menu leaves: 270px (1.5x) on phones from 375px and tablets up to 1279px; 215px below 375px so it clears the menu button; desktop 236px at 1280–1439px (the 7-item menu and the "Contact SBMAA" box leave no room), 272px from 1440px, 320px from 1600px, 354px (1.5x) from 1800px. The scrolled (sticky) header keeps a slightly smaller logo. Checked at 20 widths: menu on one line, logo clear of the menu and the menu button, page titles clear of the header. Same 406px source limit as the footer logo |
