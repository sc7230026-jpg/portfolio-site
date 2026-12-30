import Link from "next/link";
import { MapPin, Check, ArrowRight, Search, Phone, MessageSquare, Star, ShieldCheck, TrendingUp } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import "../../cnx.css";

export const metadata = {
  title: "Local SEO Expert in Multan | Rank #1 on Google Maps | Ahmad Local SEO Expert",
  description: "Professional Local SEO services in Multan, Pakistan. Google Business Profile optimization, Google Maps ranking and local keyword strategies for businesses across Multan.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/services/local-seo-multan" },
};

export default function LocalSeoMultan() {
  const services = [
    { title: "Google Business Profile Optimization", desc: "Categories, services, photos, posts and profile details set up properly so nearby customers can find, call and visit your business." },
    { title: "Google Maps Ranking", desc: "Local ranking work focused on the Google Maps results customers see first when they search for services in Multan." },
    { title: "Local Keyword Research", desc: "Find the exact phrases Multan customers type on Google, so your pages target searches that bring real enquiries." },
    { title: "On-Page SEO", desc: "Titles, headings, content and internal links optimized for local search relevance across your website." },
    { title: "Technical SEO", desc: "Site speed, indexing, sitemap, schema and technical health checks and fixes that support your rankings." },
    { title: "Reviews & Citations", desc: "Consistent business details across directories and a genuine review routine that builds local trust." },
  ];

  const areas = ["Multan Cantt", "Gulgasht Colony", "Bosan Road", "Wapda Town", "Shah Rukn-e-Alam", "Hussain Agahi"];

  const process = [
    ["Deep Local SEO Audit", "We analyze your current rankings, citations, Google Business Profile and competitor landscape in Multan."],
    ["Keyword & Market Research", "Identify the highest-value local keywords your Multan customers are searching for."],
    ["On-Page & Technical Optimization", "Optimize your website structure, meta tags and content for local search relevance."],
    ["Citation & Link Building", "Build authoritative local citations and earn backlinks from relevant Pakistani websites."],
    ["Ongoing Monitoring & Reporting", "Track rankings, traffic and leads with transparent monthly reports and strategy adjustments."],
  ];

  const faqs = [
    { q: "How long does Local SEO take to show results in Multan?", a: "Most businesses in Multan start seeing measurable improvements within 60–90 days. Competitive niches like real estate or medical may take 3–6 months for top rankings. No honest expert can guarantee a fixed position, because Google decides rankings." },
    { q: "Do I need a physical office in Multan for Local SEO?", a: "Google requires a verified business location for a Google Business Profile. Service-area businesses can also rank without displaying their address publicly." },
    { q: "How much does Local SEO cost in Multan?", a: "Cost depends on competition, the number of keywords and the scope of work. Start with a free SEO audit first, then you get a clear quote before anything begins." },
    { q: "Will this help me rank on Google Maps in Multan?", a: "Google Maps ranking is a core focus of this service. We optimize your Google Business Profile, build local citations and support genuine reviews to improve your visibility in the local results." },
    { q: "Which areas of Multan do you serve?", a: "Businesses across Multan, including Multan Cantt, Gulgasht Colony, Bosan Road, Wapda Town, Shah Rukn-e-Alam and Hussain Agahi. Work is done online with direct WhatsApp communication." },
  ];

  return (
    <main className="cnx">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow"><MapPin size={15} style={{ verticalAlign: "-2px" }} /> Local SEO Services in Multan</div>
            <h1>Local SEO Expert in Multan – Rank #1 on <em>Google Maps</em></h1>
            <p className="lead">I help Multan businesses get found on Google Search and Google Maps. Professional Local SEO, Google Business Profile optimization and data-driven strategy from Ahmad Local SEO Expert, based in Multan, Punjab.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 32 }}>
              <Link href="/seo-audit" className="btn-gold">Get Your Free SEO Audit <ArrowRight size={18} /></Link>
              <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><MessageSquare size={18} /> Chat on WhatsApp</a>
            </div>
            <div style={{ display: "flex", gap: 34, marginTop: 42, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}><ShieldCheck size={28} color="#9cc8ff" /><div><strong style={{ display: "block", color: "#fff" }}>Certified SEO Expert</strong><span style={{ fontSize: ".85rem", color: "rgba(255,255,255,.75)" }}>Google &amp; Semrush Accredited</span></div></div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}><TrendingUp size={28} color="#9cc8ff" /><div><strong style={{ display: "block", color: "#fff" }}>200%+ Organic Growth</strong><span style={{ fontSize: ".85rem", color: "rgba(255,255,255,.75)" }}>Average Client Result</span></div></div>
            </div>
          </div>
          <div className="panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div><span style={{ fontSize: ".75rem", textTransform: "uppercase", letterSpacing: 1, color: "rgba(255,255,255,.6)" }}>Google Rank Performance</span><h3 style={{ color: "#fff", margin: "4px 0 0", fontSize: "1.4rem" }}>Multan Local Rank Tracker</h3></div>
              <span style={{ background: "rgba(16,96,208,.2)", color: "#9cc8ff", padding: "5px 12px", borderRadius: 8, fontSize: ".8rem", fontWeight: 700 }}>Multan, PK</span>
            </div>
            <div className="bars">{[35, 65, 110, 155].map((h, i) => (<div key={i} className={i === 3 ? "bar hot" : "bar"} style={{ height: h }} />))}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
              <span style={{ border: "1px solid rgba(255,255,255,.3)", borderRadius: 100, padding: "6px 12px", fontSize: ".78rem", color: "#fff" }}>SEO Expert in Multan <strong style={{ color: "#9cc8ff" }}>#1</strong></span>
              <span style={{ border: "1px solid rgba(255,255,255,.3)", borderRadius: 100, padding: "6px 12px", fontSize: ".78rem", color: "#fff" }}>Local SEO Multan <strong style={{ color: "#9cc8ff" }}>#1</strong></span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">What We Do in Multan</div>
            <h2>Local SEO Services for Multan Businesses</h2>
            <p className="lead">Every service is tied to one outcome: more visibility on Google, more calls and more enquiries from customers in Multan.</p></div>
          <div className="grid3">
            {services.map((s, i) => (
              <div className="card" key={i}>
                <div className="icon"><Search size={24} /></div>
                <h3>{s.title}</h3><p>{s.desc}</p>
              </div>))}
          </div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Areas We Serve</div>
            <h2>Areas We Serve in Multan</h2>
            <p className="lead">Local SEO and Google Business Profile services for businesses across Multan — wherever your customers are searching from, we help them find you on Google and Google Maps.</p></div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 40 }}>
            {areas.map((area, i) => (<span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 9, background: "#fff", border: "1px solid rgba(16,96,208,.25)", borderRadius: 100, padding: "13px 24px", fontWeight: 700, color: "#003060", boxShadow: "0 8px 24px rgba(0,48,96,.06)" }}><MapPin size={17} color="#1060D0" />{area}</span>))}
          </div>
          <p className="lead" style={{ textAlign: "center", margin: "30px auto 0" }}>Serving businesses in every part of Multan and across Pakistan, with direct communication on WhatsApp.</p>
        </div>
      </section>

      <section>
        <div className="wrap grid2" style={{ marginTop: 0, alignItems: "start" }}>
          <div><div className="eyebrow">Why It Matters</div>
            <h2>Why Local SEO Matters for Multan Businesses</h2>
            <p className="lead">When someone in Multan searches for a service near them, Google shows the map results first. Businesses with a complete Google Business Profile, genuine reviews and a clear website take most of those calls — businesses without one stay invisible, however long they have been trading.</p>
            <p className="lead" style={{ marginTop: 16 }}>Local SEO makes sure your business is the one Google shows: right categories, right services, consistent details everywhere, and a website that answers what Multan customers actually search for.</p></div>
          <div><div className="eyebrow">Why Choose Us</div>
            <h2>Why Multan Businesses Choose Ahmad</h2>
            <ul className="tick">
              {["Certified SEO Expert — Google & Semrush Accredited", "200%+ organic growth as the average client result", "Local SEO, Google Business Profile and technical SEO under one roof", "Direct communication on WhatsApp and transparent reporting", "Headquartered in Multan, Pakistan, with global delivery"].map((a, i) => (<li key={i}><Star size={18} color="#1060D0" />{a}</li>))}
            </ul>
            <Link href="/case-studies" className="btn-line">View Case Studies &amp; Results <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="center"><div className="eyebrow">How We Work</div>
            <h2>Our Local SEO Process in Multan</h2>
            <p className="lead">A proven 5-step framework to take your Multan business from invisible to #1 on Google.</p></div>
          <div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            {process.map((s, i) => (<div className="card" key={i}><div className="num">{String(i + 1).padStart(2, "0")}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>))}
          </div>
        </div>
      </section>

      <GoogleReviews isDark={true} />

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">FAQ</div>
            <h2>Local SEO in Multan — Questions Answered</h2></div>
          <div style={{ maxWidth: 820, margin: "45px auto 0", display: "grid", gap: 16 }}>
            {faqs.map((faq, i) => (
              <div className="card" key={i} style={{ padding: 28 }}>
                <h3 style={{ margin: "0 0 10px", fontSize: "1.15rem" }}>{faq.q}</h3>
                <p style={{ margin: 0 }}>{faq.a}</p>
              </div>))}
          </div>
        </div>
      </section>

      <section style={{ padding: "70px 0" }}>
        <div className="wrap">
          <div style={{ background: "linear-gradient(135deg,#003060,#1060D0)", borderRadius: 26, padding: "48px 44px", display: "flex", gap: 30, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", boxShadow: "0 20px 50px rgba(0,48,96,.18)" }}>
            <div style={{ maxWidth: 640 }}>
              <div className="eyebrow" style={{ color: "#9cc8ff" }}>Start Free</div>
              <h2 style={{ color: "#fff", margin: "0 0 12px" }}>Ready to Grow Your Multan Business on Google?</h2>
              <p style={{ color: "rgba(255,255,255,.85)", lineHeight: 1.75, margin: 0 }}>Get a free Local SEO audit first — see exactly what is holding your rankings back before you pay anything.</p>
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", flexShrink: 0 }}>
              <Link href="/seo-audit" className="btn-gold">Claim Your Free SEO Audit <ArrowRight size={18} /></Link>
              <a href="tel:+923196902479" className="btn-line" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><Phone size={17} /> +92 319 6902479</a>
              <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line" style={{ color: "#fff", borderColor: "rgba(255,255,255,.5)" }}><MessageSquare size={17} /> WhatsApp</a>
            </div>
          </div>
          <ul className="tick" style={{ marginTop: 34 }}>
            <li><Check size={18} color="#1060D0" />Based in Multan, Punjab, Pakistan — serving Multan and businesses across Pakistan</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
