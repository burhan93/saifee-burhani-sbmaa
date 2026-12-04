import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import ConstellationField from "@/components/ConstellationField";
import MediaImage from "@/components/MediaImage";
import RevealOnScroll from "@/components/RevealOnScroll";
import SmartLink from "@/components/SmartLink";
import PreFooter from "@/components/PreFooter";
import { Arrow, ProgramIcons } from "@/components/Icons";

export const metadata = pageMetadata("/", { image: "/wp-content/uploads/sbmaa-2024-cover.webp" });

// Design section map (docs/design-inventory.md): hero -> 3 numbered feature cards -> about collage
// -> overlapping CTA panel -> dark 6-card grid -> image cards -> testimonial + counters
// -> image banner -> news grid -> boxed pre-footer CTA. All copy is existing SBMAA copy.

const FEATURES = [
  {
    title: "SBMAA Directory",
    text: "All medical and healthcare professionals in North America have membership privileges with SBMAA.",
    href: ORG.external.directory,
    cta: "Join the directory",
  },
  {
    title: "Mentorship Program",
    text: "Connecting students and medical professionals.",
    href: "/mentorship/",
    cta: "Find out more",
  },
  {
    title: "Annual Conferences",
    text: "Sharing information and expertise, presenting research and facilitating networking.",
    href: "/conferences/",
    cta: "View conferences",
  },
];

const PROGRAMS = [
  {
    icon: "mentor",
    title: "Mentorship",
    text: "Pairing health profession students with mentors who formally guide and advise their matched students, in partnership with Burhani Medical Idara.",
    href: "/mentorship/",
  },
  {
    icon: "scholarship",
    title: "Ashara Scholarships",
    text: "Helping students in the US and Canada defray the costs of travel to attend the majalis of Ashara Mubaraka.",
    href: "/ashara-scholarships/",
  },
  {
    icon: "conference",
    title: "Annual Conference",
    text: "National conferences for sharing information and expertise, presenting research and planning community initiatives.",
    href: "/conference/",
  },
  {
    icon: "webinar",
    title: "Webinars",
    text: "Exchanging ideas, best practices and therapeutic advancements with physician counterparts, including Saifee Hospital, Mumbai.",
    href: "/webinar/",
  },
  {
    icon: "directory",
    title: "Healthcare Professionals",
    text: "Building a database of medical professionals in the US and Canada for a members-only professional directory.",
    href: "/healthcare-professionals/",
  },
  {
    icon: "opinion",
    title: "Second Opinion Service",
    text: "A second opinion service accessible by the public, supported by SBMAA professionals who opt in.",
    href: ORG.external.sos,
  },
];

const CONFERENCES = [
  { title: "Conference 2025", place: "Los Angeles, CA", text: "Nov. 7th–9th, 2025", img: "/wp-content/uploads/sbmaa-2025.webp", href: "/conference-2025/" },
  { title: "Conference 2024", place: "Los Angeles, CA", text: "Darees Friday, 08th Nov; Conference 09th–10th Nov", img: "/wp-content/uploads/sbmaa-2024-cover.webp", href: "/sbmaa-annual-medical-conference-2024/" },
  { title: "Conference 2023", place: "Dallas, TX", text: "157 attendees", img: "/wp-content/uploads/sbmaa-annual-conference-cover.webp", href: "/sbmaa-annual-medical-conference-2023/" },
  { title: "Conference 2022", place: "Chicago, IL", text: "95 attendees", img: "/wp-content/uploads/conference_2022_010.webp", href: "/sbmaa-annual-medical-conference-2022/" },
];

