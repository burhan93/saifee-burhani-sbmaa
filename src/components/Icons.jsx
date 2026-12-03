// Minimal inline icon set. All icons are decorative (aria-hidden); the surrounding
// control always carries an accessible name.
const base = { "aria-hidden": "true", focusable: "false" };
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };

export function Arrow(props) {
  return (
    <svg {...base} className="arrow" viewBox="0 0 22 10" {...props}>
      <path d="M0 5h20M16 1l4 4-4 4" {...stroke} />
    </svg>
  );
}

export function Chevron(props) {
  return (
    <svg {...base} viewBox="0 0 10 10" {...props}>
      <path d="M1.5 3.5 5 7l3.5-3.5" {...stroke} strokeWidth="1.8" />
    </svg>
  );
}

export function Mail(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" {...stroke} />
      <path d="m3.5 6 8.5 7 8.5-7" {...stroke} />
    </svg>
  );
}

export function Pin(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" {...stroke} />
      <circle cx="12" cy="9.5" r="2.5" {...stroke} />
    </svg>
  );
}

export function Heart(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" {...stroke} />
    </svg>
  );
}

export function Question(props) {
  return (
    <svg {...base} viewBox="0 0 34 34" {...props}>
      <circle cx="17" cy="17" r="15" {...stroke} />
      <path d="M13 13.2a4 4 0 1 1 5.6 3.7c-1 .5-1.6 1.3-1.6 2.4v1" {...stroke} />
      <circle cx="17" cy="24.6" r=".6" fill="currentColor" />
    </svg>
  );
}

export function Menu(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" {...stroke} strokeWidth="2" />
    </svg>
  );
}

export function Close(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <path d="M5 5l14 14M19 5 5 19" {...stroke} strokeWidth="2" />
    </svg>
  );
}

export function AccessibilityIcon(props) {
  return (
    <svg {...base} viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="4.5" r="2" fill="currentColor" />
      <path d="M4 8.5c2.6.8 5.3 1.2 8 1.2s5.4-.4 8-1.2M12 9.7V14m0 0-3.2 7M12 14l3.2 7" {...stroke} strokeWidth="2" />
    </svg>
  );
}

// Program icons (line style, matching the design's outlined icon treatment)
export const ProgramIcons = {
  mentor: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <circle cx="14" cy="12" r="5" {...stroke} />
      <circle cx="29" cy="16" r="4" {...stroke} />
      <path d="M5 34c0-5.5 4-9.5 9-9.5s9 4 9 9.5M22 34c.6-4.6 3.4-7.5 7-7.5 3.8 0 6.5 3 7 7.5" {...stroke} />
    </svg>
  ),
  scholarship: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <path d="M3 16 21 8l18 8-18 8L3 16Z" {...stroke} />
      <path d="M10 19.5V28c3 3 7 4.5 11 4.5S29 31 32 28v-8.5M38 16v10" {...stroke} />
    </svg>
  ),
  conference: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <rect x="5" y="7" width="32" height="20" rx="1.5" {...stroke} />
      <path d="M21 27v6M13 35h16M11 21l6-6 5 4 7-7" {...stroke} />
    </svg>
  ),
  webinar: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <rect x="4" y="8" width="34" height="23" rx="2" {...stroke} />
      <path d="m18 15 8 4.5-8 4.5v-9ZM14 36h14" {...stroke} />
    </svg>
  ),
  directory: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <rect x="8" y="5" width="26" height="32" rx="2" {...stroke} />
      <circle cx="21" cy="16" r="4" {...stroke} />
      <path d="M14 29c.8-4 3.6-6.5 7-6.5s6.2 2.5 7 6.5M4 12h4M4 21h4M4 30h4" {...stroke} />
    </svg>
  ),
  opinion: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <path d="M6 9h22v15H15l-6 5v-5H6V9Z" {...stroke} />
      <path d="M31 15h5v14h-3v5l-6-5h-9v-2" {...stroke} />
      <path d="M17 13v7M13.5 16.5h7" {...stroke} />
    </svg>
  ),
  engage: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <path d="M21 36s-12-7.4-12-16a6.9 6.9 0 0 1 12-4.4A6.9 6.9 0 0 1 33 20c0 8.6-12 16-12 16Z" {...stroke} />
      <path d="M15 21h4l2-4 3 7 2-3h3" {...stroke} />
    </svg>
  ),
  collab: (p) => (
    <svg {...base} viewBox="0 0 42 42" {...p}>
      <circle cx="12" cy="14" r="5" {...stroke} />
      <circle cx="30" cy="14" r="5" {...stroke} />
      <circle cx="21" cy="29" r="5" {...stroke} />
      <path d="M16 18l3 6M26 18l-3 6M17 14h8" {...stroke} />
    </svg>
  ),
};

export function SocialIcon({ name }) {
  const paths = {
    facebook: "M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H7.6V13h2.7v8h3.2Z",
    instagram: "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.1c-.1-1.5-.4-2.8-1.5-3.9S17.1 2.8 15.6 2.7C14.1 2.6 9.9 2.6 8.4 2.7 6.9 2.8 5.6 3.1 4.5 4.2S3 6.6 3 8.1c-.1 1.5-.1 5.7 0 7.2.1 1.5.4 2.8 1.5 3.9s2.4 1.4 3.9 1.5c1.5.1 5.7.1 7.2 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.5.1-5.7 0-7.2Zm-2 9.1a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.3.4s-4.1.1-5.3-.4A3 3 0 0 1 5 17.2c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.3A3 3 0 0 1 6.7 5c1.2-.5 4-.4 5.3-.4s4.1-.1 5.3.4A3 3 0 0 1 19 6.6c.5 1.2.4 4 .4 5.3s.1 4.1-.4 5.3Z",
    linkedin: "M6.9 20H3.6V9.3h3.3V20ZM5.2 7.8a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM20.4 20h-3.3v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20h-3.3V9.3h3.2v1.5c.4-.8 1.5-1.7 3.1-1.7 3.3 0 4 2.2 4 5V20Z",
    youtube: "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z",
  };
  return (
    <svg {...base} viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  );
}
