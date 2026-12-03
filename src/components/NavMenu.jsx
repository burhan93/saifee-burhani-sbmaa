"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Chevron, Close, Menu } from "./Icons";

export default function NavMenu({ items }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile panel
  const [sub, setSub] = useState(null); // open submenu index
  const navRef = useRef(null);
  const buttonRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setOpen(false);
    setSub(null);
  }, [pathname]);

  useEffect(() => {
    function onKey(e) {
      if (e.key !== "Escape") return;
      if (sub !== null) {
        const t = navRef.current?.querySelector(`[data-sub-toggle="${sub}"]`);
        setSub(null);
        t?.focus();
      } else if (open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onClick(e) {
      if (navRef.current && !navRef.current.contains(e.target) && !buttonRef.current?.contains(e.target)) setSub(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open, sub]);

  const isCurrent = (href) => href === pathname;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <Close /> : <Menu />}
        <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <nav id="primary-nav" ref={navRef} className={`primary-nav${open ? " is-open" : ""}`} aria-label="Main">
        <ul>
          {items.map((item, i) =>
            item.children ? (
              <li
                key={item.label}
                onMouseEnter={() => window.matchMedia("(min-width: 1280px)").matches && setSub(i)}
                onMouseLeave={() => window.matchMedia("(min-width: 1280px)").matches && setSub(null)}
              >
                <button
                  type="button"
                  className="nav-toggle-sub"
                  data-sub-toggle={i}
                  aria-expanded={sub === i}
                  aria-controls={`sub-${i}`}
                  onClick={() => setSub(sub === i ? null : i)}
                >
                  {item.label}
                  <Chevron />
                </button>
                <ul id={`sub-${i}`} className={`sub-menu${sub === i ? " is-open" : ""}`}>
                  {item.children.map((c) =>
                    c.external ? (
                      <li key={c.label}>
                        <a href={c.href} target="_blank" rel="noopener noreferrer">
                          {c.label}
                          <span className="visually-hidden"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ) : (
                      <li key={c.label}>
                        <Link href={c.href} aria-current={isCurrent(c.href) ? "page" : undefined}>
                          {c.label}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </li>
            ) : (
              <li key={item.label}>
                <Link className="nav-link" href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </>
  );
}
