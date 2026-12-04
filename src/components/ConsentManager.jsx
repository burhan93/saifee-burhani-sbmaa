"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export const CONSENT_KEY = "sbmaa-consent-v1";

const toGtag = (c) => ({
  analytics_storage: c.analytics ? "granted" : "denied",
  ad_storage: c.advertising ? "granted" : "denied",
  ad_user_data: c.advertising ? "granted" : "denied",
  ad_personalization: c.advertising ? "granted" : "denied",
});

function gpcEnabled() {
  return typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;
}

/** On withdrawal, delete first-party Google Analytics cookies (_ga, _ga_*) already set. */
function clearAnalyticsCookies() {
  const host = location.hostname;
  const domains = ["", host, "." + host.replace(/^www\./, "")];
  for (const part of document.cookie.split(";")) {
    const name = part.split("=")[0].trim();
    if (!/^_ga(_|$)/.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

/**
 * Cookie bar (Allow | Deny | Preferences) + preferences dialog.
 * - Google Consent Mode v2 defaults are set to "denied" by an inline <head> script before anything else.
 * - Optional scripts load ONLY after the matching category is granted, and only when
 *   `trackingEnabled` (production + approved IDs). Nothing loads on Preview.
 * - Global Privacy Control: advertising stays denied and cannot be toggled on while GPC is sent.
 */
export default function ConsentManager({ gaId, trackingEnabled }) {
  const [consent, setConsent] = useState(null); // null = undecided (bar shown)
  const [ready, setReady] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, advertising: false });
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const barRef = useRef(null);

  const loadOptional = useCallback(
    (c) => {
      if (!trackingEnabled || !gaId || !c.analytics) return;
      if (document.getElementById("ga4-src")) return;
      const s = document.createElement("script");
      s.id = "ga4-src";
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
      window.gtag("js", new Date());
      // No form content, names, e-mails or other personal data are ever sent to analytics.
      window.gtag("config", gaId, { anonymize_ip: true });
    },
    [gaId, trackingEnabled]
  );

  const save = useCallback(
    (c) => {
      const g = gpcEnabled();
      const final = { analytics: !!c.analytics, advertising: g ? false : !!c.advertising, gpc: g, ts: new Date().toISOString() };
      try {
        localStorage.setItem(CONSENT_KEY, JSON.stringify(final));
      } catch {}
      window.gtag?.("consent", "update", toGtag(final));
      if (!final.analytics) clearAnalyticsCookies();
      setConsent(final);
      loadOptional(final);
    },
    [loadOptional]
  );

  useEffect(() => {
    const g = gpcEnabled();
    setGpc(g);
    let stored = null;
    try {
      stored = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null");
    } catch {}
    if (stored) {
      if (g) stored.advertising = false;
      setConsent(stored);
      loadOptional(stored);
    }
    setReady(true);
  }, [loadOptional]);

  useEffect(() => {
    document.body.classList.toggle("has-cookie-bar", ready && !consent);
  }, [ready, consent]);

  // Publish the bar's real height so floating buttons (accessibility, back to top) sit above it at
  // every width; the bar wraps to several lines on phones and tablets.
  useEffect(() => {
    const bar = barRef.current;
    const root = document.documentElement;
    if (!bar) {
      root.style.removeProperty("--cookie-bar-h");
      return undefined;
    }
    const set = () => root.style.setProperty("--cookie-bar-h", `${Math.ceil(bar.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(bar);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--cookie-bar-h");
    };
  }, [ready, consent]);

  const openPrefs = useCallback(() => {
    openerRef.current = document.activeElement;
    setDraft({ analytics: !!consent?.analytics, advertising: !!consent?.advertising && !gpc });
    dialogRef.current?.showModal();
  }, [consent, gpc]);

  useEffect(() => {
    window.addEventListener("sbmaa:open-privacy-settings", openPrefs);
    return () => window.removeEventListener("sbmaa:open-privacy-settings", openPrefs);
  }, [openPrefs]);

  const closePrefs = () => {
    dialogRef.current?.close();
    openerRef.current?.focus?.();
  };

  return (
    <>
      {ready && !consent && (
        <section ref={barRef} className="cookie-bar" aria-label="Cookie consent">
          <div className="container">
            <p>
              We use strictly necessary storage to run this website. With your permission we may also use optional
              analytics and advertising cookies. You can change your choice at any time via “Privacy settings” in the
              footer. See our <Link href="/privacy-policy/">Privacy Policy</Link>.
              {gpc && " Your browser’s Global Privacy Control signal is honored: advertising cookies stay off."}
            </p>
            <div className="cookie-bar__actions">
              <button type="button" className="btn btn--solid" onClick={() => save({ analytics: true, advertising: true })}>
                Allow
              </button>
              <button type="button" className="btn btn--light" onClick={() => save({ analytics: false, advertising: false })}>
                Deny
              </button>
              <button type="button" className="btn btn--light" onClick={openPrefs}>
                Preferences
              </button>
            </div>
          </div>
        </section>
      )}

      <dialog ref={dialogRef} className="cookie-dialog" aria-labelledby="cookie-dialog-title" onClose={() => openerRef.current?.focus?.()}>
        <form
          method="dialog"
          className="cookie-dialog__inner"
          onSubmit={(e) => {
            e.preventDefault();
            save(draft);
            closePrefs();
          }}
        >
          <h2 id="cookie-dialog-title">Privacy settings</h2>
          <p>Choose which optional categories you allow. You can withdraw consent at any time.</p>
          <div className="cookie-cat">
            <label>
              <input type="checkbox" checked disabled /> Strictly necessary (always on)
            </label>
            <p>Stores your privacy and accessibility choices in your browser. No tracking.</p>
          </div>
          <div className="cookie-cat">
            <label>
              <input type="checkbox" checked={draft.analytics} onChange={(e) => setDraft({ ...draft, analytics: e.target.checked })} />{" "}
              Analytics
            </label>
            <p>Helps us understand aggregate site usage (for example Google Analytics 4, if enabled).</p>
          </div>
          <div className="cookie-cat">
            <label>
              <input
                type="checkbox"
                checked={draft.advertising}
                disabled={gpc}
                onChange={(e) => setDraft({ ...draft, advertising: e.target.checked })}
              />{" "}
              Advertising
            </label>
            <p>
              Measures advertising and conversions (ad_storage, ad_user_data, ad_personalization).
              {gpc && " Disabled because your browser sends a Global Privacy Control signal."}
            </p>
          </div>
          <div className="cookie-dialog__actions">
            <button type="submit" className="btn btn--solid">Save choices</button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                save({ analytics: false, advertising: false });
                closePrefs();
              }}
            >
              Deny all
            </button>
            <button type="button" className="btn" onClick={closePrefs}>
              Cancel
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
