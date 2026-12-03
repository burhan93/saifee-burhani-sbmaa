import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import Embed from "@/components/Embed";

const PATH = "/abstract/";
export const metadata = pageMetadata(PATH);

// Legacy page embedded Jotform form 251968370973067 via script; preserved as a click-to-load iframe.
export default function Page() {
  return (
    <>
      <PageHero path={PATH} />
      <div className="section">
        <div className="container prose prose--wide">
          <Embed kind="form" src="https://form.jotform.com/251968370973067" title="SBMAA abstract submission form" />
        </div>
      </div>
      <PreFooter />
    </>
  );
}
