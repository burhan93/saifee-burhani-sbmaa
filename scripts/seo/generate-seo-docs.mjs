// Regenerates docs/seo/URL-PLAN.csv, CONTENT-MAP.csv, INTERNAL-LINKS.csv and REDIRECT-MAP.csv
// from the route registry, the legacy SEO baseline and a running build.
// Usage: npx next build && npx next start -p 3000  (other shell)
//        node scripts/seo/generate-seo-docs.mjs http://localhost:3000
import fs from "node:fs";
import { ROUTES } from "../../src/lib/routes.js";

const BASE = process.argv[2] || "http://localhost:3000";
const PROD = "https://sbmedical.org";
const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const csv = (rows) => rows.map((r) => r.map(q).join(",")).join("\n") + "\n";

// Legacy baseline (crawled 2026-12 from https://sbmedical.org)
const lines = fs.readFileSync("docs/audit/legacy-seo-baseline.csv", "utf8").trim().split("\n");
const parse = (l) => { const out = []; let cur = "", inQ = false; for (const ch of l) { if (ch === '"') inQ = !inQ; else if (ch === "," && !inQ) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out; };
const head = parse(lines[0]);
const legacy = Object.fromEntries(lines.slice(1).map((l) => { const c = parse(l); return [c[0], Object.fromEntries(head.map((h, i) => [h, c[i]]))]; }));

const contentSource = (p) => {
  const slug = p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replace(/\//g, "__");
  const f = [`src/content/pages/${slug}.json`, `src/content/pages/${p.replace(/^\/|\/$/g, "").split("/").pop()}.json`].find((x) => fs.existsSync(x));
  return f || "component (src/app" + (p === "/" ? "/page.jsx" : p + "page.jsx") + ")";
};

// URL-PLAN
const plan = [["new_url", "legacy_url", "legacy_status", "action", "title_tag (template appends org name)", "h1", "meta_description", "description_source", "index", "in_xml_sitemap", "parent", "group", "status"]];
for (const r of ROUTES) {
  const L = legacy[r.path];
  const desc_src = r.path === "/" || r.legacyDescription ? "LEGACY (kept verbatim)" : r.draft || r.path === "/sitemap/" ? "NEW" : "PROPOSED (legacy had none)";
  plan.push([PROD + r.path, L ? PROD + r.path : "", L ? L.status : "n/a (new)", L ? "KEEP same URL" : "NEW page", r.title, r.h1 || r.title, r.description, desc_src, r.index === false ? "noindex (legacy was noindex)" : "index (when SITE_INDEXABLE=true)", r.index === false ? "no" : "yes", r.parent || (r.path === "/" ? "" : "/"), r.group, r.draft ? "DRAFT - NEEDS CONFIRMATION" : "PROPOSED - NEEDS CONFIRMATION"]);
}
fs.writeFileSync("docs/seo/URL-PLAN.csv", csv(plan));

// CONTENT-MAP
const cm = [["new_url", "legacy_url", "legacy_title", "legacy_h1", "legacy_content_chars", "content_source_in_repo", "legacy_capture", "migration_note", "status"]];
for (const r of ROUTES) {
  const L = legacy[r.path];
  const slug = r.path === "/" ? "home" : r.path.replace(/^\/|\/$/g, "").replace(/\//g, "__");
  const cap = fs.existsSync(`docs/audit/content/${slug}.md`) ? `docs/audit/content/${slug}.md` : "";
  const note = !L ? "New page (required by build standard)" : r.path === "/" ? "Copy migrated verbatim into design sections; section order follows approved design" : "Copy migrated verbatim; structural clean-up only (see docs/audit/CONTENT-CURATION.md)";
  cm.push([r.path, L ? r.path : "", L?.title || "", L?.h1 || "", L?.content_chars || "", contentSource(r.path), cap, note, r.draft ? "DRAFT - NEEDS LEGAL REVIEW" : "MIGRATED - NEEDS CLIENT CONFIRMATION"]);
}
for (const p of ["/home-v2/", "/home-v3/", "/author/sfbmasa/"]) cm.push(["(redirect)", p, legacy[p]?.title || "", legacy[p]?.h1 || "", legacy[p]?.content_chars || "", "", "", "Theme demo / author archive: not migrated; 301 per REDIRECT-MAP.csv", "PROPOSED - NEEDS CONFIRMATION"]);
fs.writeFileSync("docs/seo/CONTENT-MAP.csv", csv(cm));

// REDIRECT-MAP (mirrors next.config.mjs)
const rm = [["legacy_url", "target_url", "type", "hops", "reason", "verified_local", "status"]];
const red = [
  ["/home-v2/", "/", "WordPress theme demo homepage variant (duplicate of /); no corresponding page"],
  ["/home-v3/", "/", "WordPress theme demo homepage variant (duplicate of /); no corresponding page"],
  ["/author/sfbmasa/", "/category/past-events/", "Author archive listed the same 3 posts as the Past Events category"],
  ["/feed/", "/news-and-events/", "RSS feed retired; closest HTML equivalent"],
  ["/comments/feed/", "/news-and-events/", "Comments feed retired (no comments published)"],
  ["/category/past-events/feed/", "/category/past-events/", "Category feed retired -> its HTML archive"],
  ["/sbmaa-annual-medical-conference-2022/feed/", "/sbmaa-annual-medical-conference-2022/", "Post comment feed -> its post"],
  ["/sbmaa-annual-medical-conference-2023/feed/", "/sbmaa-annual-medical-conference-2023/", "Post comment feed -> its post"],
  ["/sbmaa-annual-medical-conference-2024/feed/", "/sbmaa-annual-medical-conference-2024/", "Post comment feed -> its post"],
];
for (const [from, to, why] of red) {
  const res = await fetch(BASE + from, { redirect: "manual" });
  const loc = (res.headers.get("location") || "").replace(BASE, "");
  rm.push([PROD + from, PROD + to, "301", "1", why, res.status === 301 && loc === to ? `PASSED (${res.status} -> ${loc})` : `FAILED (${res.status} -> ${loc})`, "PROPOSED - NEEDS CONFIRMATION"]);
}
for (const r of ROUTES) if (legacy[r.path]) rm.push([PROD + r.path, PROD + r.path, "none (URL preserved)", "0", "Same URL on new site", "", "PROPOSED - NEEDS CONFIRMATION"]);
fs.writeFileSync("docs/seo/REDIRECT-MAP.csv", csv(rm));

// INTERNAL-LINKS (from rendered HTML; header/footer links counted once as sitewide)
const il = [["source_url", "target_url", "anchor_text", "location", "target_status"]];
const status = {};
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const sitewide = new Set();
for (const r of ROUTES) {
  const html = await (await fetch(BASE + r.path)).text();
  const main = html.split(/<main[^>]*>/)[1]?.split("</main>")[0] || "";
  const chrome = html.replace(main, "");
  const grab = (frag) => [...frag.matchAll(/<a\b[^>]*href="(\/[^"#]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => [m[1].split("?")[0], strip(m[2])]);
  for (const [href, text] of grab(main)) {
    if (href.startsWith("/wp-content/")) continue;
    status[href] ??= (await fetch(BASE + href, { redirect: "manual" })).status;
    il.push([r.path, href, text, "content", status[href]]);
  }
  if (r.path === "/") for (const [href, text] of grab(chrome)) {
    const k = href + "|" + text; if (sitewide.has(k)) continue; sitewide.add(k);
    status[href] ??= (await fetch(BASE + href, { redirect: "manual" })).status;
    il.push(["(sitewide header/footer)", href, text, "navigation", status[href]]);
  }
}
fs.writeFileSync("docs/seo/INTERNAL-LINKS.csv", csv(il));
const broken = il.slice(1).filter((x) => x[4] !== 200);
console.log("URL-PLAN", plan.length - 1, "CONTENT-MAP", cm.length - 1, "REDIRECTS", rm.length - 1, "INTERNAL-LINKS", il.length - 1, "non-200 internal links:", broken.length, broken.slice(0, 5));
