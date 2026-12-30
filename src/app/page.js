"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, X, Star, MapPin, Search, TrendingUp, ShieldCheck, Users, BarChart3, Target, Globe, Award, Phone, Mail, MessageSquare, BookOpen, Minus } from "lucide-react";
import CountUp from "@/components/CountUp";
import GoogleReviews from "@/components/GoogleReviews";
import "./cnx.css";

const services = [
  { title: "Local SEO Services", desc: "Dominate the Google Maps 3-Pack and regional searches in Multan and across Pakistan with localized optimization that turns searches into calls.", path: "/services/local-seo", img: "/blog/what-is-local-seo.svg", tags: ["Maps 3-Pack", "Local Schema", "Citations"] },
  { title: "Google Business Profile Optimization", desc: "Complete audit and ongoing optimization of your Google Business Profile — categories, services, photos, posts and reviews — for higher Maps rankings.", path: "/services/google-business-profile", img: "/blog/google-business-profile-optimization.svg", tags: ["GMB Audit", "Reviews", "Spam Fighting"] },
  { title: "Organic SEO Services", desc: "Comprehensive organic SEO to build long-term traffic and topical authority — keyword strategy, intent-based content and internal linking.", path: "/services/seo", img: "/blog/how-to-find-right-keywords.svg", tags: ["Keyword Research", "Content", "Link Building"] },
  { title: "Technical SEO Audits & Fixes", desc: "Speed up your site, fix crawl and indexation errors, and improve Core Web Vitals so Google can crawl and rank every page.", path: "/services/technical-seo", img: "/blog/technical-seo-checklist.svg", tags: ["Site Speed", "Sitemap", "Indexation"] },
  { title: "Custom Web Design & UI/UX", desc: "Modern, high-converting interfaces engineered for speed, mobile-first UX and aesthetic authority.", path: "/services/web-design", img: "/blog/seo-friendly-content.svg", tags: ["Mobile-First", "CRO", "Clean Layouts"] },
  { title: "Custom Web Development", desc: "Scalable, secure Next.js and WordPress websites engineered for rapid performance and flawless SEO from day one.", path: "/services/web-development", img: "/blog/top-free-seo-tools.svg", tags: ["Next.js", "WordPress", "Fast Load"] },
];
const stats = [
  { value: "200+", label: "Multan GMB Listings Ranked" },
  { value: "98%", label: "Success Retention Rate" },
  { value: "5M+", label: "Organic Impressions Driven" },
  { value: "7+ Years", label: "Search Marketing Experience" },
];
const marquee = ["Local SEO Multan", "Google Maps Ranking", "Google Business Profile", "Technical SEO", "Keyword Research", "Web Development", "Content Writing", "Link Building"];
const whyCards = [
  { icon: <Search size={24} />, title: "Diagnostic-First Methodology", desc: "We audit your rankings, Google Business Profile and competitors before recommending any strategy. Every action is backed by real data, not assumptions." },
  { icon: <TrendingUp size={24} />, title: "ROI-Focused Strategies", desc: "Every campaign is tied to calls, leads and revenue — not vanity numbers that do not grow your business." },
  { icon: <ShieldCheck size={24} />, title: "100% White-Hat Practices", desc: "Google-approved techniques only. No shortcuts and no black-hat risks — your rankings are built sustainably to last." },
  { icon: <Users size={24} />, title: "Direct Expert Attention", desc: "You deal directly with the specialist doing the work — no handoffs, no junior staff confusion, just consistent expert attention." },
];
const benefits = [
  { icon: <BarChart3 size={24} />, title: "Measurable Business Growth", desc: "Clear growth in rankings, calls, leads and revenue — tracked and reported, not just activity reports." },
  { icon: <Target size={24} />, title: "Competitive Market Advantage", desc: "Deep competitor analysis and positioning helps you outrank rivals in Google Maps and local search." },
  { icon: <Award size={24} />, title: "Certified, Data-Driven Decisions", desc: "Certified SEO Expert — Google & Semrush Accredited. Decisions come from search data, not generic templates." },
  { icon: <Globe size={24} />, title: "Local & Global Expertise", desc: "Headquartered in Multan, serving Pakistan and clients in the USA, UK, Canada and Australia." },
  { icon: <ShieldCheck size={24} />, title: "Transparent Reporting", desc: "Transparent dashboard tracking and monthly reporting — you always know what is being done and why." },
  { icon: <TrendingUp size={24} />, title: "200%+ Organic Growth", desc: "200%+ organic growth as the average client result, built on local SEO, GBP and technical foundations." },
];
const challenges = [
  { q: "\u201CMy business does not show on Google Maps\u201D", a: "Customers in Multan search nearby, but your listing is buried below competitors in the Local Pack — bleeding potential customers every day." },
  { q: "\u201CMy website gets zero traffic from Google\u201D", a: "Your website is invisible in search results while competitors rank for your keywords and take the calls and enquiries." },
  { q: "\u201CI am spending on marketing but seeing no leads\u201D", a: "Budget goes out every month, but rankings, calls and revenue do not move. We diagnose first, then execute." },
];
const industries = [
  ["Real Estate", "Local landing pages and Maps visibility for property searches in Multan."],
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
  ["200+ Listings Ranked", "Multan GMB listings ranked in competitive local markets."],
  ["#1 Rankings", "Proven track record ranking #1 in high-density competitive markets."],
];
const startSteps = [
  ["Book Your Free SEO Audit", "Fill in the quick form. We review your rankings, site speed, technical health and Google Business Profile before your call."],
  ["Receive Your Growth Roadmap", "A clear local SEO plan with priorities, keywords and a realistic timeline — built for your business, not a generic package."],
  ["We Execute & Scale Together", "Execution with transparent reporting. As results compound, we scale what works and optimise continuously."],
];
const caseStudies = [
  { niche: "Real Estate Agency · Multan", title: "Real Estate Agency in Multan — 310% Increase in Leads", desc: "Deep local landing pages, schema setup and local directory listings to dominate local property searches.", img: "/blog/improve-google-maps-ranking.svg", metrics: [["310%", "Lead Growth"], ["#1", "Top Keyword"], ["Page 4 → #1", "Ranking Jump"]] },
  { niche: "Private Dental Clinic · Multan", title: "Private Dental Clinic — 240% Growth in Calls", desc: "Optimized GMB profile structure, resolved duplicate listing issues, and executed a targeted review campaign.", img: "/blog/google-business-profile-optimization.svg", metrics: [["240%", "Call Growth"], ["Top 3", "Local Pack"], ["<15% → Top 3", "Maps Visibility"]] },
];
const detailed = [
  ["Local SEO & Google Maps Ranking", "When customers in Multan search for your services, do they find you — or your competitors? Our local SEO covers Google Business Profile optimization, local keyword research, citations, reviews and location pages so you dominate the Google Maps 3-Pack and local search results. Not sure where you stand? Start with a free SEO audit."],
  ["Google Business Profile Optimization", "Your Google Business Profile is your shop window on Maps. We fix categories, services, photos, posts and review strategy, fight listing spam and duplicates, and keep your profile complete and active so nearby customers call you first."],
  ["Technical SEO & Website Performance", "A slow, poorly structured website loses customers every day. We audit crawlability, indexation, sitemap and robots setup, Core Web Vitals and mobile responsiveness — then fix what actually holds your rankings back."],
  ["Web Design & Development", "Modern, fast, mobile-first websites built with SEO in mind from day one — Next.js and WordPress builds engineered for conversions, speed and search performance."],
  ["Content & Keyword Strategy", "Keyword research based on what your customers actually search, intent-based content and internal linking that builds topical authority and keeps you visible as search evolves."],
];
const audiences = [
  "Local service businesses in Multan that live on calls and walk-in customers",
  "Clinics, real estate and professional services competing in the Google Maps 3-Pack",
  "Ecommerce and WordPress/Next.js websites that need technical SEO foundations",
  "Businesses across Pakistan, and clients in the USA, UK, Canada and Australia",
];
const whyList = [
  "Certified SEO Expert — Google & Semrush Accredited",
  "200%+ organic growth as the average client result",
  "Local SEO, Google Business Profile and technical SEO under one roof",
  "Direct communication on WhatsApp, Zoom and transparent reporting",
  "Headquartered in Multan, Pakistan, with global delivery",
];
const compare = [
  ["Local SEO & Google Maps expertise", "yes", "no"],
  ["Google Business Profile optimization", "yes", "no"],
  ["Technical SEO audits & fixes", "yes", "no"],
  ["Web design & development included", "yes", "no"],
  ["Transparent monthly reporting", "yes", "sometimes"],
  ["No recruitment or training cost", "yes", "no"],
  ["Scales with your growth", "yes", "no"],
  ["Multan market knowledge", "yes", "yes"],
];
const processSteps = [
  ["Step 1 — Deep Local SEO Audit", "We analyze your current rankings, citations, GMB profile and competitor landscape in Multan."],
  ["Step 2 — Keyword & Market Research", "Identify the highest-value local keywords your Multan customers are searching for."],
  ["Step 3 — On-Page & Technical Optimization", "Optimize website structure, meta tags and content for local search relevance."],
  ["Step 4 — Citation & Link Building", "Build authoritative local citations and earn backlinks from relevant Pakistani websites."],
  ["Step 5 — Monitoring & Reporting", "Track rankings, traffic and leads with transparent monthly reports and strategy adjustments."],
];
const faqs = [
  ["How long does local SEO take to show results?", "Google Business Profile improvements can show within weeks. Competitive organic rankings generally take three to six months of consistent work. We track leading indicators from day one so you always know where things stand."],
  ["Do you guarantee #1 ranking on Google Maps?", "No honest specialist can guarantee a permanent #1 position — rankings depend on relevance, distance and prominence. What we guarantee is proven methodology, transparent reporting and work built to last."],
  ["What is included in the free SEO audit?", "A manual review of your keyword rankings, page speed, technical SEO health and Google Business Profile setup, with a clear, actionable growth roadmap."],
  ["Do you work with businesses outside Multan?", "Yes. We are headquartered in Multan and serve businesses across Pakistan, plus clients in the USA, UK, Canada and Australia — everything runs online through WhatsApp, Zoom and shared reporting."],
  ["Can you fix a suspended or duplicate Google Business Profile?", "Yes — profile audits, duplicate listing resolution and Maps spam fighting are part of our Google Business Profile optimization service."],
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault(); setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitSuccess(true); setFormState({ name: "", email: "", phone: "", service: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 4000); }, 1500);
  };
  return (
    <main className="cnx">
      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid">
          <div>
            <div className="hero-badge"><i /><span>Premium SEO Agency · Multan, Pakistan</span></div>
            <h1>Local SEO Expert in Multan – Dominate Your Market with <em>Precision SEO</em></h1>
            <p className="hero-desc">Double your organic leads and traffic. I help local businesses in Multan and across Pakistan rank on the first page of Google through professional Local SEO services and Google Business Profile optimization.</p>
            <div className="hero-buttons">
              <Link href="/seo-audit" className="btn-white btn">Get Your Free SEO Audit <ArrowRight size={16} /></Link>
              <Link href="/services" className="btn-ghost">Explore Services</Link>
            </div>
            <div className="hero-review">
              <div className="hero-avatars">{["TN", "UN", "ZR", "SA"].map((a) => <span className="hero-avatar" key={a}>{a}</span>)}</div>
              <div>
                <div><span className="review-stars">★★★★★</span><span className="review-score">5.0</span></div>
                <div className="review-text">Certified Google SEO Expert · Google &amp; Semrush Accredited</div>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-circle"><div>
              <MapPin className="big" size={92} />
              <h3>Local Rank Tracker</h3>
              <p>Google Maps · Multan, PK</p>
            </div></div>
            <div className="float-chip" style={{ top: 36, left: 6 }}><TrendingUp size={18} color="#EA580C" /><span>200%+ Growth<small>Average Client Result</small></span></div>
            <div className="float-chip" style={{ bottom: 52, right: 0, animationDelay: "1.2s" }}><Star size={18} color="#EA580C" /><span>SEO Expert in Multan<small>Ranking #1</small></span></div>
            <div className="float-chip" style={{ bottom: 8, left: 40, animationDelay: "2s" }}><ShieldCheck size={18} color="#EA580C" /><span>Certified SEO Expert<small>Google &amp; Semrush Accredited</small></span></div>
          </div>
        </div>
        <div className="partner-strip"><div className="partner-inner">
          {["Google", "Semrush", "WordPress", "Next.js", "WooCommerce", "Google Maps"].map((p) => <span className="partner-item" key={p}>{p}</span>)}
        </div></div>
      </section>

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
        <Head n="1" eyebrow="Our Expertise" title="Our Proficiency in Local SEO & Online Marketing"
          lead="Ahmad Local SEO Expert brings together SEO expertise, data-driven strategy and technical execution — helping businesses in Multan and across Pakistan grow online and turn visibility into measurable revenue." />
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
          <Link href="/services/local-seo-multan" className="btn-line">Local SEO Expert in Multan <ArrowRight size={16} /></Link>
        </div>
      </div></section>

      {/* 2 WHY CHOOSE */}
      <section className="tint"><div className="wrap">
        <Head n="2" eyebrow="Why Choose Us" title="Why Choose Ahmad Local SEO Expert as Your SEO Partner?"
          lead="Choosing the right local SEO expert in Multan can make or break your online growth. We diagnose first, strategise second, and deliver measurable outcomes." />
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
        <Head n="3" eyebrow="Benefits" title="Benefits of Choosing a Reliable Local SEO Expert in Multan"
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
          lead="Whether you are a local business in Multan, an ecommerce brand, or a service provider — we have a proven playbook to grow your specific business model." />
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
          lead="Whether you are launching a new business, scaling an existing brand, or fixing a broken Google listing — here is what makes us the preferred local SEO partner in Multan." />
        <ul className="tick" style={{ gridTemplateColumns: "1fr 1fr", display: "grid" }}>
          {whyList.map((t) => <li key={t}><Check size={17} color="#EA580C" />{t}</li>)}
        </ul>
        <h3 style={{ fontSize: 26, margin: "44px 0 0" }}>How we get started — 3 simple steps</h3>
        <div className="steps3" style={{ marginTop: 26 }}>
          {startSteps.map(([t, d], i) => (<div className="step" key={t}><div className="num">{String(i + 1).padStart(2, "0")}</div><h3>{t}</h3><p>{d}</p></div>))}
        </div>
        <div className="cta-band" style={{ marginTop: 44 }}>
          <div><h2>Ready to grow your business online?</h2>
          <p>Join businesses across Multan and Pakistan who trust Ahmad Local SEO Expert for local search growth. Start with a free audit — before you pay anything.</p></div>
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
        <Head eyebrow="Premium SEO Agency" title="Pakistan's Growth-Focused Local SEO Agency"
          lead="Where Brands Meet Growth. Ahmad Local SEO Expert is headquartered in Multan, Pakistan, with global delivery capabilities — over 51 integrated service specializations spanning SEO, design, development & paid ads, with direct client communication via Zoom, WhatsApp and transparent dashboard tracking." />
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
          <div><Head eyebrow="Why Choose Us" title="Why Businesses in Pakistan Choose Ahmad Local SEO Expert" />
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
        <Head eyebrow="How We Work" title="Our Working Process"
          lead="A proven 5-step framework to take your Multan business from invisible to #1 on Google." />
        <div style={{ marginTop: 16 }}>
          {processSteps.map(([t, d], i) => (
            <div className="svc-row" key={t}><div className="num">{String(i + 1).padStart(2, "0")}</div>
              <div><h3>{t}</h3><p>{d}</p></div></div>))}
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
        <Head n="9" eyebrow="FAQs" title="Common Questions About Local SEO in Pakistan" />
        <div style={{ marginTop: 36, maxWidth: 920 }}>
          {faqs.map(([q, a]) => (<details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>))}
        </div>
        <div className="split" style={{ marginTop: 64, alignItems: "start" }}>
          <div>
            <Head eyebrow="Get Free Audit Now" title="Claim Your Free SEO Audit Consultation"
              lead="Fill out the form with details of your business and website. I will manually review your site speed, keyword rankings and Google Business Profile setup to provide a free actionable growth roadmap." />
            <div style={{ marginTop: 28 }}>
              <div className="contact-card"><div className="icon"><Phone size={22} /></div><div><h3>Phone Number</h3><p><a href="tel:+923196902479" style={{ color: "inherit" }}>+92 319 6902479</a></p></div></div>
              <div className="contact-card"><div className="icon"><Mail size={22} /></div><div><h3>Email Address</h3><p>musk01615@gmail.com</p></div></div>
              <div className="contact-card"><div className="icon"><MapPin size={22} /></div><div><h3>Location</h3><p>Multan, Punjab, Pakistan &amp; Globally</p></div></div>
            </div>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line"><MessageSquare size={16} /> Chat on WhatsApp Now</a>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            {submitSuccess ? <p style={{ color: "#EA580C", fontWeight: 700 }}>Thank you! Your request has been received. We will contact you shortly.</p> : (<>
              <div className="form-grid">
                <div><label>Your Name</label><input required placeholder="Name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} /></div>
                <div><label>Email Address</label><input required type="email" placeholder="Email" value={formState.email} onChange={(e) => setFormState({ ...formState, email: e.target.value })} /></div>
                <div><label>Phone Number</label><input placeholder="+92 ..." value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} /></div>
                <div><label>Service Needed</label>
                  <select value={formState.service} onChange={(e) => setFormState({ ...formState, service: e.target.value })}>
                    <option value="">Select a service</option>
                    <option>Local SEO Services</option><option>Google Business Profile Optimization</option>
                    <option>Technical SEO</option><option>Web Design & Development</option><option>Full SEO Strategy</option>
                  </select></div>
              </div>
              <label>Your Message</label>
              <textarea required rows={4} placeholder="Describe your business and website URL" value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })} />
              <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center" }} disabled={isSubmitting}>{isSubmitting ? "Sending..." : "Send Message"}</button>
            </>)}
          </form>
        </div>
      </div></section>
    </main>
  );
}
