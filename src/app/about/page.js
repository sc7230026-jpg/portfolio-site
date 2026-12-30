import Link from "next/link";
import { ArrowRight, Check, Phone, Mail, MapPin, MessageSquare, Award } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import FaqSection from "@/components/FaqSection";
import { portfolioProjects } from "@/data/portfolioData";
import "../cnx.css";

export const metadata = {
  title: "About Ahmad Local SEO Expert | Local SEO Agency Based in Multan",
  description: "Meet Ahmad Local SEO Expert, founded by Rana Ahmad in Multan, Pakistan. Local SEO, Google Business Profile optimization and web design for small businesses in Pakistan, the USA, UK, Canada and Australia — with transparent monthly reporting.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/about" },
};

const heroStats = [
  ["150+", "Successful Global Campaigns"],
  ["5.0 ★", "Google Review Rating"],
  ["300%+", "Average Traffic Growth"],
  ["5+", "Countries Served"],
];
const servicePills = ["Local SEO & Google Maps", "Google Business Profile", "Technical SEO", "Keyword Research", "Web Design & Development", "Content & Link Building"];
const journey = [
  { n: "01", year: "Multan", title: "Headquartered in Multan, Pakistan", body: "Ahmad Local SEO Expert operates from Multan with global delivery capabilities — built on one belief: local businesses deserve real, measurable growth from Google, not vanity metrics and empty promises.", tags: ["Multan-Based", "Global Delivery", "Mission-Led"], side: "Multan, Pakistan", sideSub: "Headquarters & operations — honest about who we are and where we operate" },
  { n: "02", year: "Services", title: "SEO, Design, Development & Paid Ads", body: "Local SEO is the specialism, supported by technical SEO, web design, development and advertising services when a client needs them — coordinated under one roof.", tags: ["SEO", "Design", "Development", "Paid Ads"], side: "Supporting Services", sideSub: "SEO, design, development & paid ads under one roof" },
  { n: "03", year: "Direct", title: "Direct Communication, Transparent Tracking", body: "Direct client communication via Zoom, WhatsApp and transparent dashboard tracking. You always know exactly what we are doing, why we are doing it, and what it is producing.", tags: ["WhatsApp", "Zoom", "Transparent Reports"], side: "Direct Access", sideSub: "No handoffs — talk to the specialist doing the work" },
  { n: "04", year: "#1", title: "Ranking #1 in Competitive Markets", body: "A proven track record ranking #1 in high-density competitive metropolitan markets — from Google Maps 3-Pack visibility in Multan to organic rankings for clients in the USA, UK, Canada and Australia.", tags: ["Maps 3-Pack", "#1 Rankings", "5 Countries"], side: "5.0 ★ Google Rating", sideSub: "USA · UK · Canada · Australia · Pakistan" },
];
const pillars = [
  ["Data-Driven Precision", "No guesswork or vanity metrics. Every SEO tactic, keyword map and ad spend is calibrated against actual revenue and conversion data."],
  ["100% White-Hat Standards", "Strict adherence to Google Search Essentials and Helpful Content guidelines, ensuring your domain builds lasting, penalty-proof authority."],
  ["Full-Stack Technical Depth", "Combining forensic SEO expertise with modern web engineering (Next.js, React, WordPress) so technical bottlenecks never stand in the way of ranking."],
  ["Transparent Remote Delivery", "Direct communication with senior specialists, scheduled overlap calls for US/UK/AU time zones, and clear bi-weekly sprint reporting."],
];
const milestones = [
  ["150+", "Successful Global Campaigns"],
  ["5.0 ★", "Google Review Rating"],
  ["300%+", "Average Traffic Growth"],
  ["5+", "Countries Served (USA, UK, CA, AU, PK)"],
  ["200+", "Multan GMB Listings Ranked"],
];
const process = [
  ["Deep Local SEO Audit", "We analyze your current rankings, citations, Google Business Profile and competitor landscape in your market."],
  ["Keyword & Market Research", "Identify the local keywords your customers actually search for in your service area."],
  ["On-Page & Technical Optimization", "Optimize website structure, meta tags and content for local search relevance."],
  ["Citation & Link Building", "Build consistent local citations and earn relevant local mentions and links in your market."],
  ["Monitoring & Reporting", "Track rankings, traffic and leads with transparent monthly reports and strategy adjustments."],
];

