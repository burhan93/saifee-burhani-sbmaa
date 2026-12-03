import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import PolicyPage from "@/components/PolicyPage";

const PATH = "/terms-of-use/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <PolicyPage path={PATH} updated="2026-12-03">
      <p>
        These Terms of Use govern your use of sbmedical.org (the “Website”), operated by {ORG.name} (“SBMAA”). By using
        the Website you agree to these terms.
      </p>
      <h2>Information only</h2>
      <p>
        Content on the Website is provided for general informational and educational purposes about SBMAA and its
        programs. It is not individualized medical, legal or other professional advice, and using the Website does not
        create a professional or client relationship. In a medical emergency, call 911.
      </p>
      <h2>Events, programs and registrations</h2>
      <p>
        Conference programs, speakers, schedules, fees, scholarship criteria and other program details can change.
        Registrations, abstract submissions and applications are subject to the terms stated on the relevant form or
        page. Submitting an application does not guarantee acceptance or an award.
      </p>
      <h2>Donations</h2>
      <p>
        SBMAA is a registered 501(c)(3) not-for-profit organization. Donations are tax-deductible to the extent
        allowable by law; conference registration does not qualify. Please consult your tax advisor.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The Website’s content, logos and photographs belong to SBMAA or their respective owners and are used with
        permission. You may view and share Website pages for personal, non-commercial purposes. Any other use requires
        our written permission. Third-party marks and materials remain the property of their owners.
      </p>
      <h2>Acceptable use</h2>
      <p>
        Do not misuse the Website, including by attempting to gain unauthorized access, interfering with its operation,
        submitting false information or sending spam through its forms.
      </p>
      <h2>Third-party links and services</h2>
      <p>
        The Website links to and embeds services operated by others (for example Jotform, Google Forms, YouTube, Vimeo,
        Google Maps, the SBMAA Directory and Second Opinion Service). Their own terms and policies apply.
      </p>
      <h2>Disclaimers and limitation of liability</h2>
      <p>
        The Website is provided “as is” without warranties of any kind. To the fullest extent permitted by law, SBMAA is
        not liable for any damages arising from your use of the Website or reliance on its content.
      </p>
      <h2>Privacy</h2>
      <p>
        Our <Link href="/privacy-policy/">Privacy Policy</Link> explains how we handle information.
      </p>
      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of California, without regard to conflict-of-law rules.{" "}
        <em>Needs confirmation: governing law and venue.</em>
      </p>
      <h2>Changes</h2>
      <p>We may update these terms by posting a new version on this page.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
      </p>
    </PolicyPage>
  );
}
