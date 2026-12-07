"use client";

import { useEffect, useRef } from "react";

/**
 * Marks the last item on each visual line of a wrapping list with .is-line-end, so a separator
 * drawn after each item (e.g. "|") can be hidden where the line breaks. Re-checks on resize.
 * Without JavaScript the list still works; only the trailing separator remains.
 */
export default function LineEndMarker({ children, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const ul = ref.current;
    if (!ul) return undefined;
    const mark = () => {
      const items = [...ul.children];
      items.forEach((li, i) => {
        const next = items[i + 1];
        li.classList.toggle("is-line-end", !!next && next.offsetTop > li.offsetTop);
      });
    };
    mark();
    const ro = new ResizeObserver(mark);
    ro.observe(ul);
    return () => ro.disconnect();
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
