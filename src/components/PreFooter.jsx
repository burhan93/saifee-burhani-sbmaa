import Link from "next/link";
import { ORG } from "@/lib/site";
import { Arrow } from "./Icons";

// Design: "Are You Looking For ... Just Call Us" boxed CTA overlapping the footer.
export default function PreFooter() {
  return (
    <aside className="prefooter" aria-labelledby="prefooter-title">
      <div className="container">
        <div className="prefooter__box" data-reveal="up">
          <div>
            <h2 id="prefooter-title">
              Support The Work Of <strong>SBMAA</strong>
            </h2>
            <p>
              {ORG.nonprofitStatus} Questions? Email us at <a href={`mailto:${ORG.email}`}>{ORG.email}</a>.
            </p>
          </div>
          <Link href="/donate/" className="btn btn--light">
            Donate <Arrow />
          </Link>
        </div>
      </div>
    </aside>
  );
}
