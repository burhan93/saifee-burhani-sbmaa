import Link from "next/link";
import { breadcrumbTrail, getRoute } from "@/lib/routes";
import { absUrl } from "@/lib/seo";
import JsonLd from "./JsonLd";
import MediaImage from "./MediaImage";

const DEFAULT_BG = "/wp-content/uploads/sbmaa-2024-conference-1484.jpg";

/** Design inner-page header: image band, centered H1 and breadcrumb trail (+ BreadcrumbList). */
export default function PageHero({ path, title, image = DEFAULT_BG }) {
  const r = getRoute(path);
  const h1 = title || r.h1 || r.title;
  const trail = breadcrumbTrail(path);
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero__bg">
        <MediaImage src={image} alt="" fill priority sizes="100vw" />
      </div>
      <div className="container">
        <h1 id="page-title">{h1}</h1>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            {trail.map((c, i) => (
              <li key={c.path}>
                {i < trail.length - 1 ? (
                  <Link href={c.path}>{c.name}</Link>
                ) : (
                  <span aria-current="page">{c.path === path ? h1 : c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.path === path ? h1 : c.name,
            item: absUrl(c.path),
          })),
        }}
      />
    </section>
  );
}
