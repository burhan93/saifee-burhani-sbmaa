import { pageMetadata } from "@/lib/seo";
import content from "@/content/pages";
import PageHero from "@/components/PageHero";
import PreFooter from "@/components/PreFooter";

const PATH = "/testimonials/";
export const metadata = pageMetadata(PATH);

// Anonymous attendee comments, preserved verbatim from the legacy page. No ratings/review schema (none verified).
export default function Page() {
  const blocks = content.testimonials.blocks;
  const heading = blocks.find((b) => b.t === "h")?.text;
  const quotes = blocks.filter((b) => b.t === "p").map((b) => b.text);
  return (
    <>
      <PageHero path={PATH} image="/wp-content/uploads/sbmaa-2024-conference-1179.jpg" />
      <section className="section section--soft" aria-labelledby="appreciation">
        <div className="container">
          <div className="center" style={{ marginBottom: 46 }}>
            <span className="eyebrow">Testimonials</span>
            <h2 id="appreciation" className="split-heading" style={{ maxWidth: 900, margin: "0 auto 28px" }}>
              {heading}
            </h2>
          </div>
          <ul className="quote-grid">
            {quotes.map((q, i) => (
              <li key={i} className="testimonial-card quote-card">
                <blockquote className="quote">
                  <p>“{q}”</p>
                </blockquote>
                <p className="quote-card__by">SBMAA 2026 Conference attendee</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PreFooter />
    </>
  );
}
