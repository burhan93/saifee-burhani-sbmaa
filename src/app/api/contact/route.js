// Contact / sponsorship inquiry endpoint.
// - Server-side validation and length limits; honeypot + minimum fill time; per-IP rate limit.
// - Delivery ONLY on Production with CONTACT_WEBHOOK_URL set (destination NEEDS CONFIRMATION).
//   Preview and local builds run in sandbox mode: validated, acknowledged, never delivered.
// - Submitted content is never logged and never sent to analytics/advertising tools.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map(); // best-effort, per serverless instance

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const clip = (v, n) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, n);
const TIERS = new Set(["Platinum", "Gold", "Silver", "Bronze"]);
const GENERAL = new Set(["9th October", "11th October"]);

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > MAX_PER_WINDOW;
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function POST(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    let originHost = null;
    try {
      originHost = new URL(origin).host;
    } catch {}
    if (originHost !== host) return json({ message: "Invalid origin." }, 403);
  }

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return json({ message: "Too many submissions. Please try again later or email info@sbmedical.org." }, 429);

  let d;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return json({ message: "Submission too large." }, 413);
    d = JSON.parse(raw);
  } catch {
    return json({ message: "Invalid request." }, 400);
  }

  // Spam controls: silently accept bot submissions without delivering them.
  if (clip(d.website, 200) || Number(d.elapsedMs) < 2500) return json({ ok: true, message: "Thank you. Your message has been received." });

  const formType = d.formType === "sponsor" ? "sponsor" : "contact";
  const data = {
    formType,
    name: clip(d.name, 120),
    email: clip(d.email, 254),
    phone: clip(d.phone, 40),
    subject: clip(d.subject, 200),
    message: clip(d.message, 5000),
    sponsorship: (Array.isArray(d.sponsorship) ? d.sponsorship : []).filter((t) => TIERS.has(t)),
    generalSponsorship: (Array.isArray(d.generalSponsorship) ? d.generalSponsorship : []).filter((t) => GENERAL.has(t)),
  };

  const errors = {};
  if (data.name.length < 2) errors.name = "Please enter your full name.";
  if (!EMAIL.test(data.email)) errors.email = "Please enter a valid email address.";
  if (formType === "sponsor" && data.phone.replace(/\D/g, "").length < 7) errors.phone = "Please enter a phone number.";
  if (formType === "contact" && data.message.length < 10) errors.message = "Please enter a message of at least 10 characters.";
  if (Object.keys(errors).length) return json({ message: "Please correct the highlighted fields.", errors }, 422);

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const isProduction = process.env.VERCEL_ENV === "production" && process.env.SITE_INDEXABLE === "true";

  if (!isProduction) {
    return json({ ok: true, sandbox: true, message: "Sandbox mode (review site): your message was validated but NOT delivered." });
  }
  if (!webhook) {
    return json({ message: "Online messages are temporarily unavailable. Please email info@sbmedical.org." }, 503);
  }
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, submittedAt: new Date().toISOString(), source: "sbmedical.org" }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
  } catch (e) {
    console.error("contact delivery failed:", e.message); // no submission content logged
    return json({ message: "Sorry, your message could not be sent. Please email info@sbmedical.org." }, 502);
  }
  return json({ ok: true, message: "Thank you. Your message has been sent. SBMAA will be in touch." });
}

export function GET() {
  return json({ message: "Method not allowed." }, 405);
}
