"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, X, Star, MapPin, Search, TrendingUp, ShieldCheck, Users, BarChart3, Target, Globe, Award, Phone, Mail, MessageSquare, BookOpen, Minus } from "lucide-react";
import CountUp from "@/components/CountUp";
import GoogleReviews from "@/components/GoogleReviews";
import { validateContactForm, submitLead, mailtoFallback } from "@/lib/leadForm";
import "./cnx.css";

const HOME_SUBJECT = "New enquiry from homepage form — Ahmad Local SEO Expert website";

const services = [
  { title: "Local SEO Services", desc: "Keyword research, on-page local SEO, location and service pages, and internal linking so your website ranks for the searches your customers actually make.", path: "/services/local-seo", img: "/blog/what-is-local-seo.svg", tags: ["Maps 3-Pack", "Local Schema", "Citations"] },
  { title: "Google Business Profile Optimization & Management", desc: "Categories, services, photos, posts and review strategy, plus duplicate and spam listing cleanup, so your profile is complete, active and trusted.", path: "/services/google-business-profile", img: "/blog/google-business-profile-optimization.svg", tags: ["GBP Audit", "Reviews", "Spam Fighting"] },
  { title: "Google Maps Ranking", desc: "The profile, citation and review work that improves your visibility in the Google Maps Local Pack. No honest agency can guarantee a #1 position — we show you the work and the movement every month.", path: "/services/local-seo", img: "/blog/improve-google-maps-ranking.svg", tags: ["Local Pack", "Maps Visibility", "Reporting"] },
  { title: "Local Citations", desc: "Consistent business name, phone and details across directories, so Google trusts your business information.", path: "/services/local-citations", img: "/blog/what-are-backlinks.svg", tags: ["Directories", "NAP Consistency", "Trust"] },
  { title: "Review Management", desc: "A simple system to request reviews and reply to them professionally. Real reviews only — never bought or fabricated.", path: "/services/google-business-profile", img: "/blog/seo-friendly-content.svg", tags: ["Review System", "Replies", "Real Reviews"] },
  { title: "Technical SEO & Web Design", desc: "Fast, mobile-first websites and technical fixes — speed, indexation and structure — that support your local rankings.", path: "/services", img: "/blog/technical-seo-checklist.svg", tags: ["Site Speed", "Mobile-First", "Indexation"] },
];
const stats = [
  { value: "200+", label: "Google Business Listings Ranked" },
  { value: "98%", label: "Success Retention Rate" },
  { value: "5M+", label: "Organic Impressions Driven" },
  { value: "7+ Years", label: "Search Marketing Experience" },
];
const marquee = ["Local SEO Services", "Google Maps Ranking", "Google Business Profile", "Technical SEO", "Keyword Research", "Web Development", "Content Writing", "Link Building"];
const whyCards = [
  { icon: <Award size={24} />, title: "Certified, Data-Driven Work", desc: "Certified SEO Expert, Google & Semrush Accredited. Decisions come from search data, not generic templates." },
  { icon: <Search size={24} />, title: "Diagnosis First", desc: "We audit your rankings, Google Business Profile and competitors before recommending anything. The free audit comes before you pay." },
  { icon: <Users size={24} />, title: "Direct Expert Attention", desc: "You deal directly with the specialist doing the work, on WhatsApp and Zoom, with transparent monthly reporting." },
  { icon: <ShieldCheck size={24} />, title: "Honest Expectations", desc: "We do not guarantee #1 rankings, because Google controls the results. We guarantee the work itself — and you can see it in every report." },
];
const benefits = [
  { icon: <BarChart3 size={24} />, title: "Measurable Business Growth", desc: "Clear growth in rankings, calls, leads and revenue — tracked and reported, not just activity reports." },
  { icon: <Target size={24} />, title: "Competitive Market Advantage", desc: "Deep competitor analysis and positioning helps you outrank rivals in Google Maps and local search." },
  { icon: <Award size={24} />, title: "Certified, Data-Driven Decisions", desc: "Certified SEO Expert — Google & Semrush Accredited. Decisions come from search data, not generic templates." },
  { icon: <Globe size={24} />, title: "Global Delivery", desc: "Serving businesses in Pakistan, the USA, UK, Canada and Australia, fully online." },
  { icon: <ShieldCheck size={24} />, title: "Transparent Reporting", desc: "Transparent dashboard tracking and monthly reporting — you always know what is being done and why." },
  { icon: <TrendingUp size={24} />, title: "200%+ Organic Growth", desc: "200%+ organic growth as the average client result, built on local SEO, GBP and technical foundations." },
];
const challenges = [
  { q: "\u201CMy business does not show on Google Maps\u201D", a: "Customers search nearby, but your listing is buried below competitors in the Local Pack — losing potential customers every day." },
  { q: "\u201CMy website gets zero traffic from Google\u201D", a: "Your website is invisible in search results while competitors rank for your keywords and take the calls and enquiries." },
  { q: "\u201CI am spending on marketing but seeing no leads\u201D", a: "Budget goes out every month, but rankings, calls and revenue do not move. We diagnose first, then execute." },
];
const industries = [
  ["Real Estate", "Local landing pages and Maps visibility for property searches in your area."],
  ["Healthcare & Clinics", "Patient acquisition through Google Maps ranking and review management."],
  ["Local Services", "Call-driven local SEO for businesses that live on nearby customers."],
  ["Ecommerce", "Technical SEO and product visibility that turns search into sales."],
  ["Professional Services", "Authority and local pack presence for consultants and firms."],
  ["Education", "Search visibility that turns student intent into enrolments."],
  ["Travel & Tourism", "Local and organic SEO for booking-driven travel businesses."],
  ["Your Industry", "Don't see your niche? We work across local sectors. Get a free audit."],
];
const awards = [
  ["Certified SEO Expert", "Google & Semrush Accredited — verified expertise you can trust."],
  ["5.0 Google Rating", "Rated 5.0 by clients on Google Business Profile reviews."],
  ["200+ Listings Ranked", "Google Business listings ranked in competitive local markets worldwide."],
  ["#1 Rankings", "Proven track record ranking #1 in high-density competitive markets."],
];
const startSteps = [
  ["Book Your Free SEO Audit", "Fill in the quick form. We review your rankings, site speed, technical health and Google Business Profile and deliver your audit within 24 hours."],
  ["Receive Your Growth Roadmap", "A clear local SEO plan with priorities, keywords and a realistic timeline — built for your business, not a generic package."],
  ["We Execute & Scale Together", "Execution with transparent reporting. As results compound, we scale what works and optimise continuously."],
];
const caseStudies = [
  { niche: "Real Estate Agency", title: "Real Estate Agency — 310% Increase in Leads", desc: "Deep local landing pages, schema setup and local directory listings to dominate local property searches.", img: "/blog/improve-google-maps-ranking.svg", metrics: [["310%", "Lead Growth"], ["#1", "Top Keyword"], ["Page 4 → #1", "Ranking Jump"]] },
  { niche: "Private Dental Clinic", title: "Private Dental Clinic — 240% Growth in Calls", desc: "Optimized GMB profile structure, resolved duplicate listing issues, and executed a targeted review campaign.", img: "/blog/google-business-profile-optimization.svg", metrics: [["240%", "Call Growth"], ["Top 3", "Local Pack"], ["<15% → Top 3", "Maps Visibility"]] },
];
const detailed = [
  ["Local SEO & Google Maps Ranking", "When nearby customers search for your services, do they find you — or your competitors? Our local SEO covers Google Business Profile optimization, local keyword research, citations, reviews and location pages so you rank in the Google Maps 3-Pack and local search results. Not sure where you stand? Start with a free SEO audit."],
  ["Google Business Profile Optimization", "Your Google Business Profile is your shop window on Maps. We fix categories, services, photos, posts and review strategy, fight listing spam and duplicates, and keep your profile complete and active so nearby customers call you first."],
  ["Technical SEO & Website Performance", "A slow, poorly structured website loses customers every day. We audit crawlability, indexation, sitemap and robots setup, Core Web Vitals and mobile responsiveness — then fix what actually holds your rankings back."],
  ["Web Design & Development", "Modern, fast, mobile-first websites built with SEO in mind from day one — Next.js and WordPress builds engineered for conversions, speed and search performance."],
  ["Content & Keyword Strategy", "Keyword research based on what your customers actually search, intent-based content and internal linking that builds topical authority and keeps you visible as search evolves."],
];
const audiences = [
  "Local service businesses that live on calls and walk-in customers",
  "Clinics, real estate and professional services competing in the Google Maps 3-Pack",
  "Ecommerce and WordPress/Next.js websites that need technical SEO foundations",
  "Businesses across Pakistan, and clients in the USA, UK, Canada and Australia",
];
const whyList = [
  "Certified SEO Expert — Google & Semrush Accredited",
  "200%+ organic growth as the average client result",
  "Local SEO, Google Business Profile and technical SEO under one roof",
  "Direct communication on WhatsApp, Zoom and transparent reporting",
  "Global delivery across Pakistan, the USA, UK, Canada and Australia",
];
const compare = [
  ["Local SEO & Google Maps expertise", "yes", "no"],
  ["Google Business Profile optimization", "yes", "no"],
  ["Technical SEO audits & fixes", "yes", "no"],
  ["Web design & development included", "yes", "no"],
  ["Transparent monthly reporting", "yes", "sometimes"],
  ["No recruitment or training cost", "yes", "no"],
  ["Scales with your growth", "yes", "no"],
  ["Local market knowledge", "yes", "yes"],
];
const processSteps = [
  ["Step 1 — Free Local SEO Audit", "We review your Google Business Profile, rankings, website and competitors."],
  ["Step 2 — Keyword & Market Research", "The local searches your customers make, and who currently wins them."],
  ["Step 3 — Optimization", "Google Business Profile, on-page local SEO, citations and review system."],
  ["Step 4 — Content & Authority", "Service and location pages and local links that build prominence."],
  ["Step 5 — Reporting", "Monthly report on rankings, calls and actions, with next steps. No vanity numbers."],
];
const faqs = [
  ["How much does local SEO cost?", "At Ahmad Local SEO Expert, packages are $149, $299 and $499 per month with no setup fee. International managed local SEO typically starts around $499–$725/month. See our local SEO packages page for full details."],
  ["How long does local SEO take?", "Google Business Profile improvements can show within weeks. Competitive rankings generally take three to six months of consistent work. You get a monthly report so you can see movement from the start."],
  ["Do you guarantee #1 rankings?", "No. No honest agency can guarantee Google rankings, because Google controls the results. What we guarantee is the work itself: an optimized profile, citations, posts, a review system and monthly reporting — all visible to you."],
  ["Is local SEO worth it for a small business?", "Yes, if customers search for your service near them. Local SEO puts your business in Google Maps and the Local Pack, where nearby customers call and visit. Our Basic package at $149/month is built for small businesses."],
  ["What is included in a local SEO package?", "Google Business Profile optimization and posts, local citations, review management, on-page local SEO and a monthly performance report. Higher packages add more keywords, geo-grid tracking, technical SEO and local link building."],
];
const blogPosts = [
  { title: "What Is Local SEO? A Beginner's Guide to Ranking in Google Maps", desc: "Learn what local SEO is, how it works, and why every business needs Google Maps optimization to attract customers.", date: "August 20, 2026", readTime: "8 min read", path: "/blog/what-is-local-seo", image: "/blog/what-is-local-seo.svg" },
  { title: "How to Optimize Your Google Business Profile for Local SEO", desc: "Step-by-step blueprint to optimize your Google Business Profile to rank in the coveted Local 3-Pack.", date: "August 18, 2026", readTime: "7 min read", path: "/blog/google-business-profile-optimization", image: "/blog/google-business-profile-optimization.svg" },
  { title: "What Are Backlinks and Why Are They Important for SEO?", desc: "Understand how backlinks build domain authority, drive referral traffic, and improve Google rankings.", date: "August 15, 2026", readTime: "6 min read", path: "/blog/what-are-backlinks", image: "/blog/what-are-backlinks.svg" },
];