const aboutFaqs = [
  ["Where is Ahmad Local SEO Expert based?", "Ahmad Local SEO Expert is based in Multan, Punjab, Pakistan and works online with clients in Pakistan and internationally. We do not use fake overseas addresses or pretend to have offices we do not operate."],
  ["Who founded Ahmad Local SEO Expert?", "Ahmad Local SEO Expert was founded by Rana Ahmad, who leads the local SEO work and client communication directly."],
  ["Who will work on my account?", "You communicate directly with the specialist handling your work by WhatsApp, call and email, with monthly reporting on the work completed and the changes measured."],
  ["Do you work outside Pakistan?", "Yes. Local SEO work — Google Business Profile, citations, reviews, service pages and reporting — is delivered remotely for clients in the USA, UK, Canada, Australia and other countries."],
  ["How do reporting and communication work?", "Communication is by WhatsApp, call and email, open 24/7 for messages. Monthly reports cover work completed, rankings and profile activity tracked, and the next steps."],
];
const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://ahmad-local-seo-expert.vercel.app/about#webpage",
  url: "https://ahmad-local-seo-expert.vercel.app/about",
  name: "About Ahmad Local SEO Expert",
  about: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
  mainEntity: {
    "@type": "Person",
    name: "Rana Ahmad",
    jobTitle: "Founder, Local SEO Expert",
    worksFor: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
  },
};
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://ahmad-local-seo-expert.vercel.app/about" },
  ],
};

function Head({ eyebrow, title, lead }) {
  return (<div>
    <div className="eyebrow">{eyebrow}</div>
    <h2>{title}</h2>
    {lead ? <p className="lead">{lead}</p> : null}
  </div>);
}

