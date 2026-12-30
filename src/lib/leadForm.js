// Lead delivery for the contact, free-audit and homepage forms.
//
// Route chosen: FormSubmit AJAX (https://formsubmit.co/ajax/<email>).
// It is free, needs no account/API key, and works from a static/Vercel
// Next.js page because the browser posts JSON cross-origin and the lead
// arrives in the owner's inbox. A mailto: form was rejected as the main
// route: it only opens the visitor's mail app and the lead is lost unless
// the visitor presses send there too. mailto is kept as the error-state
// fallback (see mailtoFallback below).
//
// One-time activation: the first real submission makes FormSubmit email
// OWNER_EMAIL an activation link. Until the owner clicks it, FormSubmit
// holds submissions (its docs say it retains them for 30 days) and sends
// another activation email per submission. After activation FormSubmit
// also sends a random-string alias that can replace the email in
// LEAD_ENDPOINT if the address ever needs hiding from page source; the
// address is already shown publicly across this site, so it is not hidden
// here.
//
// _captcha is "false" because an AJAX form cannot present FormSubmit's
// reCAPTCHA challenge; spam defence here is the _honey honeypot plus the
// validation below. Trade-off: more bot spam may reach the inbox than
// with reCAPTCHA on a classic (non-AJAX) form post.

export const OWNER_EMAIL = "musk01615@gmail.com";
export const LEAD_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\-.\s\d]{7,25}$/;

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

// Accepts "example.com" as well as full URLs; returns the normalized URL
// string, or null when it is not a plausible website address.
export function normalizeUrl(value) {
  const raw = clean(value);
  if (!raw || raw.length > 300 || /\s/.test(raw)) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (!url.hostname.includes(".") || url.hostname.startsWith(".") || url.hostname.endsWith(".")) return null;
    return url.href;
  } catch {
    return null;
  }
}

function validateNameEmailPhone(input, errors, values) {
  values.name = clean(input.name);
  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Please enter your name.";
  }
  values.email = clean(input.email).toLowerCase();
  if (values.email.length > 254 || !EMAIL_RE.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  values.phone = clean(input.phone);
  if (values.phone && !PHONE_RE.test(values.phone)) {
    errors.phone = "Please enter a valid phone / WhatsApp number, or leave it empty.";
  }
}

// Contact page + homepage form. Message is required so an empty enquiry
// never reaches the inbox.
export function validateContactForm(input = {}) {
  const errors = {};
  const values = {};
  validateNameEmailPhone(input, errors, values);
  values.service = clean(input.service);
  if (values.service.length > 100) {
    errors.service = "Please choose a service from the list.";
  }
  values.message = clean(input.message);
  if (values.message.length < 10) {
    errors.message = "Please tell us a little about your business and goals (at least 10 characters).";
  } else if (values.message.length > 2000) {
    errors.message = "Please keep your message under 2000 characters.";
  }
  return { errors, values, isValid: Object.keys(errors).length === 0 };
}

// Step 1 of the audit form (website + category), checked before the
// visitor is allowed on to step 2.
export function validateAuditStep1(input = {}) {
  const errors = {};
  const values = {};
  values.url = normalizeUrl(input.url) || "";
  if (!values.url) {
    errors.url = "Please enter your website address, e.g. yourwebsite.com.";
  }
  values.category = clean(input.category);
  if (values.category.length < 2 || values.category.length > 100) {
    errors.category = "Please enter your business category, e.g. Restaurant or Clinic.";
  }
  return { errors, values, isValid: Object.keys(errors).length === 0 };
}

export function validateAuditForm(input = {}) {
  const step1 = validateAuditStep1(input);
  const errors = { ...step1.errors };
  const values = { ...step1.values };
  validateNameEmailPhone(input, errors, values);
  return { errors, values, isValid: Object.keys(errors).length === 0 };
}

// Posts one lead to FormSubmit. A filled honeypot means a bot: report
// success to the caller but send nothing (FormSubmit would silently
// ignore it anyway). Throws on network failure, timeout or a non-success
// response so the form can show its error state with the mailto fallback.
export async function submitLead({ subject, fields, honeypot = "", fetchImpl, timeoutMs = 15000 }) {
  if (clean(honeypot)) {
    return { ok: true, spam: true };
  }
  const payload = {
    ...fields,
    _subject: subject,
    _template: "table",
    _captcha: "false",
    _honey: "",
  };
  if (fields && fields.Email) {
    payload._replyto = fields.Email;
  }
  const doFetch = fetchImpl || globalThis.fetch;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await doFetch(LEAD_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      ...(controller ? { signal: controller.signal } : {}),
    });
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    const succeeded = response.ok && data && (data.success === true || data.success === "true");
    if (!succeeded) {
      throw new Error(`FormSubmit rejected the submission (HTTP ${response.status}).`);
    }
    return { ok: true, spam: false };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

// Prefilled mailto link for the error state, so a visitor whose
// submission failed can still send the same details from their mail app.
export function mailtoFallback(subject, fields) {
  const body = Object.entries(fields || {})
    .filter(([, value]) => clean(String(value ?? "")))
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
