"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Floating "Back to top" button. Its ring border fills with the page scroll progress.
 * - Appears after 400px of scroll; while hidden it is visibility:hidden, so it is never a
 *   tab stop that does nothing.
 * - Smooth scroll, except for prefers-reduced-motion or the widget's "stop motion".
 * - Focus moves to the top of the page (the skip link), so keyboard users continue from the top.
 * - The ring is decorative (aria-hidden); the button has an accessible name.
 */
const R = 24;
const C = 2 * Math.PI * R;

export default function BackToTop() {
  const [shown, setShown] = useState(false);
  const ringRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(C * (1 - p));
      setShown(window.scrollY > 400);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.classList.contains("a11y-motion");
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    document.querySelector(".skip-link")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={`back-to-top${shown ? " is-shown" : ""}`} onClick={toTop} aria-label="Back to top">
      <svg className="back-to-top__ring" viewBox="0 0 56 56" aria-hidden="true" focusable="false">
        <circle className="back-to-top__track" cx="28" cy="28" r={R} />
        <circle
          ref={ringRef}
          className="back-to-top__progress"
          cx="28"
          cy="28"
          r={R}
          strokeDasharray={C}
          strokeDashoffset={C}
        />
      </svg>
      <svg className="back-to-top__arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
