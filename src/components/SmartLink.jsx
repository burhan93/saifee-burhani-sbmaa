import Link from "next/link";

const isExternal = (href = "") => /^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:");
const isFile = (href = "") => /\.(pdf|docx?|webp|jpe?g|png)$/i.test(href);

/**
 * Internal links use next/link. External http(s) links open in a new tab with
 * rel="noopener noreferrer" and an announced "(opens in a new tab)" hint.
 */
export default function SmartLink({ href = "", children, className, newTab, ...rest }) {
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return <a href={href} className={className} {...rest}>{children}</a>;
  }
  if (isExternal(href) || isFile(href) || newTab) {
    const blank = newTab !== false;
    return (
      <a href={href} className={className} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {children}
        {blank && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    );
  }
  return <Link href={href} className={className} {...rest}>{children}</Link>;
}
