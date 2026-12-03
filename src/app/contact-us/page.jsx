import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import MediaImage from "@/components/MediaImage";
import SmartLink from "@/components/SmartLink";
import InquiryForm from "@/components/InquiryForm";
import { Arrow, SocialIcon } from "@/components/Icons";

const PATH = "/contact-us/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  const a = ORG.mailingAddress;
  return (
    <>
      <PageHero path={PATH} />
      <section className="section" aria-labelledby="get-in-touch">
        <div className="container">
          <div className="center" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Contact Us</span>
            <h2 id="get-in-touch" className="split-heading">
              Get In <strong>Touch</strong>
            </h2>
          </div>
          <div className="grid-4">
            <div className="info-card info-card--primary">
              <h3>Email</h3>
              <p><a href={`mailto:${ORG.email}`}>{ORG.email}</a></p>
            </div>
            <div className="info-card">
              <h3>Mentorship</h3>
              <p><a href={`mailto:${ORG.mentorshipEmail}`}>{ORG.mentorshipEmail}</a></p>
            </div>
            <div className="info-card">
              <h3>Mailing Address</h3>
              <address style={{ fontStyle: "normal" }}>
                {ORG.name}
                <br />
                {a.street}, {a.city}, {a.region} {a.postalCode}
              </address>
            </div>
            <div className="info-card">
              <h3>Follow Us</h3>
              <ul className="social" style={{ justifyContent: "center", color: "var(--c-primary)" }} aria-label="SBMAA on social media (contact)">
                {ORG.social.map((s) => (
                  <li key={s.name}>
                    <SmartLink href={s.href} aria-label={`${s.name} (opens in a new tab)`}>
                      <SocialIcon name={s.icon} />
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="send-message">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div>
            <MediaImage src="/wp-content/uploads/why-join-sbmaa-cover.webp" alt="SBMAA members in conversation at a community gathering" sizes="(max-width: 860px) 100vw, 610px" />
            <span className="eyebrow" style={{ marginTop: 34 }}>Our Membership</span>
            <h2 className="split-heading split-heading--bar">
              Register With <strong>SBMAA?</strong>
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
          <div className="testimonial-card" style={{ margin: 0 }}>
            <span className="eyebrow">Message Us</span>
            <h2 id="send-message" className="split-heading split-heading--bar">
              Send A <strong>Message</strong>
            </h2>
            <InquiryForm variant="contact" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="sponsorship">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">Benefits of Corporate Partnership</span>
            <h2 id="sponsorship" className="split-heading split-heading--bar">
              Our Sponsorship <strong>Program</strong>
            </h2>
            <p>
              The SBMAA has established a program to work with businesses that have shown continuous support or an
              interest in SBMAA and its successes. SBMAA salutes these businesses and offers opportunities to
              participate in their events. They receive recognition as Corporate Partners on signage and personal
              recognition at these events. This is a unique opportunity for business leaders to meet personally and
              casually with local physicians.
            </p>
            <Link href="/sponsor/" className="btn">
              Sponsorship Opportunities <Arrow />
            </Link>
          </div>
          <div>
            <h3 style={{ textAlign: "center" }}>Corporate Partners</h3>
            <ul className="grid-2" style={{ listStyle: "none", padding: 0, gap: 30 }}>
              <li><MediaImage src="/wp-content/uploads/kbizz-logo.webp" alt="K Business Solutions Inc" /></li>
              <li><MediaImage src="/wp-content/uploads/exordium-logo.webp" alt="Exordium Networks Inc" /></li>
            </ul>
          </div>
        </div>
      </section>
      <PreFooter />
    </>
  );
}
