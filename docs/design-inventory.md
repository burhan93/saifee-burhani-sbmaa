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
| Primary blue | `#125fcd` | `--c-primary` |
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

1. **White logo plate in the header.** The SBMAA logo is dark red on transparent; on the reference's
   transparent header over a photo it was illegible, so it sits on a white plate. NEEDS CONFIRMATION.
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
