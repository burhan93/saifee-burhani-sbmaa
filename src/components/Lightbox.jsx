"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Close } from "./Icons";

/**
 * Accessible image lightbox for content galleries and figures.
 * Any <a data-lightbox="group" data-caption="…" href="/image.webp"> on the page opens here instead of
 * navigating; links in the same group form one sequence. Without JavaScript the links still open the
 * full-size image. Native <dialog> gives a focus trap and Esc to close; focus returns to the trigger.
 */
const full = (src) => (src.startsWith("/") ? `/_next/image/?url=${encodeURIComponent(src)}&w=1920&q=75` : src);

export default function Lightbox() {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const touchX = useRef(null);
  const [state, setState] = useState(null); // { items: [{ href, caption }], index }

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[data-lightbox]");
      if (!a) return;
      e.preventDefault();
      const group = a.getAttribute("data-lightbox");
      const links = [...document.querySelectorAll(`a[data-lightbox="${CSS.escape(group)}"]`)];
      triggerRef.current = a;
      setState({
        items: links.map((l) => ({ href: l.getAttribute("href"), caption: l.getAttribute("data-caption") || "" })),
        index: Math.max(0, links.indexOf(a)),
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    if (state && d && !d.open) d.showModal();
  }, [state]);

  const close = useCallback(() => dialogRef.current?.close(), []);
  const go = useCallback(
    (step) =>
      setState((s) => (s && s.items.length > 1 ? { ...s, index: (s.index + step + s.items.length) % s.items.length } : s)),
    []
  );

  // Preload the neighbours so next/previous feel instant.
  useEffect(() => {
    if (!state || state.items.length < 2) return;
    const n = state.items.length;
    [state.index + 1, state.index - 1].forEach((i) => {
      const img = new Image();
      img.src = full(state.items[(i + n) % n].href);
    });
  }, [state]);

  const onClose = () => {
    setState(null);
    triggerRef.current?.focus();
  };

  const item = state ? state.items[state.index] : null;
  const many = state && state.items.length > 1;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label="Image viewer"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      {item && (
        <>
          <button type="button" className="lightbox__close" onClick={close}>
            <Close />
            <span className="visually-hidden">Close image viewer</span>
          </button>
          <figure className="lightbox__figure" onClick={(e) => e.target === e.currentTarget && close()}>
            <img key={item.href} src={full(item.href)} alt={item.caption} className="lightbox__img" decoding="async" />
            <figcaption className="lightbox__caption">
              <span>{item.caption}</span>
              {many && (
                <span className="lightbox__count" aria-live="polite">
                  {state.index + 1} / {state.items.length}
                </span>
              )}
            </figcaption>
          </figure>
          {many && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous image">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next image">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
