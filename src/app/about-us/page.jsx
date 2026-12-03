import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import MediaImage from "@/components/MediaImage";
import { Arrow, ProgramIcons } from "@/components/Icons";

const PATH = "/about-us/";
export const metadata = pageMetadata(PATH);

const AIMS = [
  ["engage", "Engage", "Engage in khidmat of mumineen, via jamaat-level initiatives for long-term health and preventive care."],
  ["mentor", "Mentor", "Encourage and support aspiring medical professionals by providing mentorship, guidance, education, and financial assistance."],
  ["collab", "Collab", "Provide networking, collaboration, and professional resources to current medical professionals to assist them in their ongoing careers."],
];

export default function Page() {
  return (
    <>
      <PageHero path={PATH} image="/wp-content/uploads/sbmaa-gallery-03.webp" />
      <section className="section" aria-labelledby="mission">
        <div className="container grid-2">
          <div className="collage">
            <div className="collage__tall">
              <MediaImage src="/wp-content/uploads/report-araz_54.webp" alt="SBMAA members gathered around a printed report during the Ijtemaa in Chicago" sizes="(max-width: 860px) 55vw, 340px" />
            </div>
            <div className="collage__stack">
              <MediaImage src="/wp-content/uploads/sbmaa-gallery-01.webp" alt="SBMAA members at a panel table during the founding Ijtemaa in 2015" />
              <MediaImage src="/wp-content/uploads/sbmaa-gallery-02.webp" alt="SBMAA members reviewing documents together at the founding Ijtemaa" />
            </div>
          </div>
          <div>
            <span className="eyebrow">About SBMAA</span>
            <h2 id="mission" className="split-heading split-heading--bar">
              Mission Of <strong>SBMAA</strong>
            </h2>
            <p>
              The mission of the Saifee Burhani Medical Association America is to leverage the experience, skill, and
              potential of medical professionals in the DawoodiBohra community, to achieve three aims:
            </p>
            {AIMS.map(([icon, title, text]) => {
              const Icon = ProgramIcons[icon];
              return (
                <div className="icon-feature" key={title}>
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

      <section className="section section--dark on-dark" aria-labelledby="history">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">Our Organization</span>
            <h2 id="history" className="split-heading split-heading--bar">
              Inaugural Ijtemaa <strong style={{ display: "block" }}>14th March 2015</strong>
            </h2>
            <p>
              The agenda of the SBMAA’s inaugural Ijtemaa on 14th March 2015 was to formally launch this organization,
              with Moula’s tus raza and dua mubarak.
            </p>
            <p>
              By embracing this mission, the members of the SBMAA hope to make a positive difference in the lives of
              mumineen and non-mumineen alike. As mumineen and as medical professionals, we are a uniquely capable and
              resourceful group that has vast potential to be a force for positive health in the lives of our families
              and neighbors. As always, our primary objective is the khushi and nazr of our beloved Aali Qadar Moula
              (tus), whose noorani inspiration is truly the essential force that drives us to employ our knowledge and
              skills for the greater good.
            </p>
            <p className="btn-row">
              <Link href="/officers/" className="btn btn--light">Meet Our Officers <Arrow /></Link>
              <Link href="/news-and-events/" className="btn btn--light">News and Events <Arrow /></Link>
            </p>
          </div>
          <MediaImage src="/wp-content/uploads/sbmaa-2024-cover.webp" alt="SBMAA members on stage at the MEDS 2024 conference in Los Angeles" sizes="(max-width: 860px) 100vw, 610px" />
        </div>
      </section>
      <PreFooter />
    </>
  );
}
