"use client";

import { useRef, useState } from "react";

const TIERS = ["Platinum", "Gold", "Silver", "Bronze"];
const GENERAL = ["9th October", "11th October"];

/**
 * Contact + sponsorship inquiry form. Posts JSON to /api/contact (server-side validation,
 * spam controls, sandbox delivery on Preview). Errors are announced and linked to fields.
 * Visitors are asked not to submit medical or other sensitive information.
 */
export default function InquiryForm({ variant = "contact" }) {
  const sponsor = variant === "sponsor";
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // {type, msg}
  const [busy, setBusy] = useState(false);
  const started = useRef(Date.now());
  const summaryRef = useRef(null);

  function validate(d) {
    const e = {};
    if (!d.name || d.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Please enter a valid email address, for example name@example.com.";
    if (sponsor && (!d.phone || d.phone.replace(/\D/g, "").length < 7)) e.phone = "Please enter a phone number we can reach you on.";
    if (!sponsor && (!d.message || d.message.trim().length < 10)) e.message = "Please enter a message of at least 10 characters.";
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data = {
      formType: variant,
      name: fd.get("name") || "",
      email: fd.get("email") || "",
      phone: fd.get("phone") || "",
      subject: fd.get("subject") || "",
      message: fd.get("message") || "",
      sponsorship: fd.getAll("sponsorship"),
      generalSponsorship: fd.getAll("generalSponsorship"),
      website: fd.get("website") || "", // honeypot
      elapsedMs: Date.now() - started.current,
    };
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      setStatus({ type: "error", msg: `Please correct ${Object.keys(e).length === 1 ? "1 field" : `${Object.keys(e).length} fields`} below.` });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        ev.target.reset();
        setStatus({ type: "ok", msg: json.message || "Thank you. Your message has been received." });
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ type: "error", msg: json.message || "Sorry, your message could not be sent. Please email info@sbmedical.org." });
      }
    } catch {
      setStatus({ type: "error", msg: "Network error. Please try again or email info@sbmedical.org." });
    } finally {
      setBusy(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  const field = (id, label, { type = "text", required, autoComplete, textarea } = {}) => {
    const err = errors[id];
    const Tag = textarea ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={`${variant}-${id}`}>
          {label} {required ? <span className="req" aria-hidden="true">*</span> : <span className="visually-hidden">(optional)</span>}
        </label>
        <Tag
          id={`${variant}-${id}`}
          name={id}
          {...(textarea ? {} : { type })}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={err ? "true" : undefined}
          aria-describedby={err ? `${variant}-${id}-err` : undefined}
        />
        {err && (
          <p className="field__error" id={`${variant}-${id}-err`}>
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-describedby={`${variant}-note`}>
      <div ref={summaryRef} tabIndex={-1} role={status?.type === "error" ? "alert" : "status"} aria-live="polite">
        {status && <p className={`form-status${status.type === "error" ? " form-status--error" : ""}`}>{status.msg}</p>}
      </div>
      <p id={`${variant}-note`} style={{ fontSize: "0.875rem", margin: 0 }}>
        Fields marked <span className="req">*</span> are required. Please do not include medical, financial or other
        sensitive personal information.
      </p>
      <div className="form__row">
        {field("name", "Full name", { required: true, autoComplete: "name" })}
        {field("email", "Email address", { type: "email", required: true, autoComplete: "email" })}
      </div>
      <div className="form__row">
        {field("phone", "Phone number", { type: "tel", required: sponsor, autoComplete: "tel" })}
        {!sponsor && field("subject", "Subject")}
      </div>
      {sponsor && (
        <>
          <fieldset className="field">
            <legend>Sponsorship</legend>
            {TIERS.map((t) => (
              <div className="field--check" key={t}>
                <input type="checkbox" id={`sp-${t.replace(/\W+/g, "-")}`} name="sponsorship" value={t} />
                <label htmlFor={`sp-${t.replace(/\W+/g, "-")}`}>{t}</label>
              </div>
            ))}
          </fieldset>
          <fieldset className="field">
            <legend>General Sponsorship</legend>
            {GENERAL.map((t) => (
              <div className="field--check" key={t}>
                <input type="checkbox" id={`gs-${t.replace(/\W+/g, "-")}`} name="generalSponsorship" value={t} />
                <label htmlFor={`gs-${t.replace(/\W+/g, "-")}`}>{t}</label>
              </div>
            ))}
          </fieldset>
        </>
      )}
      {field("message", "Message", { required: !sponsor, textarea: true })}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${variant}-website`}>Leave this field empty</label>
        <input id={`${variant}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p>
        <button type="submit" className="btn btn--solid" disabled={busy}>
          {busy ? "Sending…" : sponsor ? "Submit sponsorship inquiry" : "Send message"}
        </button>
      </p>
    </form>
  );
}
