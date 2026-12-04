# Alt-text register

Review list for the SEO/content owner (standard §11). Status of every entry: **PROPOSED — NEEDS CONFIRMATION**.
Rules applied: describe the photograph first; no keyword stuffing; decorative images (backgrounds behind text that repeats the heading, images duplicated by an adjacent visible name) get `alt=""`; people are named only where the legacy site names them.

## 1. Alt text written for this build (component code)

| File | Image | Alt text |
| --- | --- | --- |
| `app/about-us/page.jsx` | `/wp-content/uploads/report-araz_54.webp` | SBMAA members gathered around a printed report during the Ijtemaa in Chicago |
| `app/about-us/page.jsx` | `/wp-content/uploads/sbmaa-gallery-01.webp` | SBMAA members at a panel table during the founding Ijtemaa in 2015 |
| `app/about-us/page.jsx` | `/wp-content/uploads/sbmaa-gallery-02.webp` | SBMAA members reviewing documents together at the founding Ijtemaa |
| `app/about-us/page.jsx` | `/wp-content/uploads/sbmaa-2024-cover.webp` | SBMAA members on stage at the MEDS 2024 conference in Los Angeles |
| `app/contact-us/page.jsx` | `/wp-content/uploads/why-join-sbmaa-cover.webp` | SBMAA members in conversation at a community gathering |
| `app/contact-us/page.jsx` | `/wp-content/uploads/kbizz-logo.webp` | K Business Solutions Inc |
| `app/contact-us/page.jsx` | `/wp-content/uploads/exordium-logo.webp` | Exordium Networks Inc |
| `app/donate/page.jsx` | `/wp-content/uploads/wiretransfer-details-1.webp` | SBMAA wire transfer and Zelle payment details. For a text version, email info@sbmedical.org. |
| `app/officers/page.jsx` | `{o.photo}` | Portrait of ${o.name} |
| `app/officers/page.jsx` | `{o.photo}` | *(empty — decorative)* |
| `app/page.jsx` | `/wp-content/uploads/sbmaa-2024-conference-1484.jpg` (hero, changed 2026-12-04) | *(empty — decorative)* |
| `app/page.jsx` | `/wp-content/uploads/report-araz_52.webp` | SBMAA members leaning in to review printed materials together at the Ijtemaa in Chicago |
| `app/page.jsx` | `/wp-content/uploads/report-araz_53.webp` | Attendees seated in a meeting room listening to a speaker at the Ijtemaa in Chicago |
| `app/page.jsx` | `{c.img}` | ${c.title}, ${c.place} |
| `app/page.jsx` | `/wp-content/uploads/sbmaa-2024-conference-1179.jpg` | Attendees posing together at the SBMAA 2024 conference in Los Angeles |
| `app/page.jsx` | `/wp-content/uploads/sbmaa-2024-conference-1298.jpg` | *(empty — decorative)* |
| `app/page.jsx` | `/wp-content/uploads/gallery-grid.webp` | Collage of photographs from SBMAA medical collaborations and initiatives |
| `app/page.jsx` | `{img}` | *(empty — decorative)* |
| `components/ConferenceCards.jsx` | `{c.img}` | *(empty — decorative; the card's visible title names the event)* |
| `components/Header.jsx`, `components/Footer.jsx` | `/wp-content/themes/sbmaa/images/logo/sbmaa-header-logo.png` | ${ORG.name} home |
| `components/PageHero.jsx` | `{image}` | *(empty — decorative)* |

Dynamic patterns: conference cards use `"{title}, {place}"` (e.g. "SBMAA Annual Medical Conference 2024, Los Angeles, CA"); officer grid portraits use `"Portrait of {name}"` with the verified name and credentials; the repeated portrait beside each full profile is `alt=""` because the name heading is adjacent. Logos: "Saifee Burhani Medical Association America home" (header/footer link, white logo version).

## 2. Alt text migrated from the legacy site (content JSON)

These come verbatim from the legacy `alt` attributes. Gallery images add " — photo N" so each link has a distinct accessible name.

| Page JSON | Legacy alt text | Images |
| --- | --- | --- |
| `about-us.json` | Engage | 3 |
| `conference-2025.json` | MEDS 2025 header banner | 1 |
| `conference-2025.json` | Conference Details | 1 |
| `conference-2025.json` | Dining & Networking | 1 |
| `conference-2025.json` | Darees & Jaman | 1 |
| `conference-2025.json` | Academic Abstract & Poster Session | 1 |
| `conference-2025.json` | Clinical Ultrasound Workshops | 1 |
| `conference-2025.json` | Shark Tank | 1 |
| `conference-2025.json` | Warner Center Hilton | 1 |
| `conference-2025.json` | Ezzi Masjid | 1 |
| `conference-2025.json` | Sponsor Gallery | 8 |
| `conference.json` | SAVE THE DATE — SBMAA 2026 \| NEW JERSEY | 1 |
| `conference.json` | Conference Details | 1 |
| `conference.json` | Academic Abstract & Poster Session | 1 |
| `conference.json` | Shark Tank | 1 |
| `conference.json` | Hyatt Regency New Brunswick | 1 |
| `conference.json` | Masjid ul Zainee | 1 |
| `conferences.json` | SBMAA Annual Medical Conference 2024 | 1 |
| `conferences.json` | SBMAA Annual Medical Conference 2023 | 1 |
| `conferences.json` | SBMAA Annual Medical Conference 2022 | 1 |
| `contact-us.json` | Why Join SBMAA | 1 |
| `contact-us.json` | K Business Solutions Inc | 3 |
| `contact-us.json` | Exordium Networks Inc | 3 |
| `donate.json` | Wire Transfer Details | 1 |
| `home.json` | SBMAA 2026 \| New Jersey | 1 |
| `home.json` | Why Join SBMAA | 1 |
| `home.json` | Gallery | 1 |
| `mentorship.json` | SMBAA Mentorship | 1 |
| `miles.json` | Device List | 1 |
| `miles.json` | Sync | 1 |
| `miles.json` | Watch | 1 |
| `news-and-events.json` | Report Araz | 6 |
| `news-and-events.json` | Mombasa – 1444H | 1 |
| `news-and-events.json` | Surat – 1445H | 1 |
| `news-and-events.json` | Nairobi Jamea Fitness Bootcamp - Mombasa 1444 | 2 |
| `news-and-events.json` | Saifee Hospital Alliance | 2 |
| `news-and-events.json` | Gallery | 3 |
| `officers.json` | Dr. Najmuddin K. Karimjee, M.D. | 1 |
| `officers.json` | Dr. Shabbir Abdulqader Shakir M.D. | 1 |
| `officers.json` | Dr. Aamer Jamali M.D. | 1 |
| `officers.json` | Dr. Mufadal Moosabhoy M.D. | 1 |
| `officers.json` | Aziz Poonawalla, Ph.D. | 1 |
| `officers.json` | Dr. Alefiya Al-Qamari M.D. | 1 |
| `officers.json` | Dr. Mohammed H. Manasawala M.D. | 1 |
| `officers.json` | Dr. Mustafa Alibhai M.D. | 1 |
| `sbmaa-annual-medical-conference-2022.json` | SBMAA Annual Medical Conference 2022 | 66 |
| `sbmaa-annual-medical-conference-2023.json` | SBMAA Annual Medical Conference 2023 | 48 |
| `sbmaa-annual-medical-conference-2024.json` | SBMAA - Darees | 27 |
| `sbmaa-annual-medical-conference-2024.json` | SBMAA - Conference | 64 |
| `shukran.json` | Annual Medical Conference | 1 |

Total migrated content images: 273; images with empty legacy alt: 0.

## Recommendations (not applied — need client input)

- Large galleries reuse one generic legacy alt (e.g. "SBMAA Annual Medical Conference 2023 — photo 1…48"). Per-photo descriptions need someone who knows the events and people; we did not guess identities.
- `/donate/` wire-transfer details are an image of text (WCAG 1.4.5). The alt points readers to info@sbmedical.org for a text version; better: the client supplies the details as text.
- Sponsor-gallery logos on `/conference-2025/` share the alt "Sponsor Gallery"; sponsor names are needed.
