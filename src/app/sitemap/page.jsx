import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ROUTES } from "@/lib/routes";
import { ORG } from "@/lib/site";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import SmartLink from "@/components/SmartLink";

const PATH = "/sitemap/";
export const metadata = pageMetadata(PATH);

const GROUPS = ["SBMAA", "What We Do", "Conferences", "Members", "Policies"];

export default function Page() {
  return (
    <>
      <PageHero path={PATH} />
      <div className="section">
        <div className="container sitemap-cols">
          {GROUPS.map((g) => (
            <section key={g} aria-labelledby={`sm-${g.replace(/\W/g, "")}`}>
              <h2 id={`sm-${g.replace(/\W/g, "")}`}>{g}</h2>
              <ul>
                {ROUTES.filter((r) => r.group === g).map((r) => (
                  <li key={r.path}>
                    <Link href={r.path}>{r.path === "/" ? "Home" : r.h1 || r.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section aria-labelledby="sm-external">
            <h2 id="sm-external">SBMAA Services</h2>
            <ul>
              <li><SmartLink href={ORG.external.directory}>SBMAA Directory</SmartLink></li>
              <li><SmartLink href={ORG.external.sos}>Second Opinion Service</SmartLink></li>
              <li><SmartLink href={ORG.external.youtube}>SBMAA YouTube Channel</SmartLink></li>
            </ul>
          </section>
        </div>
      </div>
      <PreFooter />
    </>
  );
}
