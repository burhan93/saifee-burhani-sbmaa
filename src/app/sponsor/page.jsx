import { pageMetadata } from "@/lib/seo";
import content from "@/content/pages";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import Inline from "@/components/Inline";
import InquiryForm from "@/components/InquiryForm";

const PATH = "/sponsor/";
export const metadata = pageMetadata(PATH);

// Tiers parsed from the preserved legacy page: h3 tier -> price paragraph -> benefits list.
function parse(blocks) {
  const intro = [];
  const tiers = [];
  const general = { title: "", days: [] };
  let cur = null;
  let inGeneral = false;
  for (const b of blocks) {
    if (b.t === "h" && b.level === 3) {
      inGeneral = /General/.test(b.text);
      if (inGeneral) general.title = b.text;
      else tiers.push((cur = { name: b.text, price: "", items: [] }));
      continue;
    }
    if (inGeneral && b.t === "h") {
      general.days.push((cur = { name: b.text, price: "", items: [], notes: [] }));
      continue;
    }
    if (!cur) {
      if (b.t === "p") intro.push(b.text);
      continue;
    }
    if (b.t === "p" && /^\**\$/.test(b.text) && !cur.price) cur.price = b.text.replace(/\*/g, "");
    else if (b.t === "ul") cur.items.push(...b.items);
    else if (b.t === "p" && cur.notes) cur.notes.push(b.text);
  }
  return { intro, tiers, general };
}

function Tier({ t, featured, level = 3 }) {
  const H = `h${level}`;
  return (
    <article className={`price-card${featured ? " price-card--featured" : ""}`}>
      <H>{t.name}</H>
      <p className="price-card__price">{t.price}</p>
      <ul>
        {t.items.map((it, i) => (
          <li key={i}>
            <Inline text={it} />
          </li>
        ))}
      </ul>
      {t.notes?.map((n, i) => (
        <p className="price-card__note" key={i}>{n}</p>
      ))}
    </article>
  );
}

export default function Page() {
  const { intro, tiers, general } = parse(content.sponsor.blocks);
  return (
    <>
      <PageHero path={PATH} image="/wp-content/uploads/hyatt-regency-cover.webp" />
      <section className="section" aria-labelledby="tiers">
        <div className="container">
          <div className="center" style={{ maxWidth: 900, margin: "0 auto 46px" }}>
            <span className="eyebrow">Sponsorship</span>
            <h2 id="tiers" className="split-heading">
              Sponsorship <strong>Tiers</strong>
            </h2>
            {intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="grid-4">
            {tiers.map((t) => (
              <Tier key={t.name} t={t} featured={/Platinum/.test(t.name)} />
            ))}
          </div>
          <h2 className="split-heading split-heading--bar" style={{ marginTop: 70 }}>
            {general.title.replace(" Sponsor", "")} <strong>Sponsor</strong>
          </h2>
          <div className="grid-2" style={{ alignItems: "stretch" }}>
            {general.days.map((t) => (
              <Tier key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section--soft" aria-labelledby="sponsor-form">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="testimonial-card" style={{ margin: 0 }}>
            <span className="eyebrow">Become a Sponsor</span>
            <h2 id="sponsor-form" className="split-heading split-heading--bar">
              Sponsorship <strong>Inquiry</strong>
            </h2>
            <p>Fill out the form below &amp; our team will contact you.</p>
            <InquiryForm variant="sponsor" />
          </div>
        </div>
      </section>
      <PreFooter />
    </>
  );
}
