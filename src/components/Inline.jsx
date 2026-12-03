import SmartLink from "./SmartLink";

// Renders the limited inline markup used by migrated content: [text](href) and **bold**.
// Plain e-mail addresses become mailto links.
const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|([A-Za-z0-9._%+-]+@sbmedical\.org)/g;

export default function Inline({ text }) {
  const out = [];
  let last = 0;
  let m;
  let k = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      const label = m[1].replace(/\.$/, "");
      out.push(<SmartLink key={k++} href={m[2]}>{label.includes("**") ? <Inline text={label} /> : label}</SmartLink>);
      if (m[1].endsWith(".")) out.push(".");
    } else if (m[3]) out.push(<strong key={k++}>{m[3].includes("[") ? <Inline text={m[3]} /> : m[3]}</strong>);
    else if (m[4]) out.push(<a key={k++} href={`mailto:${m[4]}`}>{m[4]}</a>);
    last = TOKEN.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
