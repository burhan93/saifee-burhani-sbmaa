import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import PolicyPage from "@/components/PolicyPage";
import PrivacySettingsButton from "@/components/PrivacySettingsButton";

const PATH = "/privacy-policy/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  const a = ORG.mailingAddress;
  return (
    <PolicyPage path={PATH} updated="2026-12-03">
      <p>
        This Privacy Policy explains how {ORG.name} (“SBMAA”, “we”, “us”) handles information when you visit
        sbmedical.org (the “Website”). SBMAA is a registered 501(c)(3) not-for-profit organization.
      </p>

      <h2>Information we collect</h2>
      <h3>Information you choose to give us</h3>
      <ul>
        <li>
          <strong>Contact and sponsorship forms on this Website:</strong> your name, email address, phone number,
          subject, message and any sponsorship options you select. We use this only to respond to you.
        </li>
        <li>
          <strong>Email:</strong> if you email us (for example {ORG.email} or {ORG.mentorshipEmail}), we receive your
          email address and whatever you include. Ashara Scholarship applications sent by email include the details
          listed on the <Link href="/ashara-scholarships/">Ashara Scholarships</Link> page.
        </li>
        <li>
          <strong>Donations:</strong> donations are made by check, wire transfer or Zelle outside this Website. SBMAA
          commits to confidentiality in data regarding contributions.
        </li>
      </ul>
      <h3>Forms and services hosted by third parties</h3>
      <p>
        Conference registration, abstract submission, membership and several other forms are provided by Jotform, and
        the mentorship and healthcare-professional registration forms are provided by Google Forms. The SBMAA Directory
        (directory.sbmedical.org) and Second Opinion Service (sos.sbmedical.org) are separate services. Information you
        submit to those services is handled under their own terms and privacy policies.{" "}
        <em>Needs confirmation: privacy terms for the Directory and Second Opinion Service.</em>
      </p>
      <h3>Information collected automatically</h3>
      <p>
        Our hosting provider (Vercel) processes technical data such as IP address, browser type and requested pages to
        deliver and secure the Website. We do not currently use analytics or advertising cookies. If analytics are
        enabled in the future, they will load only after you allow them (see below).
      </p>

      <h2>Cookies, local storage and your privacy choices</h2>
      <ul>
        <li>
          <strong>Strictly necessary:</strong> your browser stores your privacy choice and any accessibility
          preferences you set (local storage). These contain no personal profile and are not used for tracking.
        </li>
        <li>
          <strong>Analytics (optional, off by default):</strong> aggregate usage measurement, loaded only if you select
          “Allow” or enable Analytics in Preferences.
        </li>
        <li>
          <strong>Advertising (optional, off by default):</strong> conversion measurement, loaded only with your
          consent. We use Google Consent Mode, with all optional categories denied until you choose otherwise.
        </li>
        <li>
          <strong>Embedded content:</strong> videos (YouTube, Vimeo), maps (Google Maps) and Jotform forms do not load
          until you click to load them. Once loaded, that provider may set its own cookies.
        </li>
      </ul>
      <p>
        You can change or withdraw your choice at any time: <PrivacySettingsButton />.
      </p>
      <h3>Global Privacy Control and Do Not Track</h3>
      <p>
        If your browser sends a Global Privacy Control (GPC) signal, we treat it as a request to opt out of advertising
        cookies, and advertising stays off even if you select “Allow”. Browsers’ “Do Not Track” (DNT) setting has no
        agreed industry standard; we do not track visitors across third-party websites, and optional cookies stay off
        unless you consent.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>To respond to messages, sponsorship inquiries and scholarship applications.</li>
        <li>To operate, secure and improve the Website.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <p>
        We do not sell personal information, and we do not share it for cross-context behavioral advertising. We never
        send the content of forms or messages to analytics or advertising services.
      </p>

      <h2>Sharing</h2>
      <p>
        We share information only with service providers that help us run the Website and respond to you (such as our
        hosting and form-delivery providers), when required by law, or to protect the rights and safety of SBMAA and
        others. <em>Needs confirmation: list of form-delivery and email providers.</em>
      </p>

      <h2>Health information</h2>
      <p>
        This Website is not a channel for medical consultation. Please do not send medical or other sensitive
        information through our contact forms. Requests for a second opinion should go through the separate Second
        Opinion Service.
      </p>

      <h2>Retention and security</h2>
      <p>
        We keep form messages only as long as needed to respond and for reasonable record-keeping. We use reasonable
        administrative and technical safeguards, including encrypted (HTTPS) connections, but no method of transmission
        or storage is completely secure. <em>Needs confirmation: retention period.</em>
      </p>

      <h2>Your rights and choices</h2>
      <p>
        You may ask to access, correct or delete personal information you have given us by emailing{" "}
        <a href={`mailto:${ORG.email}`}>{ORG.email}</a>. Depending on where you live, you may have additional rights
        under state privacy laws; we will respond as required by applicable law.{" "}
        <em>Needs confirmation: applicability of state privacy laws to SBMAA as a non-profit (see project notes).</em>
      </p>

      <h2>Children</h2>
      <p>
        The Website is not directed to children under 13, and we do not knowingly collect personal information from
        them through the Website. Some community programs (for example Miles for Moula) invite family participation
        through third-party apps; a parent or guardian should create any account for a child.
      </p>

      <h2>Third-party links</h2>
      <p>The Website links to other websites. We are not responsible for their content or privacy practices.</p>

      <h2>Changes to this policy</h2>
      <p>We will post any changes on this page and update the “Last updated” date above.</p>

      <h2>Contact us</h2>
      <p>
        {ORG.name}
        <br />
        {a.street}, {a.city}, {a.region} {a.postalCode}
        <br />
        <a href={`mailto:${ORG.email}`}>{ORG.email}</a>
      </p>
    </PolicyPage>
  );
}
