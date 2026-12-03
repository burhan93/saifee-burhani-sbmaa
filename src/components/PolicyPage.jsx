import PageHero from "./PageHero";
import PreFooter from "./PreFooter";
import { getRoute } from "@/lib/routes";

/** Policy template. Drafts show a visible review banner until client/legal approval (docs/APPROVALS.md). */
export default function PolicyPage({ path, updated, children }) {
  const r = getRoute(path);
  return (
    <>
      <PageHero path={path} image="/wp-content/uploads/sbmaa-2024-conference-1298.jpg" />
      {r.draft && (
        <div className="draft-banner" role="note">
          <div className="container">
            <strong>Draft for client and legal review.</strong> This policy has not yet been approved by SBMAA and is
            published on the review site only. Items marked “Needs confirmation” must be verified before launch.
          </div>
        </div>
      )}
      <div className="section">
        <div className="container">
          <div className="prose">
            <p className="post-meta">
              Last updated: <time dateTime={updated}>{new Date(`${updated}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
              {r.draft && " (draft; effective date to be set on approval)"}
            </p>
            {children}
          </div>
        </div>
      </div>
      <PreFooter />
    </>
  );
}
