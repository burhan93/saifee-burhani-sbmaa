import { pageMetadata } from "@/lib/seo";
import content from "@/content/pages";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import SmartLink from "@/components/SmartLink";
import { Arrow, ProgramIcons } from "@/components/Icons";

const PATH = "/important-links/";
export const metadata = pageMetadata(PATH);

const ICONS = ["directory", "mentor", "engage", "webinar", "conference"];

// Sections parsed from the preserved legacy page: h2 -> paragraph -> button.
export default function Page() {
  const cards = [];
  for (const b of content["important-links"].blocks) {
    if (b.t === "h") cards.push({ title: b.text, text: "", links: [] });
    else if (b.t === "p" && cards.length) cards[cards.length - 1].text = b.text;
    else if (b.t === "buttons" && cards.length) cards[cards.length - 1].links.push(...b.items);
  }
  return (
    <>
      <PageHero path={PATH} />
      <section className="section section--dark on-dark" aria-label="Directory, membership and conference links">
        <div className="container grid-3">
          {cards.map((c, i) => {
            const Icon = ProgramIcons[ICONS[i % ICONS.length]];
            return (
              <article className="program-card" key={c.title}>
                <Icon className="program-card__icon" />
                <h2 style={{ fontSize: "1.5rem" }}>{c.title}</h2>
                <p>{c.text}</p>
                {c.links.map((l) => (
                  <SmartLink key={l.href} href={l.href} className="btn btn--light">
                    {l.text} <Arrow />
                  </SmartLink>
                ))}
              </article>
            );
          })}
        </div>
      </section>
      <PreFooter />
    </>
  );
}
