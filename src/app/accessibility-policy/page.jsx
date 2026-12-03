import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import PolicyPage from "@/components/PolicyPage";

const PATH = "/accessibility-policy/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <PolicyPage path={PATH} updated="2026-12-03">
      <p>
        {ORG.name} wants everyone, including people with disabilities, to be able to use this Website. We aim to
        conform to the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA.
      </p>
      <h2>What we have done</h2>
      <ul>
        <li>Semantic page structure with landmarks, a “Skip to main content” link and one main heading per page.</li>
        <li>Full keyboard operation of menus, dialogs and forms, with a visible focus indicator.</li>
        <li>Text alternatives for informative images; decorative images are hidden from screen readers.</li>
        <li>Form fields with visible labels and error messages that are announced and linked to each field.</li>
        <li>Color contrast checked against WCAG AA, support for zoom up to 400% and reflow on small screens.</li>
        <li>Respect for the “reduce motion” setting in your operating system.</li>
        <li>
          An accessibility options button (bottom left) to enlarge text, increase contrast, highlight links, reduce
          motion and increase text spacing. These options supplement, and do not replace, accessible design.
        </li>
      </ul>
      <h2>Known limitations</h2>
      <ul>
        <li>
          Some forms, videos and maps are provided by third parties (Jotform, Google Forms, YouTube, Vimeo, Google
          Maps). We cannot fully control their accessibility; each can also be opened directly on the provider’s site.
        </li>
        <li>
          Some older images and PDF documents (for example conference banners, agendas and essays) contain text within
          an image or are not fully tagged. Contact us for an accessible alternative.
        </li>
      </ul>
      <h2>Feedback and assistance</h2>
      <p>
        If you encounter a barrier or need information in another format, please email{" "}
        <a href={`mailto:${ORG.email}`}>{ORG.email}</a> or use our <Link href="/contact-us/">contact form</Link>. Tell
        us the page address and the problem, and we will try to respond within a reasonable time.{" "}
        <em>Needs confirmation: target response time.</em>
      </p>
      <h2>Assessment</h2>
      <p>
        This Website was assessed with automated tools and manual keyboard and screen-reader checks during development.
        Accessibility is ongoing work, and we review the Website as content changes.
      </p>
    </PolicyPage>
  );
}
