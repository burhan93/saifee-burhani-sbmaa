"use client";

import { useEffect, useState } from "react";

/** Fixed site header that turns solid (and drops the top bar) once the page is scrolled. */
export default function StickyHeader({ children }) {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setStuck(window.scrollY > 40);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <header className={`site-header${stuck ? " is-stuck" : ""}`}>{children}</header>;
}