export default function AboutPage() {
  return (
    <main className="cnx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge"><i /><span>About Ahmad Local SEO Expert</span></div>
            <h1>About Ahmad Local SEO Expert</h1>
            <p className="hero-desc">Ahmad Local SEO Expert is a local SEO agency founded by Rana Ahmad and based in Multan, Punjab, Pakistan. We help small businesses get found on Google and Google Maps through Google Business Profile optimization, citations, reviews and service pages, with local SEO packages from $149/month and no setup fee.</p>
            <ul className="tick" style={{ margin: "0 0 28px" }}>
              {["Certified SEO Expert — Google & Semrush Accredited", "Headquartered in Multan, serving Pakistan & worldwide", "Transparent reporting, measurable outcomes", "Direct communication — WhatsApp, Zoom, dashboards"].map((t) => <li key={t}><Check size={17} color="#EA580C" />{t}</li>)}
            </ul>
            <div className="hero-buttons">
              <Link href="/seo-audit" className="btn-white btn">Get Free Audit <ArrowRight size={16} /></Link>
              <Link href="/services" className="btn-ghost">Explore Our Services</Link>
            </div>
          </div>
          <div className="img-panel" style={{ position: "relative", zIndex: 1 }}>
            <img src="/about-ahmad-office.svg" alt="Ahmad Local SEO Expert office in Multan" />
          </div>
        </div>
        <div className="partner-strip"><div className="partner-inner">
          {heroStats.map(([v, l]) => <span className="partner-item" key={l}><strong style={{ color: "var(--navy)" }}>{v}</strong> {l}</span>)}
        </div></div>
      </section>

      {/* WHO WE ARE */}
      <section><div className="wrap">
        <div className="split" style={{ alignItems: "start" }}>
          <div>
            <Head eyebrow="Who We Are" title="Pakistan's Growth-Focused Local SEO Agency"
              lead="Ahmad Local SEO Expert was built on one belief: that businesses in Pakistan deserve better digital marketing. Not generic packages and vanity metrics, but real specialists, real strategy, and real measurable results. We empower ambitious local businesses, growing startups, and global enterprises to dominate search engines and scale inbound revenue." />
            <p className="lead" style={{ marginTop: 16 }}>We believe in 100% honesty about who we are and where we operate. We never use fake overseas addresses or pretend to have storefronts we do not own.</p>
            <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap" }}>
              <Link href="/contact" className="btn">Start Your Project <ArrowRight size={16} /></Link>
              <Link href="/services" className="btn-line">SEO Services <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="panel">
            <h3 style={{ fontSize: 22, margin: "0 0 16px" }}>What We Cover</h3>
            <div className="tags" style={{ margin: 0 }}>
              {servicePills.map((s) => <span className="tag" key={s} style={{ fontSize: 13, padding: "8px 16px" }}>{s}</span>)}
            </div>
            <ul className="tick">
              <li><Phone size={17} color="#EA580C" /><a href="tel:+923196902479" style={{ color: "inherit" }}>+92 319 6902479</a></li>
              <li><Mail size={17} color="#EA580C" />musk01615@gmail.com</li>
              <li><MapPin size={17} color="#EA580C" />Multan, Punjab, Pakistan &amp; Globally</li>
            </ul>
          </div>
        </div>
      </div></section>

      {/* JOURNEY */}
      <section className="tint"><div className="wrap">
        <Head eyebrow="Our Journey" title="The Ahmad Local SEO Expert Story"
          lead="Built in Multan, serving clients across Pakistan and internationally — every milestone shaped how we work today." />
        <div style={{ marginTop: 20 }}>
          {journey.map((j) => (
            <div className="journey-row" key={j.n}>
              <div><div className="journey-year">{j.year}</div><div className="num" style={{ fontSize: 26, marginTop: 10 }}>{j.n}</div></div>
              <div>
                <h3>{j.title}</h3><p>{j.body}</p>
                <div className="tags">{j.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </div>
              <div className="journey-side"><b>{j.side}</b><span>{j.sideSub}</span></div>
            </div>))}
        </div>
      </div></section>

      {/* FOUNDER */}
      <section><div className="wrap">
        <div className="split" style={{ alignItems: "center" }}>
          <div>
            <div className="img-panel">
              <img src="/about-ahmad-office-front.svg" alt="Ahmad Local SEO Expert office sign in Multan" />
            </div>
            <div className="founder-panel" style={{ minHeight: 0, padding: "26px 34px", marginTop: 20 }}>
              <h3 style={{ color: "#003060", fontSize: 28, margin: "0 0 6px" }}>Rana Ahmad</h3>
              <p style={{ color: "#52677D", margin: 0 }}>Founder, Ahmad Local SEO Expert</p>
              <p style={{ color: "#EA580C", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginTop: 12 }}>Certified Google SEO Expert</p>
            </div>
          </div>
          <div>
            <div className="eyebrow">Message from the Founder</div>
            <h2>Why We Built Ahmad Local SEO Expert</h2>
            <blockquote>&ldquo;Founded by Rana Ahmad, Ahmad Local SEO Expert was created with a straightforward mission: eliminate the empty promises, vanity metrics, and bloated retainers that plague the digital marketing industry.&rdquo;</blockquote>
            <p className="lead">Operating from our office in Multan, Pakistan, we combine international technical SEO standards with hyper-targeted localized optimization for clients across the United States, United Kingdom, Canada, Australia, and Pakistan.</p>
            <p className="lead" style={{ marginTop: 14 }}>The client's business outcome is the only metric that matters — real rankings, real calls, real revenue, reported transparently every month.</p>
            <p style={{ marginTop: 24 }}><strong style={{ color: "#003060", fontFamily: "'Fraunces',serif", fontSize: 19 }}>Rana Ahmad</strong><br />
            <span style={{ color: "var(--muted)", fontSize: 13 }}>Founder, Ahmad Local SEO Expert · Multan, Pakistan</span></p>
          </div>
        </div>
      </div></section>

      {/* CORE VALUES */}
      <section className="tint"><div className="wrap">
        <Head eyebrow="What We Stand For" title="Our Core Values"
          lead="The principles that guide every campaign we run, every client relationship we build, and every decision we make. We combine enterprise-level analytical rigour with the agility of a dedicated boutique partner." />
        <div className="grid4">
          {pillars.map(([t, d], i) => (
            <div className="value-card" key={t}><h3>{t}</h3><p>{d}</p><div className="num">{String(i + 1).padStart(2, "0")}</div></div>))}
        </div>
      </div></section>

      {/* NUMBERS */}
      <section><div className="wrap">
        <Head eyebrow="By The Numbers" title="Our Achievements in Numbers"
          lead="A snapshot of what Ahmad Local SEO Expert has built and delivered for clients in Pakistan and internationally." />
        <div className="stats-grid" style={{ gridTemplateColumns: "repeat(5,1fr)", marginTop: 40 }}>
          {milestones.map(([v, l], i) => (
            <div className="stats-card" key={l}><div className={i % 2 ? "stats-number alt" : "stats-number"}>{v}</div><div className="stats-label">{l}</div></div>))}
        </div>
      </div></section>

      {/* PROCESS */}
      <section className="tint"><div className="wrap">
        <Head eyebrow="How We Work" title="Our Working Process"
          lead="Every engagement follows the same structured process — grounded in research, executed by specialists, and measured against real business outcomes." />
        <div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))" }}>
          {process.map(([t, d], i) => (
            <div className="step" key={t}><h3 style={{ marginTop: 0 }}>{t}</h3><p>{d}</p><div className="num" style={{ fontSize: 28, marginTop: 18 }}>{String(i + 1).padStart(2, "0")}</div></div>))}
        </div>
        <p className="lead" style={{ marginTop: 30 }}><Award size={17} color="#EA580C" style={{ verticalAlign: "-3px" }} /> Trusted by businesses across Pakistan, USA, UK, Canada and Australia.</p>
      </div></section>

      {/* PORTFOLIO */}
      <section><div className="wrap">
        <Head eyebrow="Our Work" title="Portfolio & Case Studies"
          lead="Real campaigns, real results — a sample of what Ahmad Local SEO Expert has delivered for clients across industries and markets." />
        <div className="grid3">
          {portfolioProjects.filter((p) => p.featured).slice(0, 6).map((p) => (
            <article className="case-card" key={p.id}>
              <div className="case-body">
                <div className="eyebrow" style={{ marginBottom: 0 }}>{p.category}</div>
                <h3>{p.title}</h3><p>{p.description}</p>
                <p style={{ color: "#EA580C", fontWeight: 700, marginTop: 14 }}>{p.results}</p>
              </div>
            </article>))}
        </div>
        <div style={{ marginTop: 36 }}><Link href="/portfolio" className="btn-line">View Full Portfolio <ArrowRight size={16} /></Link></div>
      </div></section>

      <GoogleReviews />

      <FaqSection faqs={aboutFaqs} title="About Ahmad Local SEO Expert, Answered" />

      {/* GET IN TOUCH */}
      <section className="tint" id="contact"><div className="wrap">
        <Head eyebrow="Get In Touch" title="Start a Conversation with Ahmad Local SEO Expert"
          lead="Ready to grow your business online? Tell us about your goals and we will come back with honest, specific recommendations." />
        <div className="split" style={{ marginTop: 44, alignItems: "start" }}>
          <div>
            <div className="img-panel" style={{ marginBottom: 24 }}>
              <img src="/about-ahmad-sign.svg" alt="Ahmad Local SEO Expert gold sign in Multan office" />
            </div>
            <div className="contact-card"><div className="icon"><Mail size={22} /></div><div><h3>Email Address</h3><p>musk01615@gmail.com</p></div></div>
            <div className="contact-card"><div className="icon"><Phone size={22} /></div><div><h3>Phone Number</h3><p><a href="tel:+923196902479" style={{ color: "inherit" }}>+92 319 6902479</a></p></div></div>
            <div className="contact-card"><div className="icon"><MapPin size={22} /></div><div><h3>Location</h3><p>Multan, Punjab, Pakistan &amp; Globally</p></div></div>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn"><MessageSquare size={16} /> Chat on WhatsApp</a>
          </div>
          <form className="form" action="/seo-audit">
            <h3 style={{ fontSize: 24, margin: "0 0 6px" }}>Start a Conversation</h3>
            <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, margin: "0 0 22px" }}>Tell us about your business and digital goals. Start with a free SEO audit — honest, specific recommendations, no obligation.</p>
            <div className="form-grid">
              <div><label>Your Name</label><input placeholder="Name" /></div>
              <div><label>Email Address</label><input type="email" placeholder="Email" /></div>
              <div><label>Phone Number</label><input placeholder="+92 ..." /></div>
              <div><label>Service Needed</label>
                <select defaultValue=""><option value="">Select a service</option>
                  <option>Local SEO Services</option><option>Google Business Profile Optimization</option>
                  <option>Technical SEO</option><option>Web Design & Development</option><option>Full SEO Strategy</option></select></div>
            </div>
            <label>Your Message</label>
            <textarea rows={4} placeholder="Describe your business and website URL" />
            <button type="submit" className="btn" style={{ width: "100%", justifyContent: "center" }}>Get My Free SEO Audit <ArrowRight size={16} /></button>
          </form>
        </div>
      </div></section>
    </main>
  );
}
