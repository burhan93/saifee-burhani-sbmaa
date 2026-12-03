import { INDEXABLE, SITE_URL } from "@/lib/site";

// Preview/unapproved builds disallow everything (and also send X-Robots-Tag: noindex).
export default function robots() {
  if (!INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
