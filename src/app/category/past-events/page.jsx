import { pageMetadata } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import ConferenceCards from "@/components/ConferenceCards";

const PATH = "/category/past-events/";
export const metadata = pageMetadata(PATH);

// Preserved legacy category archive (3 posts). /author/sfbmasa/ 301-redirects here.
export default function Page() {
  return (
    <>
      <PageHero path={PATH} />
      <section className="section" aria-labelledby="posts">
        <div className="container">
          <h2 id="posts" className="visually-hidden">Posts in Past Events</h2>
          <ConferenceCards headingLevel={3} showDate />
        </div>
      </section>
      <PreFooter />
    </>
  );
}
