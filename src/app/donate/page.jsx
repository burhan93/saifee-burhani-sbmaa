import { pageMetadata } from "@/lib/seo";
import { ORG } from "@/lib/site";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import MediaImage from "@/components/MediaImage";

const PATH = "/donate/";
// Legacy page was noindex,nofollow — preserved (routes.js index:false) pending SEO decision.
export const metadata = pageMetadata(PATH);

export default function Page() {
  const a = ORG.mailingAddress;
  return (
    <>
      <PageHero path={PATH} />
      <section className="section" aria-labelledby="ways">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="prose">
            <h2 id="ways" className="split-heading split-heading--bar">
              Support <strong>SBMAA</strong>
            </h2>
            <p>
              Donations to SBMAA may be made by personal check, with “Saifee Burhani Medical Association America” as
              payee. Please write your E-jamaat number in the memo. Checks may be mailed to:
            </p>
            <h3>Saifee Burhani Medical Association America (SBMAA)</h3>
            <address style={{ fontStyle: "normal", marginBottom: "1em" }}>
              {a.street}, {a.city}, {a.region} {a.postalCode}
            </address>
            <p>
              Donations may also be made via wire transfer or zelle, using the information below. Please include your
              E-jamaat number in the memo.
            </p>
            <p className="notice">
              SBMAA is an independent 501(c)3 registered charitable organization. Qualifying donations are eligible for
              tax deductions (conference registration does not qualify). SBMAA commits to confidentiality in data
              regarding contributions.
            </p>
          </div>
          <figure className="figure">
            {/* Image published by SBMAA on the legacy page; its text content must be confirmed by the client. */}
            <MediaImage
              src="/wp-content/uploads/wiretransfer-details-1.webp"
              alt="SBMAA wire transfer and Zelle payment details. For a text version, email info@sbmedical.org."
              sizes="(max-width: 860px) 100vw, 610px"
            />
            <figcaption>
              Wire transfer and Zelle details. Need this in text form? Email{" "}
              <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
            </figcaption>
          </figure>
        </div>
      </section>
      <PreFooter />
    </>
  );
}
