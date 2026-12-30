// Lead delivery for the contact, free-audit and homepage forms.
//
// Route: Web3Forms (https://api.web3forms.com/submit), free plan
// (250 submissions/month, no card). FormSubmit was tried first on
// 30 Dec 2026: the live AJAX test returned an error and no activation
// email arrived; FormSubmit's domain was reported offline that day, so
// it is not a reliable route.
//
// Web3Forms needs a free access key tied to the owner's inbox:
// owner goes to web3forms.com, chooses "Create Access Key", enters
// musk01615@gmail.com, and Web3Forms emails the key. The key is public
// by design (an alias for the inbox; it can only send submissions to
// the owner, never read them), so it is safe in client code. Paste it
// into WEB3FORMS_ACCESS_KEY below (or set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
// in Vercel) and redeploy. Until a key is set, submitLead throws and the
// forms show their honest error state with mailto/WhatsApp fallback —
// no fake success.
//
// Spam defence: honeypot (botcheck) plus validation below. hCaptcha can
// be switched on later in the Web3Forms dashboard if spam appears.

export const OWNER_EMAIL = "musk01615@gmail.com";
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "19bb499c-9592-4f42-9738-071d9ea3ad6d";
export const LEAD_ENDPOINT = "https://api.web3forms.com/submit";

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

// Posts one lead to Web3Forms. A filled honeypot means a bot: report
// success to the caller but send nothing. Throws when no access key is
// configured, on network failure, timeout or a non-success response so
// the form can show its error state with the mailto fallback.
export async function submitLead({ subject, fields, honeypot = "", fetchImpl, timeoutMs = 15000 }) {
  if (clean(honeypot)) {
    return { ok: true, spam: true };
  }
  if (!WEB3FORMS_ACCESS_KEY) {
    throw new Error("Lead form access key is not configured yet.");
  }
  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject,
    from_name: "Ahmad Local SEO Expert website",
    botcheck: "",
    ...fields,
  };
  if (fields && fields.Email) {
    payload.replyto = fields.Email;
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
    const succeeded = response.ok && data && data.success === true;
    if (!succeeded) {
      throw new Error(`Web3Forms rejected the submission (HTTP ${response.status}).`);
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
