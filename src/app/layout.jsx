import { Open_Sans, Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConsentManager from "@/components/ConsentManager";
import A11yWidget from "@/components/A11yWidget";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import { INDEXABLE, ORG, SITE_URL } from "@/lib/site";

// Design typography: Roboto (headings, 300/800 split) + Open Sans (body). Self-hosted by next/font.
const roboto = Roboto({ subsets: ["latin"], weight: ["300", "400", "500", "600", "800"], display: "swap", variable: "--font-roboto" });
const openSans = Open_Sans({ subsets: ["latin"], display: "swap", variable: "--font-open-sans" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: ORG.name, template: `%s - ${ORG.name}` },
  description: ORG.description,
  applicationName: ORG.name,
  icons: {
    icon: [{ url: "/wp-content/themes/sbmaa/images/logo/sbmaa-site-icon.png", sizes: "512x512", type: "image/png" }],
    apple: "/wp-content/themes/sbmaa/images/logo/sbmaa-site-icon.png",
  },
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: "#29313c", width: "device-width", initialScale: 1 };

// Google Consent Mode v2: everything optional denied by default, set before any tag can load.
// Also restores stored consent + accessibility preferences before first paint.
const BOOT = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var c=JSON.parse(localStorage.getItem('sbmaa-consent-v1')||'null');if(c){var g=navigator.globalPrivacyControl===true;var a=c.advertising&&!g;gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:a?'granted':'denied',ad_user_data:a?'granted':'denied',ad_personalization:a?'granted':'denied'});}}catch(e){}
try{var s=JSON.parse(localStorage.getItem('sbmaa-a11y-v1')||'null');if(s){var d=document.documentElement;d.style.setProperty('--a11y-scale',String(s.scale||1));['contrast','links','motion','spacing'].forEach(function(k){if(s[k])d.classList.add('a11y-'+k);});}}catch(e){}
try{var de=document.documentElement;if(location.pathname==='/'&&!de.classList.contains('a11y-motion')&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))de.classList.add('js-reveal');}catch(e){}
`;

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${SITE_URL}/#organization`,
      name: ORG.name,
      alternateName: ORG.shortName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/wp-content/themes/sbmaa/images/logo/sbmaa-header-logo.png`,
      description: ORG.description,
      email: ORG.email,
      foundingDate: ORG.foundingDate,
      nonprofitStatus: "https://schema.org/Nonprofit501c3",
      sameAs: ORG.social.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: ORG.name,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }) {
  // Analytics only ever loads on the approved, indexable production deployment with a supplied ID.
  const gaId = process.env.NEXT_PUBLIC_GA4_ID || "";
  const trackingEnabled = INDEXABLE && process.env.VERCEL_ENV !== "preview" && !!gaId;
  return (
    <html lang="en-US" className={`${roboto.variable} ${openSans.variable}`} suppressHydrationWarning>
      <head>
        <script id="consent-boot" dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to main content</a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <ConsentManager gaId={gaId} trackingEnabled={trackingEnabled} />
        <A11yWidget />
        <BackToTop />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
