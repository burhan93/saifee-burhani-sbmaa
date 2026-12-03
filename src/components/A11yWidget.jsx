"use client";

import { useEffect, useRef, useState } from "react";
import { AccessibilityIcon, Close } from "./Icons";

export const A11Y_KEY = "sbmaa-a11y-v1";
const DEFAULTS = { scale: 1, contrast: false, links: false, motion: false, spacing: false };
const FLAGS = [
  ["contrast", "High contrast"],
  ["links", "Highlight links"],
  ["motion", "Reduce motion"],
  ["spacing", "Increase text spacing"],
];

export function applyA11y(s) {
  const el = document.documentElement;
  el.style.setProperty("--a11y-scale", String(s.scale));
  for (const [k] of FLAGS) el.classList.toggle(`a11y-${k}`, !!s[k]);
}

/** Lightweight accessibility preferences. Not a substitute for accessible markup. */
export default function A11yWidget() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState(DEFAULTS);
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(A11Y_KEY) || "null");
      if (stored) setS({ ...DEFAULTS, ...stored });
    } catch {}
  }, []);

  useEffect(() => {
    applyA11y(s);
    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(s));
    } catch {}
  }, [s]);

  useEffect(() => {
    if (!open) return;
    panelRef.current?.querySelector("button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const scale = (d) => setS((v) => ({ ...v, scale: Math.min(1.5, Math.max(0.9, Math.round((v.scale + d) * 10) / 10)) }));

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="a11y-toggle"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <Close /> : <AccessibilityIcon />}
        <span className="visually-hidden">Accessibility options</span>
      </button>
      {open && (
        <section id="a11y-panel" ref={panelRef} className="a11y-panel" aria-labelledby="a11y-title">
          <h2 id="a11y-title">Accessibility options</h2>
          <ul>
            <li className="a11y-row">
              <button type="button" onClick={() => scale(-0.1)} aria-label="Decrease text size">A−</button>
              <button type="button" onClick={() => scale(0.1)} aria-label="Increase text size">A+</button>
            </li>
            {FLAGS.map(([k, label]) => (
              <li key={k}>
                <button type="button" aria-pressed={!!s[k]} onClick={() => setS((v) => ({ ...v, [k]: !v[k] }))}>
                  {label}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setS(DEFAULTS)}>Reset</button>
            </li>
          </ul>
          <p style={{ fontSize: "0.8rem", margin: "12px 0 0" }}>Text size: {Math.round(s.scale * 100)}%</p>
        </section>
      )}
    </>
  );
}