function Head({ n, eyebrow, title, lead }) {
  return (<div>
    <div className="eyebrow">{n ? <span className="n">{n}</span> : null}{eyebrow}</div>
    <h2>{title}</h2>
    {lead ? <p className="lead">{lead}</p> : null}
  </div>);
}

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const updateField = (field, value) => {
    setFormState({ ...formState, [field]: value });
    setFieldErrors({ ...fieldErrors, [field]: undefined });
    setSubmitError(false);
  };
  const leadFields = (values) => ({
    Name: values.name,
    Email: values.email,
    "Phone / WhatsApp": values.phone || "Not provided",
    "Service Needed": values.service || "Not selected",
    Message: values.message,
    Source: "Homepage form",
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { errors, values, isValid } = validateContactForm(formState);
    setFieldErrors(errors);
    if (!isValid) return;
    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await submitLead({ subject: HOME_SUBJECT, fields: leadFields(values), honeypot });
      setSubmitSuccess(true);
      setFormState({ name: "", email: "", phone: "", service: "", message: "" });
    } catch {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main className="cnx">
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid">
          <div>
            <div className="hero-badge"><i /><span>Premium SEO Agency</span></div>
            <h1>Local SEO Services That Turn Google Searches Into <em>Calls</em></h1>
            <p className="hero-desc">Ahmad Local SEO Expert helps small businesses rank in Google Maps and local search — with Google Business Profile optimization, citations, reviews and clear monthly reporting. Packages start at $149/month with no setup fee.</p>
            <div className="hero-buttons">
              <Link href="/seo-audit" className="btn-white btn">Get Your Free SEO Audit <ArrowRight size={16} /></Link>
              <Link href="/packages" className="btn-ghost">View Local SEO Packages</Link>
            </div>
            <div className="hero-review">
              <div className="hero-avatars">{["TN", "UN", "ZR", "SA"].map((a) => <span className="hero-avatar" key={a}>{a}</span>)}</div>
              <div>
                <div><span className="review-stars">★★★★★</span><span className="review-score">5.0</span></div>
                <div className="review-text">Certified SEO Expert · Google &amp; Semrush Accredited · Rated 5.0 on Google</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-circle"><div>
              <MapPin className="big" size={92} />
              <h3>Local Rank Tracker</h3>
              <p>Google Maps · Local Search</p>
            </div></div>
            <div className="float-chip" style={{ top: 36, left: 6 }}><TrendingUp size={18} color="#EA580C" /><span>200%+ Growth<small>Average Client Result</small></span></div>
            <div className="float-chip" style={{ bottom: 52, right: 0, animationDelay: "1.2s" }}><Star size={18} color="#EA580C" /><span>Local SEO Services<small>Ranking #1</small></span></div>
            <div className="float-chip" style={{ bottom: 8, left: 40, animationDelay: "2s" }}><ShieldCheck size={18} color="#EA580C" /><span>Certified SEO Expert<small>Google &amp; Semrush Accredited</small></span></div>
          </div>
        </div>
        <div className="partner-strip"><div className="partner-inner">
          {["Google", "Semrush", "WordPress", "Next.js", "WooCommerce", "Google Maps"].map((p) => <span className="partner-item" key={p}>{p}</span>)}
        </div></div>
      </section>

      {/* QUICK ANSWER + INTRO */}
      <section><div className="wrap">
        <div className="panel">
          <h2 style={{ fontSize: 26, marginTop: 0 }}>What does Ahmad Local SEO Expert do?</h2>
          <p className="lead" style={{ maxWidth: "none" }}>We provide local SEO services for small businesses: Google Business Profile optimization and management, Google Maps ranking work, local citations, review management and on-page local SEO. Monthly packages are $149, $299 and $499 with no setup fee, and every package starts with a free local SEO audit, delivered within 24 hours.</p>
        </div>
        <div style={{ marginTop: 44 }}>
          <Head eyebrow="Local SEO Explained" title="What Is Local SEO and Why Does Your Business Need It?"
            lead="Local SEO is how your business shows up when nearby customers search on Google — in Google Maps, the Local Pack and local search results. When someone searches for a service near them, Google shows businesses based on relevance, distance and prominence. Our local SEO services improve the parts you can control: your Google Business Profile, your website's local pages, your citations and your reviews — so more of those searches turn into calls, direction requests and customers." />
        </div>
      </div></section>

      {/* STATS */}
      <section className="stats-section"><div className="wrap">
        <div className="stats-grid">
          {stats.map((s, i) => (<div className="stats-card" key={i}>
            <div className={i % 2 ? "stats-number alt" : "stats-number"}><CountUp value={s.value} duration={1800} /></div>
            <div className="stats-label">{s.label}</div>
          </div>))}
        </div>
      </div></section>

      {/* MARQUEE */}
      <div className="marquee"><div className="m-track">
        {[...marquee, ...marquee].map((m, i) => <span className="m-item" key={i}>{m}</span>)}
      </div></div>

      {/* 1 EXPERTISE */}
      <section id="services"><div className="wrap">
        <Head n="1" eyebrow="Our Expertise" title="Our Local SEO Services"
          lead="Local SEO services for small businesses, built around Google Business Profile optimization, Google Maps ranking, citations and reviews — with clear monthly reporting." />
        <div className="grid3">
          {services.map((s) => (
            <article className="svc-card" key={s.title}>
              <img src={s.img} alt={s.title} loading="lazy" />
              <div className="svc-body">
                <h3>{s.title}</h3><p>{s.desc}</p>
                <div className="tags">{s.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                <Link href={s.path} className="learn">Learn More <ArrowRight size={15} /></Link>
              </div>
            </article>))}
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 40, flexWrap: "wrap" }}>
          <Link href="/services" className="btn">View All Services <ArrowRight size={16} /></Link>
          <Link href="/packages" className="btn-line">View Local SEO Packages <ArrowRight size={16} /></Link>
        </div>
      </div></section>

      {/* 2 WHY CHOOSE */}
      <section className="tint"><div className="wrap">
        <Head n="2" eyebrow="Why Choose Us" title="Why Businesses Choose Ahmad Local SEO Expert"
          lead="Certified, data-driven local SEO with diagnosis first and honest expectations — no ranking guarantees, just visible work and monthly reporting." />
        <div className="grid4">
          {whyCards.map((c) => (<div className="card" key={c.title}><div className="icon">{c.icon}</div><h3>{c.title}</h3><p>{c.desc}</p></div>))}
        </div>
        <div className="split" style={{ marginTop: 44, alignItems: "start" }}>
          <div className="panel">
            <h3 style={{ fontSize: 22, margin: "0 0 6px" }}>What you get with Ahmad Local SEO Expert:</h3>
            <ul className="tick">
              {["Free SEO audit before you pay anything", "Custom local SEO roadmap for your market", "Transparent monthly reporting", "Direct WhatsApp & Zoom communication", "Local SEO, GBP and technical SEO under one roof"].map((t) => <li key={t}><Check size={17} color="#EA580C" />{t}</li>)}
            </ul>
            <Link href="/seo-audit" className="btn">Get Free Audit Now <ArrowRight size={16} /></Link>
          </div>
          <div className="stats-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
            {stats.map((s, i) => (<div className="stats-card" key={i}><div className={i % 2 ? "stats-number alt" : "stats-number"}><CountUp value={s.value} duration={1800} /></div><div className="stats-label">{s.label}</div></div>))}
          </div>
        </div>
      </div></section>

      {/* 3 BENEFITS */}
      <section><div className="wrap">
        <Head n="3" eyebrow="Benefits" title="Benefits of Choosing a Reliable Local SEO Expert"
          lead="When you partner with Ahmad Local SEO Expert, you gain a strategic growth partner invested in your long-term success — not just a vendor who sends monthly reports." />
        <div className="grid3">
          {benefits.map((b) => (<div className="card" key={b.title}><div className="icon">{b.icon}</div><h3>{b.title}</h3><p>{b.desc}</p></div>))}
        </div>
      </div></section>

      {/* 4 CHALLENGES */}
      <section className="tint"><div className="wrap">
        <Head n="4" eyebrow="Problem → Solution" title="We Solve Your Biggest Local SEO Challenges"
          lead="Every business struggles with different online challenges. Here is how we address the most common roadblocks our clients face before partnering with us." />
        <div className="grid3">
          {challenges.map((c) => (<div className="dark-card" key={c.q}><span className="k">The Challenge</span><h3>{c.q}</h3><p>{c.a}</p></div>))}
        </div>
      </div></section>

      {/* 5 INDUSTRIES */}
      <section><div className="wrap">
        <Head n="5" eyebrow="Industries We Serve" title="Local SEO for Every Industry"
          lead="Whether you are a local service business, an ecommerce brand, or a professional service provider — we have a proven playbook to grow your specific business model." />
        <div className="grid4">
          {industries.map(([t, d]) => (<div className="card" key={t}><h3 style={{ marginTop: 0 }}>{t}</h3><p>{d}</p></div>))}
        </div>
      </div></section>

      {/* 6 AWARDS + REVIEWS */}
      <section className="tint"><div className="wrap">
        <Head n="6" eyebrow="Awards & Recognition" title="Recognised for Excellence in Local SEO"
          lead="Certified expertise, a 5.0 Google rating and a proven track record ranking #1 in competitive metropolitan markets." />
        <div className="grid4">
          {awards.map(([t, d]) => (<div className="card" key={t}><div className="icon"><Award size={24} /></div><h3>{t}</h3><p>{d}</p></div>))}
        </div>
      </div></section>
      <GoogleReviews isDark={false} />

      {/* 7 START */}
      <section><div className="wrap">
        <Head n="7" eyebrow="Start Your Project" title="Why Choose Ahmad Local SEO Expert for Your Next Project?"
          lead="Whether you are launching a new business, scaling an existing brand, or fixing a broken Google listing — here is what makes us a trusted local SEO partner." />
        <ul className="tick" style={{ gridTemplateColumns: "1fr 1fr", display: "grid" }}>
          {whyList.map((t) => <li key={t}><Check size={17} color="#EA580C" />{t}</li>)}
        </ul>
        <h3 style={{ fontSize: 26, margin: "44px 0 0" }}>How we get started — 3 simple steps</h3>
        <div className="steps3" style={{ marginTop: 26 }}>
          {startSteps.map(([t, d], i) => (<div className="step" key={t}><div className="num">{String(i + 1).padStart(2, "0")}</div><h3>{t}</h3><p>{d}</p></div>))}
        </div>
        <div className="cta-band" style={{ marginTop: 44 }}>
          <div><h2>Ready to grow your business online?</h2>
          <p>Tell us about your business and website. We will review your Google Business Profile, rankings and website, and send a clear, actionable plan — before you pay anything.</p></div>
          <Link href="/seo-audit" className="btn-white btn">Claim Your Free SEO Audit <ArrowRight size={16} /></Link>
        </div>
      </div></section>

      {/* 8 FEATURED WORK */}
      <section className="tint"><div className="wrap">
        <Head n="8" eyebrow="Featured Work" title="Real Results. Real Client Data."
          lead="See how we optimize local businesses to capture top Google rankings and turn visibility into calls and leads." />
        <div className="grid2">
          {caseStudies.map((c) => (
            <article className="case-card" key={c.title}>
              <img src={c.img} alt={c.title} loading="lazy" />
              <div className="case-body">
                <div className="eyebrow" style={{ marginBottom: 0 }}>{c.niche}</div>
                <h3>{c.title}</h3><p>{c.desc}</p>
                <div className="case-metrics">{c.metrics.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
                <Link href="/case-studies" className="learn" style={{ marginTop: 20 }}>View Case Study <ArrowRight size={15} /></Link>
              </div>
            </article>))}
        </div>
      </div></section>

      {/* AGENCY INTRO + DETAILED SERVICES */}
      <section><div className="wrap">
        <Head eyebrow="Premium SEO Agency" title="A Growth-Focused Local SEO Agency"
          lead="Where Brands Meet Growth. Ahmad Local SEO Expert delivers local SEO services globally — Google Business Profile optimization, Google Maps ranking, citations, reviews and technical SEO — with direct client communication via Zoom, WhatsApp and transparent monthly reporting." />
        <h3 style={{ fontSize: 28, margin: "48px 0 6px" }}>Local SEO Services That Drive Real Business Results</h3>
        <p className="lead">Every service we offer is tied to one outcome: growth. Not just traffic, not just impressions — actual growth in enquiries, leads and revenue.</p>
        <div style={{ marginTop: 20 }}>
          {detailed.map(([t, d], i) => (
            <div className="svc-row" key={t}>
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <div><h3>{t}</h3><p>{d}</p></div>
            </div>))}
        </div>
      </div></section>

      {/* WHO / WHY + TABLE */}
      <section className="tint"><div className="wrap">
        <div className="split" style={{ alignItems: "start" }}>
          <div><Head eyebrow="Who We Work With" title="Built for Businesses That Depend on Local Customers" />
            <ul className="tick">{audiences.map((a) => <li key={a}><Check size={17} color="#EA580C" />{a}</li>)}</ul></div>
          <div><Head eyebrow="Why Choose Us" title="Why Businesses Choose Ahmad Local SEO Expert" />
            <ul className="tick">{whyList.map((a) => <li key={a}><Star size={17} color="#EA580C" />{a}</li>)}</ul></div>
        </div>
        <h3 style={{ fontSize: 28, margin: "56px 0 0" }}>Premium SEO Agency vs. Managing SEO In-House</h3>
        <table><thead><tr><th>Factor</th><th>Ahmad Local SEO Expert</th><th>In-House / DIY</th></tr></thead>
          <tbody>{compare.map(([f, a, b]) => (
            <tr key={f}><td><strong>{f}</strong></td>
              <td className="check"><Check size={16} style={{ verticalAlign: "-3px" }} /> Yes</td>
              <td className={b === "yes" ? "check" : b === "sometimes" ? "warn" : "cross"}>
                {b === "yes" ? <Check size={16} style={{ verticalAlign: "-3px" }} /> : b === "sometimes" ? <Minus size={16} style={{ verticalAlign: "-3px" }} /> : <X size={16} style={{ verticalAlign: "-3px" }} />}
                {" "}{b === "yes" ? "Yes" : b === "sometimes" ? "Sometimes" : "No"}</td></tr>))}
          </tbody></table>
      </div></section>

      {/* PROCESS */}
      <section><div className="wrap">
        <Head eyebrow="How We Work" title="How Our Local SEO Process Works"
          lead="A proven 5-step framework: audit, research, optimization, authority and monthly reporting." />
        <div style={{ marginTop: 16 }}>
          {processSteps.map(([t, d], i) => (
            <div className="svc-row" key={t}><div className="num">{String(i + 1).padStart(2, "0")}</div>
              <div><h3>{t}</h3><p>{d}</p></div></div>))}
        </div>
      </div></section>

      {/* PACKAGES TEASER */}
      <section><div className="wrap">
        <Head eyebrow="Local SEO Packages" title="Local SEO Packages From $149/Month"
          lead="Transparent pricing, no setup fee. For comparison, international managed local SEO typically starts around $499–$725/month." />
        <div className="grid3" style={{ marginTop: 36 }}>
          {[
            ["Basic", "$149/month", "Google Business Profile optimization, GBP posts, citations and a monthly performance report.", false],
            ["Standard", "$299/month", "Everything in Basic, more keywords tracked, review system and geo-grid rank tracking.", true],
            ["Premium", "$499/month", "Everything in Standard, technical SEO, schema, local link building and a monthly strategy call.", false],
          ].map(([name, price, desc, popular]) => (
            <div className="card" key={name}>
              {popular ? <div className="eyebrow" style={{ marginBottom: 8 }}>Most Popular</div> : null}
              <h3 style={{ marginTop: 0 }}>{name}</h3>
              <div className="stats-number" style={{ fontSize: 34 }}>{price}</div>
              <p>{desc}</p>
            </div>))}
        </div>
        <div style={{ marginTop: 36 }}>
          <Link href="/packages" className="btn">Compare Local SEO Packages <ArrowRight size={16} /></Link>
        </div>
      </div></section>

      {/* BLOG */}
      <section className="tint"><div className="wrap">
        <Head eyebrow="SEO Resources" title="Latest Local SEO Insights" />
        <div className="grid3">
          {blogPosts.map((b) => (
            <article className="svc-card" key={b.path}>
              <img src={b.image} alt={b.title} loading="lazy" />
              <div className="svc-body">
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>{b.date} · {b.readTime}</div>
                <h3 style={{ fontSize: 19 }}>{b.title}</h3><p>{b.desc}</p>
                <Link href={b.path} className="learn" style={{ marginTop: 16 }}><BookOpen size={15} /> Read Full Article</Link>
              </div>
            </article>))}
        </div>
      </div></section>

      {/* 9 FAQ + AUDIT FORM */}
      <section id="contact"><div className="wrap">
        <Head n="9" eyebrow="FAQs" title="Local SEO Questions, Answered" />
        <div style={{ marginTop: 36, maxWidth: 920 }}>
          {faqs.map(([q, a]) => (<details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>))}
        </div>
        <div className="split" style={{ marginTop: 64, alignItems: "start" }}>
          <div>
            <Head eyebrow="Get Free Audit Now" title="Get Your Free Local SEO Audit"
              lead="Tell us about your business and website. We will review your Google Business Profile, rankings and website, and send a clear, actionable plan — before you pay anything." />
            <div style={{ marginTop: 28 }}>
              <div className="contact-card"><div className="icon"><Phone size={22} /></div><div><h3>Phone Number</h3><p><a href="tel:+923196902479" style={{ color: "inherit" }}>+92 319 6902479</a></p></div></div>
              <div className="contact-card"><div className="icon"><Mail size={22} /></div><div><h3>Email Address</h3><p>musk01615@gmail.com</p></div></div>
              <div className="contact-card"><div className="icon"><MapPin size={22} /></div><div><h3>Location</h3><p>Serving clients worldwide</p></div></div>
            </div>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line"><MessageSquare size={16} /> Chat on WhatsApp Now</a>
          </div>
          <form className="form" onSubmit={handleSubmit} noValidate>
            {submitSuccess ? (<>
              <p role="status" style={{ color: "#EA580C", fontWeight: 700 }}>Thank you! Your request has been received. We will contact you shortly.</p>
              <button type="button" className="btn-line" style={{ marginTop: 16 }} onClick={() => setSubmitSuccess(false)}>Send Another Message</button>
            </>) : (<>
              <div className="form-grid">
                <div><label>Your Name</label><input required name="name" autoComplete="name" placeholder="Name" aria-invalid={Boolean(fieldErrors.name)} value={formState.name} onChange={(e) => updateField("name", e.target.value)} />{fieldErrors.name && <p role="alert" style={{ color: "#C2410C", fontSize: 13, margin: "-8px 0 12px" }}>{fieldErrors.name}</p>}</div>
                <div><label>Email Address</label><input required type="email" name="email" autoComplete="email" placeholder="Email" aria-invalid={Boolean(fieldErrors.email)} value={formState.email} onChange={(e) => updateField("email", e.target.value)} />{fieldErrors.email && <p role="alert" style={{ color: "#C2410C", fontSize: 13, margin: "-8px 0 12px" }}>{fieldErrors.email}</p>}</div>
                <div><label>Phone Number</label><input name="phone" autoComplete="tel" placeholder="+92 ..." aria-invalid={Boolean(fieldErrors.phone)} value={formState.phone} onChange={(e) => updateField("phone", e.target.value)} />{fieldErrors.phone && <p role="alert" style={{ color: "#C2410C", fontSize: 13, margin: "-8px 0 12px" }}>{fieldErrors.phone}</p>}</div>
                <div><label>Service Needed</label>
                  <select name="service" value={formState.service} onChange={(e) => updateField("service", e.target.value)}>
                    <option value="">Select a service</option>
                    <option>Local SEO Services</option><option>Google Business Profile Optimization</option>
                    <option>Technical SEO</option><option>Web Design & Development</option><option>Full SEO Strategy</option>
                  </select></div>
              </div>
              <label>Your Message</label>
              <textarea required name="message" rows={4} placeholder="Describe your business and website URL" aria-invalid={Boolean(fieldErrors.message)} value={formState.message} onChange={(e) => updateField("message", e.target.value)} />
              {fieldErrors.message && <p role="alert" style={{ color: "#C2410C", fontSize: 13, margin: "-8px 0 12px" }}>{fieldErrors.message}</p>}
              {/* Honeypot: hidden from people, bots that fill it are dropped. */}
              <input type="text" name="_honey" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} />
              {submitError && (
                <p role="alert" style={{ color: "#C2410C", fontSize: 14, lineHeight: 1.6, marginBottom: 14 }}>
                  Sorry, your message could not be sent just now. Please try again, or{" "}
                  <a href={mailtoFallback(HOME_SUBJECT, leadFields(validateContactForm(formState).values))} style={{ color: "#EA580C", fontWeight: 700 }}>send it by email instead</a>{" "}
                  or message us on <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" style={{ color: "#EA580C", fontWeight: 700 }}>WhatsApp</a>.
                </p>
              )}
              <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center" }} disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send Message"}</button>
            </>)}
          </form>
        </div>
      </div></section>
    </main>
  );
}
