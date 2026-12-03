# Privacy-law applicability notes (for client/legal review)

> **This is not legal advice and makes no compliance claim.** These notes are a developer's structured
> input for the client's legal reviewer, as required by the build standard (§16). Every conclusion is
> **NEEDS LEGAL CONFIRMATION**. The official sources listed were **not** re-read during this build session,
> so applicability, thresholds and effective dates must be checked against current official texts.
> Prepared 2026-12-03.

## 1. Facts about actual operations (from `docs/client.md`)

| Fact | Value | Source |
| --- | --- | --- |
| Entity type | Non-profit professional association; states it is a registered 501(c)(3) | legacy site |
| Location signal | Check mailing address in Calabasas, California; no published office | `/donate/` |
| Audience | Medical/healthcare professionals and students in the US and Canada; community members | legacy site |
| Patient care on this website | None. "Second Opinion Service" is a separate site (`sos.sbmedical.org`), not in this build | legacy nav |
| Payments on this website | None (checks, wire, Zelle offline; conference fees via Jotform) | legacy site |
| Advertising / data sales | None in this build; no ad pixels | code |

## 2. Data the new website processes

| Data | Where | Recipient | Notes |
| --- | --- | --- | --- |
| Name, email, optional phone, subject, message (contact form); organisation and sponsorship choices (sponsor form) | `POST /api/contact/` | `CONTACT_WEBHOOK_URL` — **destination NEEDS CONFIRMATION** | Not logged, not sent to analytics. Sandbox on review builds. |
| Consent and accessibility preferences | browser localStorage | stays on device | No cookie set before consent |
| Analytics (if a GA4 ID is supplied) | Google Analytics 4 | Google | Only after Analytics consent; IP anonymisation; Consent Mode v2 |
| Server logs (IP, user agent) | Vercel hosting | Vercel | Standard hosting logs — retention per Vercel; NEEDS CONFIRMATION |
| Registration, abstracts, Niyaz, MILES, payments | Jotform (embedded after click / linked) | Jotform | Third-party controller/processor terms — client to confirm |
| Video / maps | YouTube (no-cookie domain), Vimeo, Google Maps — only after click | providers | |
| WhatsApp / StepUp app links (MILES) | external | providers | links only |

## 3. Applicability assessment (preliminary)

| Framework | Preliminary view | Why | Action |
| --- | --- | --- | --- |
| **CalOPPA** (Cal. Bus. & Prof. Code §22575 et seq.) | Apply as K Bizz baseline regardless | Applies to operators of commercial websites that collect PII from California residents; whether a non-profit association's site is "commercial" is a legal question. Standard §16 requires CalOPPA-style disclosures anyway. | Privacy Policy draft includes: categories collected, third parties, how to review/correct, change notice, effective date, Do-Not-Track disclosure. Legal to confirm. |
| **CCPA/CPRA** (California) | Likely **not** applicable | Applies to for-profit "businesses" meeting thresholds; non-profits are generally outside the definition unless controlled by a covered business. | Policy does not claim CCPA rights; it offers access/correction/deletion by email. Legal to confirm. |
| Other state comprehensive privacy laws (e.g. Colorado, Oregon, New Jersey, Delaware, Minnesota, Maryland — some do **not** exempt non-profits; Texas and others do) | Likely **not** triggered | These laws apply only above volume thresholds (personal data of tens of thousands to 100,000+ residents of that state per year, varying by state). An association of this size is unlikely to reach them, but this was not measured. | Legal to confirm using the client's actual data volumes. |
| **Consumer-health-data laws** (Washington My Health My Data Act; Nevada SB 370) | Low risk; review | Can apply regardless of non-profit status. The website does not ask for health information, and the policy asks visitors not to send it. | Keep forms free of health fields. Legal to confirm. |
| **HIPAA** | Not applicable to this website (preliminary) | SBMAA's website is not operated by a covered entity providing or billing for care; no PHI is collected. HIPAA Notice of Privacy Practices therefore **not** generated (category is PROFESSIONAL, not medical/dental practice). | If the client says otherwise (e.g. the Second Opinion Service involves covered activity), add `/hipaa-notice-of-privacy-practices/` etc. per standard §16. |
| **COPPA** (US) | Not directed to children under 13 | Audience is professionals/students; MILES invites family participation through third-party apps. | Policy states the site is not directed to children under 13. |
| **PIPEDA** (Canada) | Possibly limited | Applies to personal information in commercial activities; non-profit membership activities are often outside it. Some Canadian members. | Legal to confirm; provincial laws (e.g. Quebec Law 25) if Quebec residents' data is collected. |
| **GDPR/UK GDPR** | Not targeted | No offering to EU/UK residents identified. | None unless facts change. |
| **ADA / accessibility** | No compliance claim made | WCAG 2.2 AA targeted; Accessibility Statement draft gives a contact route for barriers. | Legal to review the statement. |
| **CAN-SPAM / TCPA** | Not applicable to this build | No email marketing or SMS collected by the site. | Revisit if newsletter/SMS added. |

## 4. GPC and DNT

- **GPC** is honoured as an opt-out of advertising (advertising consent forced off, checkbox disabled).
  There is no advertising in the current build, so this is preparatory; it is required where a state law
  applies and is good practice otherwise.
- **DNT** is disclosed (CalOPPA) but not used as a signal.

## 5. Policies in this build (all DRAFT — not for production until approved)

| Path | Status | Needs |
| --- | --- | --- |
| `/privacy-policy/` | DRAFT (legacy URL returned 404 — new page) | Form-delivery provider, retention period, analytics yes/no, effective date, legal review |
| `/accessibility-policy/` | DRAFT | Owner/contact for barriers, legal review |
| `/terms-of-use/` | DRAFT | Governing law (California proposed — NEEDS CONFIRMATION), liability language, legal review |
| `/sitemap/` | Built | — |
| HIPAA NPP, Notice of Non-Discrimination, Medical Disclaimer | Not created | Only if legal decides the site is in scope (see §3) |

Footer PART 1 disclaimer is an information-only professional/association disclaimer (not a medical
disclaimer page); wording NEEDS CONFIRMATION.

## 6. Official sources to verify (not fetched in this session)

- California CalOPPA — California Legislative Information, Bus. & Prof. Code §§22575–22579 (leginfo.legislature.ca.gov); California AG guidance (oag.ca.gov).
- CCPA/CPRA — California Privacy Protection Agency (cppa.ca.gov), California AG (oag.ca.gov/privacy/ccpa).
- State privacy laws — each state legislature/AG site (thresholds and non-profit treatment).
- Washington My Health My Data Act — Washington AG (atg.wa.gov).
- HIPAA — U.S. HHS Office for Civil Rights (hhs.gov/hipaa), "covered entity" guidance.
- COPPA — U.S. FTC (ftc.gov).
- PIPEDA — Office of the Privacy Commissioner of Canada (priv.gc.ca).
- Global Privacy Control — globalprivacycontrol.org; state recognition per each AG.
