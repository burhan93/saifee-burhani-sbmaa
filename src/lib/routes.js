// Route registry — the implemented form of docs/seo/URL-PLAN.csv.
// Every legacy indexed URL is preserved at the identical path (trailing slash, WordPress style).
// Titles are the legacy titles (title template appends the organization name).
// Descriptions: the legacy site published none except "/" and "/conferences/"; the rest are
// PROPOSED drafts written from each page's existing copy and await SEO approval.
//
// group: used by the HTML sitemap. index:false => noindex + excluded from sitemap.xml.

export const ROUTES = [
  {
    path: "/",
    title: "Saifee Burhani Medical Association America",
    absoluteTitle: true,
    description: "SBMAA was founded to organize and harness the wealth of medical knowledge present in the American Dawoodi Bohra community.",
    group: "SBMAA",
    priority: 1.0,
  },
  { path: "/about-us/", title: "About Us", description: "The mission of the Saifee Burhani Medical Association America: engage, mentor and collaborate with medical professionals in the Dawoodi Bohra community.", group: "SBMAA" },
  { path: "/officers/", title: "Officers", description: "Meet the SBMAA core team: the officers and managing committee members of the Saifee Burhani Medical Association America.", group: "SBMAA" },
  { path: "/testimonials/", title: "Testimonials", description: "Words of appreciation from attendees of the SBMAA 2026 Annual Medical Conference in New Jersey.", group: "SBMAA" },
  { path: "/contact-us/", title: "Contact Us", description: "Contact the Saifee Burhani Medical Association America about membership, the SBMAA Directory and corporate sponsorship.", group: "SBMAA" },

  { path: "/mentorship/", title: "Mentorship", description: "The SBMAA Mentorship Program with Burhani Medical Idara pairs health profession students with mentors, plus application review and mock interviews.", group: "What We Do" },
  { path: "/ashara-scholarships/", title: "Ashara Scholarships", description: "SBMAA Ashara Scholarships help US and Canadian health students defray travel costs to attend Ashara Mubaraka. Eligibility and essay criteria.", group: "What We Do" },
  { path: "/webinar/", title: "Webinar", h1: "SBMAA Webinar", description: "SBMAA webinar series recordings, including Obesity: Thinking Outside the Lines and Inpatient Management of Stroke with Saifee Hospital, Mumbai.", group: "What We Do" },
  { path: "/healthcare-professionals/", title: "Healthcare Professionals", description: "SBMAA is building a database of medical professionals in the US and Canada for a member directory, second opinion service and aggregate reports.", group: "What We Do" },
  { path: "/news-and-events/", title: "News and Events", description: "SBMAA news and events: Ijtemaa in Chicago, Jamea physical and mental health programs, Saifee Hospital Alliance and the founding Ijtemaa of 2015.", group: "What We Do" },
  { path: "/miles/", title: "Miles for Moula — Shehrullah 1447", description: "Miles for Moula, an SBMAA Harakat ma Barakat step challenge for Shehrullah 1447: registration steps, prizes, raffle and team rules.", group: "What We Do" },

  { path: "/conference/", title: "Conference", description: "SBMAA 2026 Annual Medical Conference, October 9–11, 2026 in New Jersey: program schedule, venues, hotel and CME information.", group: "Conferences" },
  { path: "/conference/niyaz-e-hussain-as/", title: "Niyaz-e-Hussain AS", parent: "/conference/", description: "Niyaz-e-Hussain AS form for the SBMAA 2026 Annual Medical Conference.", group: "Conferences" },
  { path: "/conference-registration/", title: "Conference Registration", description: "Register for the SBMAA Annual Medical Conference using the online registration form.", group: "Conferences", parent: "/conference/" },
  { path: "/abstract/", title: "Abstract Submission", description: "Submit an academic abstract for the SBMAA Annual Medical Conference poster session.", group: "Conferences", parent: "/conference/" },
  { path: "/live/", title: "SBMAA 2026 Conference Livestream", description: "Livestream of the SBMAA 2026 Annual Medical Conference.", group: "Conferences", parent: "/conference/" },
  { path: "/shukran/", title: "Shukran", description: "Shukran for registering for the SBMAA Annual Medical Conference. See you in New Jersey!", group: "Conferences", parent: "/conference/" },
  { path: "/conferences/", title: "Conferences", description: "Join us Nov. 8th to 10th for the 4th Annual SBMAA Conference in Los Angeles, California!", legacyDescription: true, group: "Conferences" },
  { path: "/conference-2025/", title: "Conference - 2025", h1: "Conference – 2025", description: "SBMAA 2025 Conference, Nov. 7–9, 2025 in Los Angeles: session topics, Warner Center Hilton, Masjid ul Ezzi Darees and CME details.", group: "Conferences", parent: "/conferences/" },
  { path: "/sbmaa-annual-medical-conference-2024/", title: "SBMAA Annual Medical Conference 2024", description: "Photos from the SBMAA Annual Medical Conference 2024 in Los Angeles: Darees on Friday, Nov 8 and the conference on Nov 9–10.", group: "Conferences", parent: "/conferences/", type: "post" },
  { path: "/sbmaa-annual-medical-conference-2023/", title: "SBMAA Annual Medical Conference 2023", description: "Video playlist and photo gallery from the SBMAA Annual Medical Conference 2023 in Dallas, TX.", group: "Conferences", parent: "/conferences/", type: "post" },
  { path: "/sbmaa-annual-medical-conference-2022/", title: "SBMAA Annual Medical Conference 2022", description: "Video playlist and photo gallery from the SBMAA Annual Medical Conference 2022 in Chicago, IL.", group: "Conferences", parent: "/conferences/", type: "post" },
  { path: "/category/past-events/", title: "Past Events Archives", h1: "Past Events", description: "Archive of past SBMAA events and annual medical conferences.", group: "Conferences", parent: "/conferences/" },
  { path: "/sponsor/", title: "Sponsor", h1: "Become a Sponsor", description: "Become an SBMAA conference sponsor: Bronze, Silver, Gold, Platinum and General sponsorship tiers and benefits.", group: "Conferences" },

  { path: "/important-links/", title: "Important Links", description: "SBMAA medical directory, membership, khidmat opportunities, conference feedback and 2027 conference proposals.", group: "Members" },
  // Legacy /donate/ was published as noindex,nofollow; preserved as noindex until SEO decides otherwise.
  { path: "/donate/", title: "Donate", description: "How to donate to SBMAA, a 501(c)(3) not-for-profit organization: personal check, wire transfer or Zelle.", group: "Members", index: false },

  { path: "/privacy-policy/", title: "Privacy Policy", description: "How the SBMAA website collects, uses and protects information, including cookies, forms and your privacy choices.", group: "Policies", draft: true },
  { path: "/accessibility-policy/", title: "Accessibility Policy & Statement", description: "SBMAA's commitment to website accessibility, the standards we target and how to report a barrier.", group: "Policies", draft: true },
  { path: "/terms-of-use/", title: "Terms of Use", description: "Terms governing use of the Saifee Burhani Medical Association America website.", group: "Policies", draft: true },
  { path: "/sitemap/", title: "Sitemap", description: "HTML sitemap listing every page on the SBMAA website.", group: "Policies" },
];

export const routeByPath = Object.fromEntries(ROUTES.map((r) => [r.path, r]));

export function getRoute(path) {
  const r = routeByPath[path];
  if (!r) throw new Error(`Route not registered: ${path}`);
  return r;
}

export function breadcrumbTrail(path) {
  const trail = [];
  let r = routeByPath[path];
  while (r) {
    trail.unshift({ name: r.h1 || r.title, path: r.path });
    r = r.parent ? routeByPath[r.parent] : null;
  }
  if (path !== "/") trail.unshift({ name: "Home", path: "/" });
  return trail;
}
