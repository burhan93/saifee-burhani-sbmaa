import Link from "next/link";
import MediaImage from "./MediaImage";
import { Arrow } from "./Icons";

export const PAST_CONFERENCES = [
  { title: "SBMAA Annual Medical Conference 2024", place: "Los Angeles, CA", meta: "", img: "/wp-content/uploads/sbmaa-2024-cover.webp", href: "/sbmaa-annual-medical-conference-2024/", date: "2024-06-21" },
  { title: "SBMAA Annual Medical Conference 2023", place: "Dallas, TX", meta: "157 attendees", img: "/wp-content/uploads/sbmaa-annual-conference-cover.webp", href: "/sbmaa-annual-medical-conference-2023/", date: "2023-05-15" },
  { title: "SBMAA Annual Medical Conference 2022", place: "Chicago, IL", meta: "95 attendees", img: "/wp-content/uploads/annual-conference-2022.jpg", href: "/sbmaa-annual-medical-conference-2022/", date: "2022-10-15" },
];

export default function ConferenceCards({ items = PAST_CONFERENCES, headingLevel = 2, showDate = false }) {
  const H = `h${headingLevel}`;
  return (
    <div className="grid-3">
      {items.map((c) => (
        <article className="image-card" key={c.href}>
          <Link href={c.href} className="image-card__media" tabIndex={-1} aria-hidden="true">
            <MediaImage src={c.img} alt="" sizes="(max-width: 640px) 100vw, 400px" />
          </Link>
          <div className="image-card__body">
            <H>
              <Link href={c.href} style={{ color: "inherit", textDecoration: "none" }}>{c.title}</Link>
            </H>
            <p>
              <strong>{c.place}</strong>
              {c.meta && <> {c.meta}</>}
              {showDate && (
                <>
                  <br />
                  <time dateTime={c.date}>
                    {new Date(`${c.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}
                  </time>
                </>
              )}
            </p>
            <Link href={c.href} className="link-more">
              Read more<span className="visually-hidden"> about {c.title}</span> <Arrow />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
