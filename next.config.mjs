// @ts-check
const INDEXABLE = process.env.SITE_INDEXABLE === "true" &&
  // Belt and braces: a Vercel Preview/Development deployment is never indexable, even if the
  // variable was set for all environments by mistake. (VERCEL_ENV is unset outside Vercel.)
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
const isDev = process.env.NODE_ENV === "development";

// Static CSP (no nonce) so every page stays statically generated. Next.js inlines its
// bootstrap scripts, which requires 'unsafe-inline' for script-src; see docs/verification/SECURITY.md.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
  // Click-to-load embeds only (YouTube no-cookie, Vimeo livestream, Google Maps, Jotform forms)
  "frame-src https://www.youtube-nocookie.com https://vimeo.com https://player.vimeo.com https://www.google.com https://form.jotform.com https://pci.jotform.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true, // matches the legacy WordPress URL convention (every indexed URL ends in "/")
  poweredByHeader: false,
  reactStrictMode: true,
  // qualities: 75 = default; 90 = home page photography (client asked for crisper photos).
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90], minimumCacheTTL: 2678400 },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Preview / unapproved deployments are never indexable. Production opts in with SITE_INDEXABLE=true.
      ...(INDEXABLE ? [] : [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }] }]),
      { source: "/wp-content/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
  // One-hop permanent redirects for legacy URLs with no preserved page (docs/seo/REDIRECT-MAP.csv).
  async redirects() {
    return [
      { source: "/home-v2/", destination: "/", statusCode: 301 },
      { source: "/home-v3/", destination: "/", statusCode: 301 },
      { source: "/author/sfbmasa/", destination: "/category/past-events/", statusCode: 301 },
      { source: "/feed/", destination: "/news-and-events/", statusCode: 301 },
      { source: "/comments/feed/", destination: "/news-and-events/", statusCode: 301 },
      { source: "/category/past-events/feed/", destination: "/category/past-events/", statusCode: 301 },
      { source: "/sbmaa-annual-medical-conference-:year(\\d{4})/feed/", destination: "/sbmaa-annual-medical-conference-:year/", statusCode: 301 },
    ];
  },
};

export default nextConfig;
