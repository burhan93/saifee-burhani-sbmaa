// Verified organization facts. Source for every value: docs/client.md (captured from the
// live sbmedical.org site on 2026-12-03). Do not add unverified facts here.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sbmedical.org").replace(/\/$/, "");

// Indexing is opt-in: only the approved Production deployment sets SITE_INDEXABLE=true.
export const INDEXABLE = process.env.SITE_INDEXABLE === "true" &&
  // Belt and braces: a Vercel Preview/Development deployment is never indexable, even if the
  // variable was set for all environments by mistake. (VERCEL_ENV is unset outside Vercel.)
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

export const ORG = {
  name: "Saifee Burhani Medical Association America",
  shortName: "SBMAA",
  description:
    "SBMAA was founded to organize and harness the wealth of medical knowledge present in the American Dawoodi Bohra community.",
  foundingDate: "2015-03-14",
  nonprofitStatus: "Saifee Burhani Medical Association America is a registered 501(c)(3) not-for-profit organization. Your donations are tax-deductible to the extent allowable by law.",
  email: "info@sbmedical.org",
  mentorshipEmail: "mentorship@sbmedical.org",
  // Published on the legacy /donate/ page as the address for mailed checks.
  mailingAddress: {
    street: "5177 Douglas Fir Rd",
    city: "Calabasas",
    region: "CA",
    postalCode: "91302",
    country: "US",
  },
  logo: "/wp-content/themes/sbmaa/images/logo/sbmaa-site-icon.png",
  social: [
    { name: "Facebook", href: "https://facebook.com/sbmedical.org", icon: "facebook" },
    { name: "Instagram", href: "https://www.instagram.com/sbmaamerica", icon: "instagram" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/sbmedical/", icon: "linkedin" },
    { name: "YouTube", href: "https://www.youtube.com/channel/UCTJCN1otwaAmT3FpR07Q-6g", icon: "youtube" },
  ],
  external: {
    directory: "https://directory.sbmedical.org/",
    sos: "https://sos.sbmedical.org/",
    youtube: "https://www.youtube.com/channel/UCTJCN1otwaAmT3FpR07Q-6g",
  },
};

export const CREDIT = { label: "K Business Solutions Inc.", href: "https://www.kbizzsolutions.com/" };

// Primary navigation. Every legacy header destination is kept; items are grouped into
// dropdowns to fit the approved design's header (NEEDS CONFIRMATION — docs/APPROVALS.md).
export const NAV = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "About Us", href: "/about-us/" },
      { label: "Officers", href: "/officers/" },
      { label: "Testimonials", href: "/testimonials/" },
    ],
  },
  {
    label: "Programs",
    children: [
      { label: "Mentorship Program and Application Review", href: "/mentorship/" },
      { label: "Ashara Scholarships", href: "/ashara-scholarships/" },
      { label: "Webinar", href: "/webinar/" },
      { label: "Healthcare Professionals", href: "/healthcare-professionals/" },
      { label: "Second Opinion Service", href: ORG.external.sos, external: true },
    ],
  },
  {
    label: "Conferences",
    children: [
      { label: "SBMAA 2026 Conference", href: "/conference/" },
      { label: "Previous Conferences", href: "/conferences/" },
      { label: "Sponsor", href: "/sponsor/" },
    ],
  },
  { label: "News and Events", href: "/news-and-events/" },
  {
    label: "Members",
    children: [
      { label: "Register with SBMAA", href: ORG.external.directory, external: true },
      { label: "SBMAA Directory", href: ORG.external.directory, external: true },
      { label: "Important Links", href: "/important-links/" },
      { label: "Donate", href: "/donate/" },
    ],
  },
  { label: "Contact Us", href: "/contact-us/" },
];

// Footer columns mirror the legacy footer menus (SBMAA / What We Do / Members).
export const FOOTER_MENUS = [
  {
    title: "SBMAA",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about-us/" },
      { label: "Officers", href: "/officers/" },
    ],
  },
  {
    title: "What We Do",
    links: [
      { label: "Conferences", href: "/conferences/" },
      { label: "News and Events", href: "/news-and-events/" },
      { label: "Mentorship", href: "/mentorship/" },
    ],
  },
  {
    title: "Members",
    links: [
      { label: "Healthcare Professionals", href: "/healthcare-professionals/" },
      { label: "Register with SBMAA", href: ORG.external.directory, external: true },
      { label: "Sponsorship Program", href: "/sponsor/" },
    ],
  },
];

export const POLICY_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Accessibility", href: "/accessibility-policy/" },
  { label: "Terms of Use", href: "/terms-of-use/" },
  { label: "Sitemap", href: "/sitemap/" },
];