const UPDATES = [
  { title: "Sleep Hygiene – A Brief Primer on the Benefit of Getting Proper Sleep", img: "/wp-content/uploads/getting-sleep-cover.webp", href: "https://www.youtube.com/watch?v=GYaThyjVTEE" },
  { title: "SBMAA Webinar Recording: Beyond Depression", img: "/wp-content/uploads/beyond-depression-cover.webp", href: "https://www.youtube.com/watch?v=St_ZDkxOVGE" },
  { title: "SBMAA Initiatives", img: "/wp-content/uploads/sbmaa-initiatives-cover.webp", href: "https://www.youtube.com/watch?v=BewkixzdDZE" },
  { title: "MEDS 2023 – Fitness over 50", img: "/wp-content/uploads/fitness-over-50-cover.webp", href: "https://www.youtube.com/watch?v=pVkqyt2EBmY" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-labelledby="home-title">
        <div className="hero__bg">
          <MediaImage src="/wp-content/uploads/sbmaa-2024-conference-1484.jpg" alt="" fill priority sizes="100vw" quality={90} />
        </div>
        <ConstellationField />
        <div className="container">
          <div className="hero__content">
            <span className="hero__kicker hero-in" style={{ "--hero-delay": "100ms" }}>For Dawoodi Bohra Healthcare Professionals</span>
            <h1 id="home-title" className="hero-in" style={{ "--hero-delay": "220ms" }}>
              Saifee Burhani Medical<br /> <strong>Association America</strong>
            </h1>
            <p className="hero-in" style={{ "--hero-delay": "380ms" }}>{ORG.description}</p>
            <Link href="/about-us/" className="btn btn--light hero-in" style={{ "--hero-delay": "520ms" }}>
              About SBMAA <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="feature-strip" aria-label="Get involved">
        <div className="container">
          <p className="feature-strip__note" data-reveal="fade">
            Questions about SBMAA? <Link href="/contact-us/">Contact Us.</Link>
          </p>
          <div className="feature-cards">
            {FEATURES.map((f, i) => (
              <article className="feature-card" key={f.title} data-reveal="up" style={{ "--reveal-delay": `${i * 140}ms` }}>
                <span className="feature-card__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}.</span>
                <h2>{f.title}</h2>
                <p>{f.text}</p>
                <SmartLink href={f.href} className="link-more">
                  {f.cta}
                  <span className="visually-hidden">: {f.title}</span> <Arrow />
                </SmartLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / MISSION */}
      <section className="section" aria-labelledby="mission-title">
        <div className="container grid-2">
          <div className="collage">
            <div className="collage__stack" data-reveal="left">
              <MediaImage src="/wp-content/uploads/report-araz_52.webp" sizes="(max-width: 860px) 45vw, 280px" alt="SBMAA members leaning in to review printed materials together at the Ijtemaa in Chicago" quality={90} />
              <MediaImage src="/wp-content/uploads/report-araz_53.webp" sizes="(max-width: 860px) 45vw, 280px" alt="Attendees seated in a meeting room listening to a speaker at the Ijtemaa in Chicago" quality={90} />
            </div>
            <div className="collage__tall" data-reveal="zoom" style={{ "--reveal-delay": "150ms" }}>
              <MediaImage src="/wp-content/uploads/report-araz_54.webp" alt="SBMAA members gathered around a printed report during the Ijtemaa in Chicago" sizes="(max-width: 860px) 55vw, 340px" quality={90} />
            </div>
          </div>
          <div>
            <span className="eyebrow" data-reveal="up">About SBMAA</span>
            <h2 id="mission-title" className="split-heading split-heading--bar" data-reveal="up" style={{ "--reveal-delay": "80ms" }}>
              Mission Of <strong>SBMAA</strong>
            </h2>
            <p data-reveal="up" style={{ "--reveal-delay": "160ms" }}>
              The mission of the Saifee Burhani Medical Association America is to leverage the experience, skill, and
              potential of medical professionals in the DawoodiBohra community, to achieve three aims:
            </p>
            {[
              ["engage", "Engage", "Engage in khidmat of mumineen, via jamaat-level initiatives for long-term health and preventive care."],
              ["mentor", "Mentor", "Encourage and support aspiring medical professionals by providing mentorship, guidance, education, and financial assistance."],
              ["collab", "Collab", "Provide networking, collaboration, and professional resources to current medical professionals to assist them in their ongoing careers."],
            ].map(([icon, title, text], i) => {
              const Icon = ProgramIcons[icon];
              return (
                <div className="icon-feature" key={title} data-reveal="right" style={{ "--reveal-delay": `${200 + i * 140}ms` }}>
                  <span className="icon-feature__icon"><Icon /></span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA PANEL: membership */}
      <section className="cta-panel-wrap" aria-labelledby="membership-title">
        <div className="container">
          <div className="cta-panel" data-reveal="up">
            <div className="cta-panel__body">
              <span className="eyebrow">Our Membership</span>
              <h2 id="membership-title" className="split-heading split-heading--bar">
                SBMAA Directory And <strong>Second Opinion Service</strong>
              </h2>
              <p>
                All medical and healthcare professionals in North America have membership privileges with SBMAA. The
                number of such professionals is estimated to be 1000 at minimum, across dozens of specialties and
                healthcare fields, located in over 30 congregations across the United States and Canada.
              </p>
              <SmartLink href={ORG.external.directory} className="btn">
                SBMAA Directory <Arrow />
              </SmartLink>
            </div>
            <div className="cta-panel__media" data-reveal="zoom" style={{ "--reveal-delay": "200ms" }}>
              <MediaImage src="/wp-content/uploads/why-join-sbmaa-cover.webp" alt="SBMAA members in conversation at a community gathering" sizes="(max-width: 860px) 100vw, 546px" quality={90} />
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS (dark) */}
      <section className="section section--dark on-dark" aria-labelledby="programs-title">
        <div className="container">
          <div className="center" style={{ marginBottom: 50 }} data-reveal="up">
            <span className="eyebrow">What We Do</span>
            <h2 id="programs-title" className="split-heading">
              Programs &amp; Initiatives <strong style={{ display: "block" }}>Of SBMAA</strong>
            </h2>
          </div>
          <div className="grid-3">
            {PROGRAMS.map((p, i) => {
              const Icon = ProgramIcons[p.icon];
              return (
                <article className="program-card" key={p.title} data-reveal="up" style={{ "--reveal-delay": `${(i % 3) * 120}ms` }}>
                  <Icon className="program-card__icon" />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <SmartLink href={p.href} className="link-more">
                    Read more<span className="visually-hidden"> about {p.title}</span> <Arrow />
                  </SmartLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONFERENCES (image cards) */}
      <section className="section" aria-labelledby="conf-title">
        <div className="container">
          <div className="section-head" data-reveal="up">
            <div>
              <span className="eyebrow">Our Conferences</span>
              <h2 id="conf-title" className="split-heading split-heading--bar">
                Annual Medical <strong style={{ display: "block" }}>Conferences</strong>
              </h2>
            </div>
            <Link href="/conferences/" className="btn">
              All Conferences <Arrow />
            </Link>
          </div>
          <div className="grid-4">
            {CONFERENCES.map((c, i) => (
              <article className="image-card" key={c.title} data-reveal="up" style={{ "--reveal-delay": `${i * 120}ms` }}>
                <div className="image-card__media">
                  <MediaImage src={c.img} alt={`${c.title}, ${c.place}`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 304px" quality={90} />
                </div>
                <div className="image-card__body">
                  <h3>{c.title}</h3>
                  <p>
                    <strong>{c.place}</strong>
                    <br />
                    {c.text}
                  </p>
                  <Link href={c.href} className="link-more">
                    Read more<span className="visually-hidden"> about {c.title}</span> <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="after-note" data-reveal="fade">
            Interested in being a sponsor? <Link href="/sponsor/">Become a Sponsor.</Link>
          </p>
        </div>
      </section>

      {/* TESTIMONIAL + COUNTERS */}
      <section className="section section--tight" aria-labelledby="testimonial-title">
        <div className="container testimonial-block">
          <div className="testimonial-block__media" data-reveal="left">
            <MediaImage src="/wp-content/uploads/sbmaa-2024-conference-1179.jpg" alt="Attendees posing together at the SBMAA 2024 conference in Los Angeles" sizes="(max-width: 860px) 100vw, 624px" quality={90} />
          </div>
          <div className="testimonial-card" data-reveal="right" style={{ "--reveal-delay": "150ms" }}>
            <span className="eyebrow">Testimonials</span>
            <h2 id="testimonial-title" className="split-heading split-heading--bar">
              Words Of <strong>Appreciation</strong>
            </h2>
            <blockquote className="quote">
              <p>
                “Such a small group with so much power and impact. Mashallah. Not just locally, nationally, but
                GLOBALLY.”
              </p>
              <footer>
                Attendee<span>SBMAA 2026 Conference</span>
              </footer>
            </blockquote>
            <Link href="/testimonials/" className="link-more">
              Read all testimonials <Arrow />
            </Link>
            <dl className="counters">
              <div>
                <dt>Healthcare professionals (estimated minimum)</dt>
                <dd><span data-count="1000">1000</span><sup aria-hidden="true">+</sup></dd>
              </div>
              <div>
                <dt>Congregations across the US and Canada</dt>
                <dd><span data-count="30">30</span><sup aria-hidden="true">+</sup></dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* BANNER: in memoriam */}
      <section className="banner on-dark" aria-labelledby="memoriam-title">
        <div className="banner__bg">
          <MediaImage src="/wp-content/uploads/sbmaa-2024-conference-1298.jpg" alt="" fill sizes="100vw" quality={90} />
        </div>
        <div className="container">
          <div className="banner__content" data-reveal="up">
            <span className="eyebrow">In memoriam 1944–2023</span>
            <h2 id="memoriam-title" className="split-heading split-heading--bar">
              Dr. Hajar Poonawalla <strong style={{ display: "block" }}>52 Years Of Pediatrics</strong>
            </h2>
            <p>
              With humility and kindness, Dr. Hajar did khidmat during the daur of Syedna Taher Saifuddin (RA), Syedna
              Mohammed Burhanuddin (RA), and Syedna Muffadal Saifuddin (TUS). Her legacy is one of leadership and
              inspiration to her fellow medical professionals, and of compassion and devotion to her patients.
            </p>
            <Link href="/news-and-events/" className="btn btn--light">
              Find out more <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* NEWS / RECENT UPDATES */}
      <section className="section" aria-labelledby="updates-title">
        <div className="container">
          <div className="center" style={{ marginBottom: 46 }} data-reveal="up">
            <span className="eyebrow">Our YouTube Channel</span>
            <h2 id="updates-title" className="split-heading">
              Recent <strong>Updates</strong>
            </h2>
          </div>
          <div className="news-grid">
            <div className="news-col">
              {UPDATES.slice(0, 2).map((u, i) => (
                <UpdateItem key={u.title} {...u} delay={i * 140} />
              ))}
            </div>
            <div className="news-col">
              {UPDATES.slice(2).map((u, i) => (
                <UpdateItem key={u.title} {...u} delay={120 + i * 140} />
              ))}
            </div>
            <article className="news-feature" data-reveal="zoom" style={{ "--reveal-delay": "240ms" }}>
              <MediaImage src="/wp-content/uploads/gallery-grid.webp" alt="Collage of photographs from SBMAA medical collaborations and initiatives" sizes="(max-width: 700px) 100vw, 420px" quality={90} />
              <div className="news-feature__body">
                <h3>
                  <Link href="/news-and-events/">SBMAA Collaboration &amp; Initiatives</Link>
                </h3>
                <p>SBMAA has spearheaded a number of medical collaboration and initiatives, both in the United States and abroad.</p>
                <SmartLink href={ORG.external.youtube} className="link-more link-more--light">
                  Visit Our YouTube Channel <Arrow />
                </SmartLink>
              </div>
            </article>
          </div>
        </div>
      </section>

      <PreFooter />
      <RevealOnScroll />
    </>
  );
}

function UpdateItem({ title, img, href, delay = 0 }) {
  return (
    <article className="news-item" data-reveal="up" style={{ "--reveal-delay": `${delay}ms` }}>
      <MediaImage src={img} alt="" sizes="200px" quality={90} />
      <div>
        <h3>
          <SmartLink href={href}>{title}</SmartLink>
        </h3>
        <p>Video on the SBMAA YouTube channel.</p>
        <SmartLink href={href} className="link-more">
          Watch<span className="visually-hidden">: {title}</span> <Arrow />
        </SmartLink>
      </div>
    </article>
  );
}
