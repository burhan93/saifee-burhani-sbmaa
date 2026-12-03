import { pageMetadata, absUrl } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import content from "@/content/pages";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";
import MediaImage from "@/components/MediaImage";
import JsonLd from "@/components/JsonLd";
import Inline from "@/components/Inline";

const PATH = "/officers/";
export const metadata = pageMetadata(PATH);

// Officers are read from the preserved legacy content: image -> name heading -> role -> bio paragraphs.
function parseOfficers(blocks) {
  const out = [];
  let cur = null;
  for (const b of blocks) {
    if (b.t === "img") {
      cur = { photo: b.src, name: "", role: "", bio: [] };
      out.push(cur);
    } else if (cur && b.t === "h" && !cur.name) cur.name = b.text;
    else if (cur && b.t === "p" && !cur.role) cur.role = b.text;
    else if (cur && b.t === "p") cur.bio.push(b.text);
  }
  return out;
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Page() {
  const officers = parseOfficers(content.officers.blocks);
  return (
    <>
      <PageHero path={PATH} />
      <section className="section" aria-labelledby="team">
        <div className="container">
          <div className="center" style={{ marginBottom: 46 }}>
            <span className="eyebrow">Leadership</span>
            <h2 id="team" className="split-heading">
              SBMAA Core <strong>Team Members</strong>
            </h2>
          </div>
          <ul className="grid-4" style={{ listStyle: "none", padding: 0, margin: "0 0 70px" }}>
            {officers.map((o) => (
              <li key={o.name} className="team-card">
                <MediaImage src={o.photo} alt={`Portrait of ${o.name}`} />
                <div className="team-card__body">
                  <h3>
                    <a href={`#${slug(o.name)}`} style={{ color: "inherit", textDecoration: "none" }}>{o.name}</a>
                  </h3>
                  <p>{o.role}</p>
                </div>
              </li>
            ))}
          </ul>
          <h2 className="split-heading split-heading--bar">
            Officer <strong>Profiles</strong>
          </h2>
          <div className="officer-list">
            {officers.map((o) => (
              <article className="officer" id={slug(o.name)} key={o.name} aria-labelledby={`${slug(o.name)}-name`}>
                <MediaImage src={o.photo} alt="" className="officer__photo" />
                <div>
                  <h3 id={`${slug(o.name)}-name`}>{o.name}</h3>
                  <p className="officer__role">{o.role}</p>
                  {o.bio.map((p, i) => (
                    <p key={i}>
                      <Inline text={p} />
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "SBMAA Core Team Members",
          url: absUrl(PATH),
          itemListElement: officers.map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Person",
              name: o.name,
              jobTitle: o.role.replace(/\s*\(.*\)$/, ""),
              image: `${SITE_URL}${o.photo}`,
              memberOf: { "@id": `${SITE_URL}/#organization` },
            },
          })),
        }}
      />
      <PreFooter />
    </>
  );
}
