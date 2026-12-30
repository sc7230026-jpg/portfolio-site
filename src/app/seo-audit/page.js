"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, ArrowRight, CheckCircle, Shield, Zap, Globe, Phone, MessageSquare, MapPin, Star, Link2, Target } from "lucide-react";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";
import { validateAuditStep1, validateAuditForm, submitLead, mailtoFallback } from "@/lib/leadForm";

const SUBJECT = "New free local SEO audit request — Ahmad Local SEO Expert website";

export default function SeoAudit() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ url: "", category: "", name: "", email: "", phone: "" });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const updateField = (field, value) => {
    setFormData({ ...formData, [field]: value });
    setFieldErrors({ ...fieldErrors, [field]: undefined });
    setSubmitError(false);
  };

  const leadFields = (values) => ({
    Name: values.name,
    Email: values.email,
    "Phone / WhatsApp": values.phone || "Not provided",
    "Website URL": values.url,
    "Business Category": values.category,
    Source: "Free SEO audit page form",
  });

  const handleNextStep = () => {
    const { errors, isValid } = validateAuditStep1(formData);
    setFieldErrors(errors);
    if (isValid) setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors, values, isValid } = validateAuditForm(formData);
    setFieldErrors(errors);
    if (!isValid) {
      if (errors.url || errors.category) setStep(1);
      return;
    }
    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await submitLead({ subject: SUBJECT, fields: leadFields(values), honeypot });
      setSubmitted(true);
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ url: "", category: "", name: "", email: "", phone: "" });
    setFieldErrors({});
    setStep(1);
    setSubmitted(false);
    setSubmitError(false);
  };

  const auditChecks = [
    { icon: <MapPin size={24} />, title: "Google Business Profile Audit", desc: "We review your profile completeness, primary and secondary categories, services, photos, posts and local ranking potential." },
    { icon: <Search size={24} />, title: "Google Maps Rankings", desc: "We check where your business appears in Google Maps and the Local Pack for the searches your customers actually make, compared with nearby competitors." },
    { icon: <Link2 size={24} />, title: "Citations & NAP Consistency", desc: "We check your business name, address and phone number across directories for inconsistencies and duplicate listings that can hold back local rankings." },
    { icon: <Star size={24} />, title: "Reviews Check", desc: "We look at your review rating, volume and recency, and how reviews are being replied to, compared with the businesses ranking above you." },
    { icon: <CheckCircle size={24} />, title: "On-Page SEO Review", desc: "We evaluate your title tags, meta descriptions, heading structure, internal linking and content quality on your key pages." },
    { icon: <Zap size={24} />, title: "Technical SEO & Core Web Vitals", desc: "We check crawl and indexation issues, broken links, sitemap errors, mobile usability and Core Web Vitals scores including LCP, INP and CLS." },
    { icon: <Target size={24} />, title: "Competitor Gap Analysis", desc: "We compare your profile, reviews, citations and website with your top local competitors to find the gaps worth closing first. This is why the form asks for your business category." },
    { icon: <Globe size={24} />, title: "Keyword Opportunities", desc: "We identify the local searches your customers use that your business is not yet visible for, so the fix list targets real demand." },
  ];

  const receiveItems = [
    {
      title: "Audit Report by Email",
      text: "After a manual review of your business, your free local SEO audit report is sent within 24 hours to the email address you provide in the form.",
    },
    {
      title: "Prioritized Fix List",
      text: "Findings are ordered by impact, so you know what to fix first across your Google Business Profile, citations, reviews and website.",
    },
    {
      title: "Competitor Insights",
      text: "You see how your business compares with the local competitors currently ranking above you, and where the gaps are.",
    },
    {
      title: "Clear Next Step",
      text: <>If you want help implementing the fixes, we recommend the package that fits from our <Link href="/packages">local SEO packages from $149/month</Link>. If not, the findings are yours to use.</>,
    },
  ];

  const steps = [
    {
      title: "Submit the Form",
      text: "Share your website URL and business category, plus your name and email. Phone or WhatsApp is optional.",
    },
    {
      title: "Manual Review",
      text: "We review your Google Business Profile, Maps rankings, citations, reviews, website and competitors by hand — not an instant automated score.",
    },
    {
      title: "Receive Your Report",
      text: "Your audit report and prioritized fix list are sent to your email after the manual review.",
    },
    {
      title: "Optional Next Step",
      text: <>Book a call via our <Link href="/contact">contact page</Link> or choose a <Link href="/packages">local SEO package</Link> if you want us to implement the fixes. The audit itself carries no obligation.</>,
    },
  ];

  const faqs = [
    ["What is included in the free local SEO audit?", <>The audit checks your <Link href="/services/google-business-profile">Google Business Profile</Link> completeness and categories, Google Maps rankings against nearby competitors, citations and NAP consistency, reviews, on-page SEO, technical health and Core Web Vitals (LCP, INP and CLS), keyword opportunities and competitor gaps. You receive a report with a prioritized fix list by email within 24 hours.</>],
    ["Is the audit really free?", <>Yes. The local SEO audit is free and carries no obligation. If you want us to implement the fixes afterwards, our <Link href="/packages">local SEO packages</Link> start at $149 per month with no setup fee — but that choice is entirely yours.</>],
    ["How long does the audit take to deliver?", "Each audit is reviewed manually rather than generated instantly, and your report is sent by email once the review is complete. If your request is urgent, message us on WhatsApp at +92 319 6902479 after submitting the form."],
    ["Do I need a website to get an audit?", <>No. Your Google Business Profile, Maps rankings, citations and reviews can be audited without a website; only the website checks need a URL. The form asks for a website URL, so if you do not have one yet, <Link href="/contact">contact us</Link> or message us on WhatsApp instead.</>],
    ["Will you implement the fixes?", <>Yes, if you would like us to. Implementation is covered by our <Link href="/services/local-seo">local SEO services</Link> and monthly <Link href="/packages">packages from $149/month</Link> with no setup fee. You are also free to take the fix list and implement it yourself or with your own team.</>],
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Free Local SEO Audit",
    description: "Free local SEO audit covering Google Business Profile, Maps rankings, citations, reviews, website and competitor check with a prioritized fix list.",
    provider: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
    url: "https://ahmad-local-seo-expert.vercel.app/seo-audit",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      url: "https://ahmad-local-seo-expert.vercel.app/seo-audit",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
      { "@type": "ListItem", position: 2, name: "Free Local SEO Audit", item: "https://ahmad-local-seo-expert.vercel.app/seo-audit" },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Hero */}
      <section style={{ background: "linear-gradient(180deg, var(--light) 0%, #FFFFFF 100%)", padding: "120px 0 80px" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
            <div>
              <div className="badge"><Search size={16} /> Free Local SEO Audit</div>
              <h1 style={{ fontSize: "3rem", marginBottom: "24px", lineHeight: "1.15" }}>
                Get Your <span className="text-primary">Free Local SEO Audit</span>
              </h1>
              <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "30px" }}>
                Find out what is holding your business back in Google Maps and local search. Our manual local SEO audit checks your Google Business Profile, Maps rankings, citations, reviews, website and competitors, and gives you a prioritized list of what to fix first — free, with no obligation, delivered within 24 hours.
              </p>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {["Manual expert review (not automated)", "Google Business Profile, citations and reviews check", "Competitor gap insights", "Prioritized fix list", "Report sent by email after manual review"].map((item, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: "var(--dark)", fontSize: "0.95rem" }}>
                    <CheckCircle size={18} style={{ color: "var(--primary)", flexShrink: 0 }} /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Multi-Step Audit Form */}
            <div style={{ background: "white", padding: "40px", borderRadius: "24px", boxShadow: "0 30px 60px rgba(0, 48, 96, 0.08)", border: "1px solid rgba(0, 48, 96, 0.12)" }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <CheckCircle size={60} style={{ color: "var(--primary)", marginBottom: "20px" }} />
                  <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>Audit Request Received!</h3>
                  <p style={{ color: "var(--text-muted)", marginBottom: "25px" }}>We will review your business manually and send your free local SEO audit report by email within 24 hours. Please check your inbox.</p>
                  <button type="button" onClick={resetForm} className="btn btn-outline" style={{ justifyContent: "center" }}>Send Another Request</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 style={{ fontSize: "1.3rem", marginBottom: "5px" }}>Request Your Free Local SEO Audit</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginBottom: "25px" }}>Step {step} of 2</p>

                  {/* Progress Bar */}
                  <div style={{ background: "rgba(0, 48, 96, 0.1)", height: "6px", borderRadius: "3px", marginBottom: "30px" }}>
                    <div style={{ background: "var(--btn-orange)", height: "100%", borderRadius: "3px", width: step === 1 ? "50%" : "100%", transition: "width 0.4s ease" }}></div>
                  </div>

                  {step === 1 && (
                    <>
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Website URL *</label>
                        <input type="url" name="url" placeholder="https://yourwebsite.com" required aria-invalid={Boolean(fieldErrors.url)} value={formData.url} onChange={(e) => updateField("url", e.target.value)} />
                        {fieldErrors.url && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.url}</p>}
                      </div>
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Business Category *</label>
                        <input type="text" name="category" placeholder="e.g., Real Estate, Restaurant, Clinic" required aria-invalid={Boolean(fieldErrors.category)} value={formData.category} onChange={(e) => updateField("category", e.target.value)} />
                        {fieldErrors.category && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.category}</p>}
                        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "8px", lineHeight: "1.6" }}>Your category helps us compare you with the right local competitors.</p>
                      </div>
                      <button type="button" onClick={handleNextStep} className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                        Next Step <ArrowRight size={18} />
                      </button>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Your Name *</label>
                        <input type="text" name="name" autoComplete="name" placeholder="Full Name" required aria-invalid={Boolean(fieldErrors.name)} value={formData.name} onChange={(e) => updateField("name", e.target.value)} />
                        {fieldErrors.name && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.name}</p>}
                      </div>
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Email Address *</label>
                        <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(fieldErrors.email)} value={formData.email} onChange={(e) => updateField("email", e.target.value)} />
                        {fieldErrors.email && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.email}</p>}
                      </div>
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Phone / WhatsApp (Optional)</label>
                        <input type="tel" name="phone" autoComplete="tel" placeholder="03XXXXXXXXX" aria-invalid={Boolean(fieldErrors.phone)} value={formData.phone} onChange={(e) => updateField("phone", e.target.value)} />
                        {fieldErrors.phone && <p role="alert" style={{ color: "#C2410C", fontSize: "0.85rem", marginTop: "8px" }}>{fieldErrors.phone}</p>}
                      </div>
                      {/* Honeypot: hidden from people, bots that fill it are dropped. */}
                      <input type="text" name="_honey" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} />
                      {submitError && (
                        <p role="alert" style={{ color: "#C2410C", fontSize: "0.9rem", lineHeight: "1.6", marginBottom: "16px" }}>
                          Sorry, your audit request could not be sent just now. Please try again, or{" "}
                          <a href={mailtoFallback(SUBJECT, leadFields(validateAuditForm(formData).values))} style={{ color: "#EA580C", fontWeight: 700 }}>send it by email instead</a>{" "}
                          or message us on <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" style={{ color: "#EA580C", fontWeight: 700 }}>WhatsApp</a>.
                        </p>
                      )}
                      <div style={{ display: "flex", gap: "10px" }}>
                        <button type="button" onClick={() => setStep(1)} className="btn btn-outline" style={{ flex: 1, justifyContent: "center" }} disabled={isSubmitting}>Back</button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 2, justifyContent: "center" }} disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Get My Free Audit Report"}</button>
                      </div>
                    </>
                  )}
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "20px", lineHeight: "1.6" }}>
                    Your details are used to prepare and send your audit report.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* What We Check */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What We Check in Your Free Local SEO Audit</h2>
            <p className="section-subtitle">A thorough, manual review of your local presence and website — not a generic automated report.</p>
          </div>
          <div className="services-grid">
            {auditChecks.map((ac, i) => (
              <div key={i} className="service-card">
                <div className="service-icon">{ac.icon}</div>
                <h3>{ac.title}</h3>
                <p>{ac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Receive */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">What You Receive</h2>
            <p className="section-subtitle">A clear report you can act on yourself, or hand to us to implement through our <Link href="/services/local-seo">local SEO services</Link>.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {receiveItems.map((item) => (
              <div key={item.title} className="service-card">
                <div className="service-icon"><Shield size={24} /></div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">How the Free Audit Works</h2>
            <p className="section-subtitle">Four simple steps, from form to fix list.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {steps.map((stepItem, index) => (
              <div key={stepItem.title} className="service-card">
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
                <h3>{stepItem.title}</h3>
                <p>{stepItem.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Free Audit Questions, Answered" lead="What the free local SEO audit includes, whether it is really free, and what happens after you request it." />

      <StructureTail skip={["contact"]} />

      {/* CTA */}
      <section style={{ background: "var(--dark-navy)", padding: "80px 0", color: "white", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "2.5rem", fontWeight: "800", marginBottom: "20px", color: "white" }}>Don&apos;t Guess — Know Exactly Where You Stand</h2>
          <p style={{ fontSize: "1.15rem", maxWidth: "600px", margin: "0 auto 40px", color: "rgba(255,255,255,0.9)" }}>
            Get your free local SEO audit within 24 hours, with a prioritized list of what to fix first — or talk to us directly on call or WhatsApp.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <a href="tel:+923196902479" className="btn btn-call-white" aria-label="Call Now: +92 319 6902479"><Phone size={18} /> Call: +92 319 6902479</a>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp"><MessageSquare size={18} /> WhatsApp Now</a>
          </div>
        </div>
      </section>
    </main>
  );
}
