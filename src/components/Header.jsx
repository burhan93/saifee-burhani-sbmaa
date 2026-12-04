import Link from "next/link";
import { NAV, ORG } from "@/lib/site";
import NavMenu from "./NavMenu";
import { Mail, Question, SocialIcon } from "./Icons";
import SmartLink from "./SmartLink";
import StickyHeader from "./StickyHeader";

export default function Header() {
  return (
    <StickyHeader>
      <div className="topbar">
        <div className="container">
          <ul className="topbar__info">
            <li>
              <Mail />
              <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
            </li>
            <li>Registered 501(c)(3) not-for-profit organization</li>
          </ul>
          <ul className="social" aria-label="SBMAA on social media">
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
      <div className="header-bar">
        <div className="header-bar__inner">
          <Link href="/" className="brand">
            <img src="/wp-content/themes/sbmaa/images/logo/sbmaa-header-logo-white.png" alt={`${ORG.name} home`} width="406" height="110" />
          </Link>
          <NavMenu items={NAV} />
          <Link href="/contact-us/" className="header-cta">
            <Question />
            <span>
              <span className="header-cta__label">Have Any Questions?</span>
              <span className="header-cta__value">Contact SBMAA</span>
            </span>
          </Link>
        </div>
      </div>
    </StickyHeader>
  );
}
