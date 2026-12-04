import content from "@/content/pages";
import { getRoute } from "@/lib/routes";
import ContentBlocks from "./ContentBlocks";
import PageHero from "./PageHero";
import PreFooter from "./PreFooter";

/** Inner page built from preserved legacy content, rendered in the approved design template. */
export default function LegacyPage({ path, id, heroImage, embedTitles, before, after, aside, lightbox = false }) {
  const r = getRoute(path);
  const page = content[id];
  if (!page) throw new Error(`Missing content: ${id}`);
  return (
    <>
      <PageHero path={path} image={heroImage} />
      <div className="section">
        <div className={`container${aside ? " layout-sidebar" : ""}`}>
          <div>
            {before}
            <ContentBlocks blocks={page.blocks} embedTitles={embedTitles} lightbox={lightbox} />
            {after}
          </div>
          {aside && <aside aria-label={`More about ${r.h1 || r.title}`}>{aside}</aside>}
        </div>
      </div>
      <PreFooter />
    </>
  );
}
