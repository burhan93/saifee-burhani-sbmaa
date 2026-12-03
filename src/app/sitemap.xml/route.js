import { ROUTES } from "@/lib/routes";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Indexable routes only (noindex pages such as /donate/ are excluded). Production-domain URLs only.
export function GET() {
  const urls = ROUTES.filter((r) => r.index !== false)
    .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc>${r.priority ? `<priority>${r.priority.toFixed(1)}</priority>` : ""}</url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
