import Link from "next/link";
import { getRoute } from "@/lib/routes";
import { absUrl } from "@/lib/seo";
import { ORG, SITE_URL } from "@/lib/site";
import JsonLd from "./JsonLd";

const fmt = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Post date + category, with BlogPosting schema (organization as author and publisher). */
export default function PostMeta({ path, page }) {
  const r = getRoute(path);
  const img = page.legacy?.og_image?.replace(/^https?:\/\/sbmedical\.org/, "");
  return (
    <>
      <p className="post-meta">
        Published <time dateTime={page.datePublished}>{fmt(page.datePublished)}</time> in{" "}
        <Link href="/category/past-events/">Past Events</Link>
      </p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: r.title,
          description: r.description,
          datePublished: page.datePublished,
          mainEntityOfPage: absUrl(path),
          ...(img ? { image: `${SITE_URL}${img}` } : {}),
          author: { "@type": "Organization", name: ORG.name, url: `${SITE_URL}/` },
          publisher: { "@id": `${SITE_URL}/#organization` },
        }}
      />
    </>
  );
}
