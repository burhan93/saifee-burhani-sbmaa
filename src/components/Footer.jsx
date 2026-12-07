import Link from "next/link";
import { CREDIT, FOOTER_MENUS, ORG, POLICY_LINKS } from "@/lib/site";
import SmartLink from "./SmartLink";
import { SocialIcon } from "./Icons";
import PrivacySettingsButton from "./PrivacySettingsButton";
import LineEndMarker from "./LineEndMarker";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const a = ORG.mailingAddress;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <img src="/wp-content/themes/sbmaa/images/logo/sbmaa-header-logo-white.png" alt={`${ORG.name} home`} width="406" height="110" loading="lazy" />
          </Link>
          <p>{ORG.description}</p>
          <ul className="social" aria-label="SBMAA on social media (footer)">
            {ORG.social.map((s) => (
              <li key={s.name}>
                <SmartLink href={s.href} aria-label={`${s.name} (opens in a new tab)`}>
                  <SocialIcon name={s.icon} />
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-cols">
          {FOOTER_MENUS.map((m) => (
            <nav key={m.title} aria-labelledby={`f-${m.title.replace(/\W/g, "")}`}>
              <h2 id={`f-${m.title.replace(/\W/g, "")}`}>{m.title}</h2>
              <ul>
                {m.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink href={l.href}>{l.label}</SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <section aria-labelledby="f-contact">
            <h2 id="f-contact">Contact</h2>
            <ul>
              <li><a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
              <li><a href={`mailto:${ORG.mentorshipEmail}`}>{ORG.mentorshipEmail}</a></li>
              <li><Link href="/contact-us/">Contact Us</Link></li>
            </ul>
            <p style={{ marginTop: 14 }}>
              Mailing address:<br />
              {a.street}, {a.city}, {a.region} {a.postalCode}
            </p>
            <p>{ORG.nonprofitStatus}</p>
          </section>
        </div>

        <div className="footer-legal">
          {/* PART 1 — information-only disclaimer (professional/association; NEEDS CONFIRMATION) */}
          <p>
            <strong>Disclaimer:</strong> Information on this website is provided for general informational and
            educational purposes about SBMAA and its programs. It is not individualized medical, legal or other
            professional advice, and no professional or client relationship is created by using this website.
            Event details, dates and program offerings can change. In a medical emergency, call 911.
          </p>
          {/* PART 2 — qualified copyright notice */}
          <p>
            © {YEAR} {ORG.name}. All rights reserved where applicable. Third-party materials remain the property of
            their respective owners. Use of copyrighted materials is subject to applicable laws and licensing terms.
          </p>
          {/* PART 3 — credit (client request 2026-12-07: bold on a white background) */}
          <p className="footer-credit">
            SEO &amp; AI Powered by{" "}
            <a href={CREDIT.href} target="_blank" rel="noopener noreferrer">
              {CREDIT.label}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </p>
          {/* PART 4 — policy navigation + privacy settings */}
          <nav className="footer-policy-nav" aria-label="Policies">
            <LineEndMarker>
              {POLICY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
              <li>
                <PrivacySettingsButton />
              </li>
            </LineEndMarker>
          </nav>
        </div>
      </div>
    </footer>
  );
}
