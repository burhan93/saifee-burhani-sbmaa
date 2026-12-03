import Link from "next/link";
import { Arrow } from "@/components/Icons";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <h1 id="page-title">Page Not Found</h1>
        </div>
      </section>
      <div className="section not-found">
        <div className="container">
          <p className="big" aria-hidden="true">404</p>
          <p className="lead">Sorry, we couldn’t find that page. It may have moved or no longer exists.</p>
          <p className="btn-row" style={{ justifyContent: "center" }}>
            <Link href="/" className="btn btn--solid">Go to the homepage <Arrow /></Link>
            <Link href="/sitemap/" className="btn">View the sitemap <Arrow /></Link>
            <Link href="/contact-us/" className="btn">Contact Us <Arrow /></Link>
          </p>
        </div>
      </div>
    </>
  );
}
