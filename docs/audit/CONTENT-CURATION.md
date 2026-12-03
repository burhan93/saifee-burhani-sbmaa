# Content curation log

Principle: **legacy copy is migrated verbatim.** Only mechanical, structural fixes for WordPress/Divi
page-builder artifacts were made, plus the few labelled exceptions below. No marketing copy was
rewritten, no facts added. The pipeline is reproducible:

```bash
bash scripts/audit/build-content.sh
```

(Verified 2026-12-03: re-running it reproduces `src/content/pages/*.json` byte-for-byte.)

## Automatic conversion (`scripts/audit/md-to-blocks.py`)

| # | Artifact on legacy site | Treatment |
| --- | --- | --- |
| 1 | Divi icon-font glyphs (Unicode Private Use Area characters rendered as icons) | Removed (they rendered as meaningless characters without the icon font and triggered W3C warnings) |
| 2 | Absolute `https://sbmedical.org/...` links | Made root-relative so they work on review and production |
| 3 | Empty/`#` links | Unwrapped to plain text |
| 4 | Unbalanced/empty `**bold**` runs from builder markup | Normalised; unbalanced markers dropped |
| 5 | Image links (`[![alt](thumb)](full)`) | Converted to gallery items (thumbnail + full-size link) with the legacy alt text |
| 6 | Schedule times on their own line | Kept as separate paragraphs (`<time>`-style blocks) |
| 7 | Bold lead-ins separated by `<br>` | Start a new paragraph instead of running together |
| 8 | Sidebar widgets ("Search", "Recent Posts") and the repeated home "Our YouTube Channel" block captured with page bodies | Stripped from page bodies (the YouTube block is rebuilt once on the home page) |
| 9 | Heading levels skipping (e.g. H1 → H4) | Normalised at render time so each page has one H1 and sequential H2+ levels (`ContentBlocks.jsx`) |

## Manual structural patches (`scripts/audit/patch-blocks.py`)

| # | Page | Change | Reason |
| --- | --- | --- | --- |
| 1 | `/ashara-scholarships/` | Removed empty Divi divider paragraphs; the three sample essay names became links to their PDFs (`essay-01..03.pdf`) | On the legacy page the PDF links lived only in Divi JavaScript (`et_link_options_data`), so they were not crawlable or keyboard-accessible |
| 2 | `/sbmaa-annual-medical-conference-2024/` | One merged gallery split into "Darees" and "Conference" galleries under the legacy tab labels and dates | Legacy used JS tabs; content and labels unchanged |
| 3 | 3 conference posts | Leading date paragraph turned into structured publish date (`<time>`, BlogPosting schema) | Same date, now machine-readable |
| 4 | `/sponsor/` | Removed "Fill out the form below…" lead-in from the old Contact Form 7 block | The form is rebuilt as a component with its own instructions |
| 5 | `/sponsor/` | Re-joined bullet "Display table at Hyatt Regency Hotel on Saturday" that a `<br>` had split in two | Builder artifact |
| 6 | `/miles/` | The three step buttons showed raw URLs as their text; labelled "Register", "Join WhatsApp", "Join StepUp" from their own step headings. URLs unchanged | Raw URLs overflowed phone screens (375/390px) and gave a poor link purpose (WCAG 2.4.4). **NEEDS CONFIRMATION** |

## Page-level decisions (code, not pipeline)

| Page | Decision | Status |
| --- | --- | --- |
| `/` | Legacy home copy placed into the approved design's section order (hero, 3 feature cards, mission, membership panel, programs, conferences, quote + counters, in-memoriam banner, YouTube updates, donate CTA) | NEEDS CONFIRMATION |
| `/` | YouTube titles verified against each video ID (Sleep, Depression, Initiatives, Fitness) | Verified |
| `/officers/` | Parsed into a team grid + full profiles; names/credentials/bios verbatim | NEEDS CONFIRMATION (currency) |
| `/contact-us/` | Info cards + rebuilt form; sponsor logos (K Bizz, Exordium) kept as on legacy | NEEDS CONFIRMATION |
| `/donate/` | Wire-transfer details remain an image as published on legacy; alt describes it and offers a text version by email | **Recommend** client supplies the details as text for accessibility — NEEDS CONFIRMATION |
| Embeds | YouTube (→ youtube-nocookie), Vimeo, Google Maps, Jotform load only after a click | Privacy/performance |
| `/home-v2/`, `/home-v3/`, `/author/sfbmasa/` | Not migrated (theme demo pages / duplicate archive); 301 redirects | PROPOSED |

## Known stale content (kept verbatim, flagged)

- The October 9–11, 2026 New Jersey conference pages (`/conference/`, `/live/`, `/shukran/`,
  registration, abstract, Niyaz) describe an event that has passed.
- `/conferences/` meta description advertises the Nov 2024 Los Angeles conference.
- `/testimonials/` describes the 2026 conference.

No changes were made to these without client approval (see `docs/APPROVALS.md`).
