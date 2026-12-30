import Link from "next/link";
import { ArrowRight, Check, Phone, Mail, MapPin, MessageSquare, Award } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import { portfolioProjects } from "@/data/portfolioData";
import "../cnx.css";

export const metadata = {
  title: "About Ahmad Local SEO Expert | Global Remote SEO & Digital Marketing",
  description: "Learn about Ahmad Local SEO Expert. Based in Multan, Pakistan, delivering high-impact SEO, web design, and digital marketing services to clients in USA, UK, Canada, Australia, and worldwide.",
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
  { n: "02", year: "51+", title: "51+ Integrated Service Specializations", body: "Over 51 integrated service specializations spanning SEO, design, development & paid ads — every channel your business needs to dominate online, coordinated under one roof.", tags: ["SEO", "Design", "Development", "Paid Ads"], side: "51+ Specializations", sideSub: "SEO, design, development & paid ads under one roof" },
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
  ["Deep Local SEO Audit", "We analyze your current rankings, citations, GMB profile and competitor landscape in Multan."],
  ["Keyword & Market Research", "Identify the highest-value local keywords your Multan customers are searching for."],
  ["On-Page & Technical Optimization", "Optimize website structure, meta tags and content for local search relevance."],
  ["Citation & Link Building", "Build authoritative local citations and earn backlinks from relevant Pakistani websites."],
  ["Monitoring & Reporting", "Track rankings, traffic and leads with transparent monthly reports and strategy adjustments."],
];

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
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid">
          <div>
            <div className="hero-badge"><i /><span>About Ahmad Local SEO Expert</span></div>
            <h1>Bridging Local Precision with <em>Global Authority</em></h1>
            <p className="hero-desc">Ahmad Local SEO Expert is an international digital agency headquartered in Multan, Pakistan. When customers in your city search for your services, your business needs to appear at the top — in Google Maps, the Local Pack, and organic results. Our local SEO gets you there.</p>
            <ul className="tick" style={{ color: "rgba(255,255,255,.85)", margin: "0 0 28px" }}>
              {["Certified SEO Expert — Google & Semrush Accredited", "Headquartered in Multan, serving Pakistan & worldwide", "Transparent reporting, measurable outcomes", "Direct communication — WhatsApp, Zoom, dashboards"].map((t) => <li key={t}><Check size={17} color="#9cc8ff" />{t}</li>)}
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
          {heroStats.map(([v, l]) => <span className="partner-item" key={l}><strong style={{ color: "#fff" }}>{v}</strong> {l}</span>)}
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
              <li><Phone size={17} color="#1060D0" /><a href="tel:+923196902479" style={{ color: "inherit" }}>+92 319 6902479</a></li>
              <li><Mail size={17} color="#1060D0" />musk01615@gmail.com</li>
              <li><MapPin size={17} color="#1060D0" />Multan, Punjab, Pakistan &amp; Globally</li>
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
              <h3 style={{ color: "#fff", fontSize: 28, margin: "0 0 6px" }}>Rana Ahmad</h3>
              <p style={{ color: "rgba(255,255,255,.7)", margin: 0 }}>Founder, Ahmad Local SEO Expert</p>
              <p style={{ color: "#9cc8ff", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", marginTop: 12 }}>Certified Google SEO Expert</p>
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
        <p className="lead" style={{ marginTop: 30 }}><Award size={17} color="#1060D0" style={{ verticalAlign: "-3px" }} /> Trusted by businesses across Pakistan, USA, UK, Canada and Australia.</p>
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
                <p style={{ color: "#1060D0", fontWeight: 700, marginTop: 14 }}>{p.results}</p>
              </div>
            </article>))}
        </div>
        <div style={{ marginTop: 36 }}><Link href="/portfolio" className="btn-line">View Full Portfolio <ArrowRight size={16} /></Link></div>
      </div></section>

      <GoogleReviews />

      {/* GET IN TOUCH */}
      <section className="tint" id="contact"><div className="wrap">
        <Head eyebrow="Get In Touch" title="Start a Conversation with Ahmad Local SEO Expert"
          lead="Ready to grow your business online? Tell us about your goals and we will come back with honest, specific recommendations." />
        <div className="split" style={{ marginTop: 44, alignItems: "start" }}>
          <div>
            <div className="img-panel" style={{ marginBottom: 24 }}>
              <img src="/about-ahmad-sign.svg" alt="Ahmad Local SEO Expert gold sign in Multan office" style={{ minHeight: 260 }} />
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
