"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, CheckCircle, Clock } from "lucide-react";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";
import { validateContactForm, submitLead, mailtoFallback } from "@/lib/leadForm";

const SUBJECT = "New contact enquiry — Ahmad Local SEO Expert website";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const updateField = (field, value) => {
    setFormState({ ...formState, [field]: value });
    setFieldErrors({ ...fieldErrors, [field]: undefined });
    setSubmitSuccess(false);
    setSubmitError(false);
  };

  const leadFields = (values) => ({
    Name: values.name,
    Email: values.email,
    "Phone / WhatsApp": values.phone || "Not provided",
    Message: values.message,
    Source: "Contact page form",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors, values, isValid } = validateContactForm(formState);
    setFieldErrors(errors);
    if (!isValid) return;
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(false);
    try {
      await submitLead({ subject: SUBJECT, fields: leadFields(values), honeypot });
      setSubmitSuccess(true);
      setFormState({ name: "", email: "", phone: "", message: "" });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    ["How do I hire a local SEO expert?", <>Start with the <Link href="/seo-audit" style={{ color: "#EA580C", fontWeight: 700 }}>free local SEO audit</Link>. We review your rankings, Google Business Profile and competitors first, then recommend the package that fits. You can call or WhatsApp +92 319 6902479, email musk01615@gmail.com, or send the contact form on this page.</>],
    ["How much does local SEO cost?", <>Monthly packages start at $149 per month for Basic, $299 per month for Standard and $499 per month for Premium, with no setup fee. Full details are on the <Link href="/packages">local SEO packages page</Link>.</>],
    ["Do you work with clients outside Pakistan?", "Yes. Based in Pakistan, Ahmad Local SEO Expert serves businesses across Pakistan and clients in the USA, UK, Canada and Australia, working online through WhatsApp, Zoom and shared reporting."],
    ["What are your working hours?", "We are open 24/7. You can call or WhatsApp +92 319 6902479 or send the contact form at any time, and we will respond as soon as possible."],
    ["Is the first consultation and audit free?", <>Yes. The <Link href="/seo-audit">first local SEO audit</Link> is free: we check your Google Business Profile, rankings, citations, reviews, website and competitors, share the findings within 24 hours and recommend a package only if it fits. You then decide whether to go ahead.</>]
  ];

  const nextSteps = [
    {
      title: "Get in Touch",
      text: "Message us on WhatsApp, call, email or send the form on this page with your website and goals.",
    },
    {
      title: "Free Local SEO Audit",
      text: <>We review your Google Business Profile, Maps rankings, citations, reviews, website and competitors, and deliver the audit within 24 hours. <Link href="/seo-audit">See what the free audit checks</Link>.</>,
    },
    {
      title: "Findings & Recommendation",
      text: <>You receive the findings with a prioritized fix list and, if it fits, a recommendation from our <Link href="/packages">local SEO packages from $149/month</Link>.</>,
    },
    {
      title: "You Decide",
      text: "If you want us to implement the fixes, we confirm the package and terms with you before any work starts. If not, the audit findings are yours to use.",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section style={{ background: "linear-gradient(180deg, var(--light) 0%, #FFFFFF 100%)", padding: "120px 0 60px" }}>
        <div className="container text-center">
          <div className="badge"><MapPin size={16} /> Get In Touch</div>
          <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
            Hire a <span className="text-primary">Local SEO Expert</span> — Start With a Free Audit
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "650px", margin: "0 auto", lineHeight: "1.7" }}>
            Call or WhatsApp +92 319 6902479, email us, or send the form below for a <Link href="/seo-audit" style={{ color: "#EA580C", fontWeight: 700 }}>free local SEO audit</Link>. Packages start at $149/month with no setup fee — see <Link href="/packages" style={{ color: "#EA580C", fontWeight: 700 }}>local SEO packages and pricing</Link> or browse our <Link href="/services" style={{ color: "#EA580C", fontWeight: 700 }}>SEO services</Link>.
          </p>
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "16px" }}>
            Based in Pakistan, working online with clients worldwide. Open 24/7.
          </p>
        </div>
      </section>

      <StructureTail skip={["contact"]} />

      {/* Contact Grid */}
      <section className="section-padding" style={{ paddingTop: "60px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start" }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Let&apos;s Start a Conversation</h2>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "40px" }}>
                Whether you need local SEO, Google Maps optimization, or a complete SEO strategy for your business, I&apos;m here to help. Reach out through any of these channels:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "25px", marginBottom: "40px" }}>
                <a href="tel:+923196902479" style={{ display: "flex", alignItems: "center", gap: "15px", textDecoration: "none", color: "var(--dark)", padding: "20px", background: "var(--light)", borderRadius: "16px", transition: "0.3s" }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--primary-glow)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Phone size={22} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>Phone / Call</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>+92 319 6902479</span>
                  </div>
                </a>

                <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "15px", textDecoration: "none", color: "var(--dark)", padding: "20px", background: "var(--light)", borderRadius: "16px", transition: "0.3s" }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--primary-glow)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MessageSquare size={22} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>WhatsApp</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>+92 319 6902479</span>
                  </div>
                </a>

                <a href="mailto:musk01615@gmail.com" style={{ display: "flex", alignItems: "center", gap: "15px", textDecoration: "none", color: "var(--dark)", padding: "20px", background: "var(--light)", borderRadius: "16px", transition: "0.3s" }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--primary-glow)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Mail size={22} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>Email</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>musk01615@gmail.com</span>
                  </div>
                </a>

                <div style={{ display: "flex", alignItems: "center", gap: "15px", padding: "20px", background: "var(--light)", borderRadius: "16px" }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--primary-glow)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MapPin size={22} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>Office Location</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Multan, Punjab, Pakistan</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "15px", padding: "20px", background: "var(--light)", borderRadius: "16px" }}>
                  <div style={{ width: "50px", height: "50px", background: "var(--primary-glow)", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Clock size={22} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>Working Hours</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>Open 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div style={{ background: "white", padding: "45px", borderRadius: "24px", boxShadow: "0 30px 60px rgba(0, 48, 96, 0.08)", border: "1px solid rgba(0, 48, 96, 0.12)" }}>
              <h3 style={{ fontSize: "1.4rem", marginBottom: "5px" }}>Send Us a Message</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "30px" }}>Tell us about your business and goals — or message us on WhatsApp if you prefer.</p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <input type="text" name="name" autoComplete="name" placeholder="Your Name *" required aria-invalid={Boolean(fieldErrors.name)} value={formState.name} onChange={(e) => updateField("name", e.target.value)} />
                  {fieldErrors.name && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.name}</p>}
                </div>
                <div className="form-group">
                  <input type="email" name="email" autoComplete="email" placeholder="Email Address *" required aria-invalid={Boolean(fieldErrors.email)} value={formState.email} onChange={(e) => updateField("email", e.target.value)} />
                  {fieldErrors.email && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.email}</p>}
                </div>
                <div className="form-group">
                  <input type="tel" name="phone" autoComplete="tel" placeholder="Phone / WhatsApp (Optional)" aria-invalid={Boolean(fieldErrors.phone)} value={formState.phone} onChange={(e) => updateField("phone", e.target.value)} />
                  {fieldErrors.phone && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.phone}</p>}
                </div>
                <div className="form-group">
                  <textarea rows={5} name="message" placeholder="Tell us about your project and goals... *" required aria-invalid={Boolean(fieldErrors.message)} value={formState.message} onChange={(e) => updateField("message", e.target.value)}></textarea>
                  {fieldErrors.message && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.message}</p>}
                </div>
                {/* Honeypot: hidden from people, bots that fill it are dropped. */}
                <input type="text" name="_honey" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} />
                {submitSuccess && (
                  <p role="status" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#C2410C", fontWeight: 700, margin: "0 0 16px" }}>
                    <CheckCircle size={18} style={{ flexShrink: 0 }} /> Message sent — thank you! We will reply to your email as soon as possible.
                  </p>
                )}
                {submitError && (
                  <p role="alert" style={{ color: "#C2410C", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "16px" }}>
                    Sorry, your message could not be sent just now. Please try again, or{" "}
                    <a href={mailtoFallback(SUBJECT, leadFields(validateContactForm(formState).values))} style={{ color: "#EA580C", fontWeight: 700 }}>send it by email instead</a>{" "}
                    or message us on <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" style={{ color: "#EA580C", fontWeight: 700 }}>WhatsApp</a>.
                  </p>
                )}
                <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }} disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What Happens Next?</h2>
            <p className="section-subtitle">No pressure and no guesswork: audit first, findings second, and you decide whether to go ahead.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {nextSteps.map((step, index) => (
              <div key={step.title} className="service-card">
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "var(--btn-orange)",
                    color: "white",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "18px",
                  }}
                >
                  {index + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Contact Questions, Answered" />

      {/* Map Section */}
      <section style={{ background: "var(--dark)", padding: "60px 0", color: "white", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "2rem", marginBottom: "15px", color: "white" }}>Working Online With Clients Worldwide</h2>
          <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "30px" }}>Local SEO services for businesses in Pakistan, the USA, UK, Canada, Australia and beyond — delivered online through WhatsApp, calls and shared reporting.</p>
          <div style={{ background: "rgba(255,255,255,0.05)", borderRadius: "20px", padding: "60px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", gap: "15px" }}>
            <MapPin size={40} style={{ color: "var(--primary)" }} />
            <div style={{ textAlign: "left" }}>
              <strong style={{ fontSize: "1.3rem", display: "block", color: "white" }}>Online, Worldwide</strong>
              <span style={{ color: "rgba(255,255,255,0.6)" }}>Ahmad Local SEO Expert — based in Pakistan, available for remote consultations</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
