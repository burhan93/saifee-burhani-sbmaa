import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import ConferenceCards from "@/components/ConferenceCards";
import { Arrow } from "@/components/Icons";

const PATH = "/conferences/";
export const metadata = pageMetadata(PATH, { image: "/wp-content/uploads/sbmaa-2024-cover.webp" });

export default function Page() {
  return (
    <>
      <PageHero path={PATH} image="/wp-content/uploads/sbmaa-2024-conference-1436.jpg" />
      <section className="section" aria-labelledby="previous">
        <div className="container">
          <span className="eyebrow">Annual Medical Conferences</span>
          <h2 id="previous" className="split-heading split-heading--bar">
            Our Previous <strong>Conferences</strong>
          </h2>
          <p className="lead">
            SBMAA has conducted three national conferences for its members thus far, and is planning a fourth, for
            sharing information and expertise, presenting research, planning community initiatives, and facilitating
            networking and collaboration:
          </p>
          <ConferenceCards headingLevel={3} />
          <p className="btn-row" style={{ justifyContent: "center", marginTop: 50 }}>
            <Link href="/conference/" className="btn btn--solid">SBMAA 2026 Conference <Arrow /></Link>
            <Link href="/conference-2025/" className="btn">Conference – 2025 <Arrow /></Link>
            <Link href="/sponsor/" className="btn">Become a Sponsor <Arrow /></Link>
          </p>
        </div>
      </section>
      <PreFooter />
    </>
  );
}
