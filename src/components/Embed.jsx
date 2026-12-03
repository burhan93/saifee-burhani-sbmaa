"use client";

import { useState } from "react";

const PROVIDERS = {
  youtube: { name: "YouTube", verb: "Play video" },
  vimeo: { name: "Vimeo", verb: "Load livestream" },
  map: { name: "Google Maps", verb: "Load map" },
  form: { name: "Jotform", verb: "Load form" },
  other: { name: "a third-party provider", verb: "Load content" },
};

function normalize(kind, src) {
  if (kind === "youtube") return src.replace("www.youtube.com/embed", "www.youtube-nocookie.com/embed");
  return src;
}

function directLink(kind, src) {
  if (kind === "youtube") {
    const list = src.match(/list=([\w-]+)/);
    if (list) return `https://www.youtube.com/playlist?list=${list[1]}`;
    const id = src.match(/embed\/([\w-]+)/);
    return id ? `https://www.youtube.com/watch?v=${id[1]}` : src;
  }
  if (kind === "form") return src.replace("/jsform/", "/");
  return src;
}

/**
 * Click-to-load facade: no request reaches the third party until the visitor chooses to load it.
 */
export default function Embed({ kind = "other", src, title, link }) {
  const [loaded, setLoaded] = useState(false);
  const p = PROVIDERS[kind] || PROVIDERS.other;
  const href = link || directLink(kind, src);
  const cls = `embed${kind === "form" ? " embed--form" : kind === "map" ? " embed--map" : ""}${loaded ? " is-loaded" : ""}`;
  if (loaded) {
    return (
      <div className={cls}>
        <iframe
          src={normalize(kind, src)}
          title={title}
          loading="lazy"
          allow={kind === "form" ? undefined : "autoplay; fullscreen; picture-in-picture; encrypted-media"}
          allowFullScreen={kind !== "form"}
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }
  return (
    <div className={cls}>
      <div className="embed__inner">
        <p className="embed__title">{title}</p>
        <p>
          This content is provided by {p.name}. Loading it connects your browser to {p.name}, which may set its own
          cookies under its privacy policy.
        </p>
        <p style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" className="btn btn--light" onClick={() => setLoaded(true)}>
            {p.verb}
            <span className="visually-hidden">: {title}</span>
          </button>
        </p>
        <p>
          <a href={href} target="_blank" rel="noopener noreferrer">
            Open on {p.name}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </div>
  );
}
