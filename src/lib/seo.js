import { getRoute } from "./routes";
import { INDEXABLE, ORG, SITE_URL } from "./site";

export const absUrl = (path = "/") => `${SITE_URL}${path}`;

const DEFAULT_OG_IMAGE = "/wp-content/uploads/why-join-sbmaa-cover.webp";

/** Next.js Metadata for a registered route. Canonicals always use the production domain. */
export function pageMetadata(path, { image } = {}) {
  const r = getRoute(path);
  const indexable = INDEXABLE && r.index !== false;
  const title = r.absoluteTitle ? { absolute: r.title } : r.title;
  const ogImage = image || DEFAULT_OG_IMAGE;
  return {
    title,
    description: r.description,
    alternates: { canonical: absUrl(path) },
    robots: indexable
      ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
      : { index: false, follow: r.index === false ? false : true },
    openGraph: {
      type: r.type === "post" ? "article" : "website",
      siteName: ORG.name,
      locale: "en_US",
      url: absUrl(path),
      title: r.absoluteTitle ? r.title : `${r.title} - ${ORG.name}`,
      description: r.description,
      images: [{ url: ogImage }],
    },
    twitter: { card: "summary_large_image" },
  };
}
