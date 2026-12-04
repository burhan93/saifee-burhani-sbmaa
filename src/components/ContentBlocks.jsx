import Embed from "./Embed";
import Inline from "./Inline";
import SmartLink from "./SmartLink";
import MediaImage from "./MediaImage";
import { Arrow } from "./Icons";
import Lightbox from "./Lightbox";

const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif)$/i;

/**
 * Renders migrated legacy content blocks inside the approved design's typography.
 * Heading levels are normalized so the page keeps one H1 (in the page hero) and the
 * outline never skips a level (legacy Divi pages jumped h1 -> h4/h5).
 */
function normalizeHeadings(blocks, start = 2) {
  const stack = []; // legacy levels currently open
  return blocks.map((b) => {
    if (b.t !== "h") return b;
    while (stack.length && stack[stack.length - 1] >= b.level) stack.pop();
    stack.push(b.level);
    return { ...b, level: Math.min(6, start + stack.length - 1) };
  });
}

function stripMd(t) {
  return t.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export default function ContentBlocks({ blocks, embedTitles = {}, startLevel = 2, lightbox = false }) {
  const list = normalizeHeadings(blocks, startLevel);
  let lastHeading = "";
  let embedCount = 0;
  // Galleries always open in the lightbox; single figures only where the page opts in.
  const hasLightbox =
    blocks.some((b) => b.t === "gallery" && b.items.some((it) => IMAGE_FILE.test(it.href || it.src))) ||
    (lightbox && blocks.some((b) => b.t === "img"));
  return (
    <div className="prose prose--wide">
      {list.map((b, i) => {
        switch (b.t) {
          case "h": {
            const H = `h${b.level}`;
            lastHeading = stripMd(b.text);
            return (
              <H key={i}>
                <Inline text={b.text} />
              </H>
            );
          }
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "time":
            return (
              <p key={i} className="session-time">
                {b.text}
              </p>
            );
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Inline text={it} />
                  </li>
                ))}
              </ul>
            );
          case "buttons":
            return (
              <p key={i} className="btn-row">
                {b.items.map((it, j) => (
                  <SmartLink key={j} href={it.href} className={`btn${j === 0 ? " btn--solid" : ""}`}>
                    {/^https?:\/\//.test(it.text) ? it.text.replace(/^https?:\/\//, "") : it.text}
                    <Arrow />
                  </SmartLink>
                ))}
              </p>
            );
          case "img":
            return (
              <figure key={i} className="figure">
                {lightbox ? (
                  <a href={b.src} className="zoomable" data-lightbox="page-images" data-caption={b.alt}>
                    <MediaImage src={b.src} alt={b.alt} sizes="(max-width: 1310px) 100vw, 1270px" />
                    <span className="visually-hidden"> (view full size)</span>
                  </a>
                ) : (
                  <MediaImage src={b.src} alt={b.alt} sizes="(max-width: 1310px) 100vw, 1270px" />
                )}
              </figure>
            );
          case "gallery":
            return (
              <ul key={i} className="gallery" aria-label={lastHeading ? `${lastHeading} photo gallery` : "Photo gallery"}>
                {b.items.map((it, j) => {
                  const href = it.href || it.src;
                  const alt = `${it.alt}${b.items.length > 1 ? ` — photo ${j + 1}` : ""}`;
                  return (
                    <li key={j}>
                      {IMAGE_FILE.test(href) ? (
                        <a href={href} className="zoomable" data-lightbox={`gallery-${i}`} data-caption={alt}>
                          <MediaImage src={it.src} alt={alt} sizes="(max-width: 640px) 100vw, 300px" />
                          <span className="visually-hidden"> (view full size)</span>
                        </a>
                      ) : (
                        <SmartLink href={href}>
                          <MediaImage src={it.src} alt={alt} sizes="(max-width: 640px) 100vw, 300px" />
                        </SmartLink>
                      )}
                    </li>
                  );
                })}
              </ul>
            );
          case "embed": {
            embedCount += 1;
            const title = embedTitles[embedCount - 1] || lastHeading || "Embedded content";
            return <Embed key={i} kind={b.kind} src={b.src} title={title} />;
          }
          default:
            return null;
        }
      })}
      {hasLightbox && <Lightbox />}
    </div>
  );
}
