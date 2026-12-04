"use client";

import { useEffect } from "react";

/**
 * Home-page entrance animations.
 * - Elements marked data-reveal fade/slide in when they scroll into view (CSS in globals.css).
 * - Elements marked data-count count up from 0 to their value when first visible.
 * The <head> boot script adds html.js-reveal before first paint (home page only, and only when the
 * visitor has not asked for reduced motion). If this script never runs, a CSS fail-safe reveals
 * everything after a few seconds, so content can never stay hidden.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || root.classList.contains("a11y-motion");
    const els = [...document.querySelectorAll("[data-reveal]")];
    const counters = [...document.querySelectorAll("[data-count]")];

    if (reduced || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    root.classList.add("js-reveal", "reveal-ready");

    const countUp = (el) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const dur = 1600;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          io.unobserve(el);
          if (el.hasAttribute("data-count")) countUp(el);
          else {
            el.classList.add("is-visible");
            // Once the entrance has played, hand the element back to its normal styles so
            // hover effects respond immediately.
            const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
            setTimeout(() => el.removeAttribute("data-reveal"), delay + 900);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    counters.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove("js-reveal", "reveal-ready");
    };
  }, []);

  return null;
}
