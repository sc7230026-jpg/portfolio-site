import Link from "next/link";
import { MapPin, Check, ArrowRight, Search, Phone, MessageSquare, Star, ShieldCheck, TrendingUp } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import "../../cnx.css";

export const metadata = {
  title: "Local SEO Expert in Multan | Google Maps Ranking",
  description: "Local SEO expert in Multan: Google Business Profile optimization, Google Maps ranking and local SEO services for Multan businesses. Packages from $149/month. Free SEO audit — call or WhatsApp +92 319 6902479.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/services/local-seo-multan" },
  openGraph: {
    title: "Local SEO Expert in Multan | Google Maps Ranking",
    description: "Local SEO expert in Multan: Google Business Profile optimization, Google Maps ranking and local SEO services for Multan businesses. Packages from $149/month. Free SEO audit — call or WhatsApp +92 319 6902479.",
    url: "https://ahmad-local-seo-expert.vercel.app/services/local-seo-multan",
    images: [{ url: "/logo-og.svg", alt: "Ahmad Local SEO Expert" }],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Local SEO Services in Multan",
  serviceType: "Local SEO",
  description: "Local SEO, Google Business Profile optimization and Google Maps ranking services for businesses in Multan, Pakistan. Monthly packages from $149 with no setup fee.",
  provider: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
  areaServed: { "@type": "City", name: "Multan" },
  url: "https://ahmad-local-seo-expert.vercel.app/services/local-seo-multan",
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://ahmad-local-seo-expert.vercel.app/services" },
    { "@type": "ListItem", position: 3, name: "Local SEO in Multan", item: "https://ahmad-local-seo-expert.vercel.app/services/local-seo-multan" },
  ],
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
    { q: "How much does Local SEO cost in Multan?", a: "Monthly packages start at $149/month (Basic), with Standard at $299/month and Premium at $499/month — no setup fee. The right package depends on competition, the number of keywords and the scope of work. Start with a free SEO audit first, then you get a clear quote before anything begins." },
    { q: "Do you have an office in Multan?", a: "Yes — Ahmad Local SEO Expert is based in Multan, Punjab. Meetings are by appointment; call or WhatsApp +92 319 6902479 to arrange one. Day-to-day work and reporting are handled online with direct WhatsApp communication." },
    { q: "Will this help me rank on Google Maps in Multan?", a: "Google Maps ranking is a core focus of this service. We optimize your Google Business Profile, build local citations and support genuine reviews to improve your visibility in the local results." },
    { q: "Which areas of Multan do you serve?", a: "Businesses across Multan, including Multan Cantt, Gulgasht Colony, Bosan Road, Wapda Town, Shah Rukn-e-Alam and Hussain Agahi. Work is done online with direct WhatsApp communication." },
  ];

  return (
    <main className="cnx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow"><MapPin size={15} style={{ verticalAlign: "-2px" }} /> Local SEO Services in Multan</div>
            <h1>Local SEO Expert in Multan – Rank #1 on <em>Google Maps</em></h1>
            <p className="lead">I help Multan businesses get found on Google Search and Google Maps. Professional Local SEO, Google Business Profile optimization and data-driven strategy from Ahmad Local SEO Expert, based in Multan, Punjab.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 32 }}>
              <Link href="/seo-audit" className="btn-gold">Get Your Free SEO Audit <ArrowRight size={18} /></Link>
              <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line"><MessageSquare size={18} /> Chat on WhatsApp</a>
              <a href="https://share.google/dky0iUJ80iS5IvN25" target="_blank" rel="noopener noreferrer" className="btn-line"><MapPin size={18} /> Find Us on Google</a>
            </div>
            <div style={{ display: "flex", gap: 34, marginTop: 42, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}><ShieldCheck size={28} color="#EA580C" /><div><strong style={{ display: "block", color: "#003060" }}>Certified SEO Expert</strong><span style={{ fontSize: ".85rem", color: "#52677D" }}>Google &amp; Semrush Accredited</span></div></div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}><TrendingUp size={28} color="#EA580C" /><div><strong style={{ display: "block", color: "#003060" }}>Monthly Reporting</strong><span style={{ fontSize: ".85rem", color: "#52677D" }}>Rankings, Calls &amp; Enquiries</span></div></div>
            </div>
          </div>
          <div className="panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div><span style={{ fontSize: ".75rem", textTransform: "uppercase", letterSpacing: 1, color: "#52677D" }}>Google Rank Performance</span><h3 style={{ color: "#003060", margin: "4px 0 0", fontSize: "1.4rem" }}>Multan Local Rank Tracker</h3></div>
              <span style={{ background: "#FFF4E8", color: "#EA580C", padding: "5px 12px", borderRadius: 8, fontSize: ".8rem", fontWeight: 700 }}>Multan, PK</span>
            </div>
            <div className="bars">{[35, 65, 110, 155].map((h, i) => (<div key={i} className={i === 3 ? "bar hot" : "bar"} style={{ height: h }} />))}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
              <span style={{ border: "1px solid var(--border)", borderRadius: 100, padding: "6px 12px", fontSize: ".78rem", color: "#003060" }}>Google Business Profile</span>
              <span style={{ border: "1px solid var(--border)", borderRadius: 100, padding: "6px 12px", fontSize: ".78rem", color: "#003060" }}>Google Maps Visibility</span>
              <span style={{ border: "1px solid var(--border)", borderRadius: 100, padding: "6px 12px", fontSize: ".78rem", color: "#003060" }}>Local Keyword Research</span>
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
          <p className="lead" style={{ textAlign: "center", margin: "36px auto 0" }}>Explore the full <Link href="/services/local-seo">Local SEO service</Link> and <Link href="/services/google-business-profile">Google Business Profile optimization</Link>, or compare <Link href="/packages">monthly packages from $149</Link>.</p>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Areas We Serve</div>
            <h2>Areas We Serve in Multan</h2>
            <p className="lead">Local SEO and Google Business Profile services for businesses across Multan — wherever your customers are searching from, we help them find you on Google and Google Maps.</p></div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 40 }}>
            {areas.map((area, i) => (<span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 9, background: "#fff", border: "1px solid rgba(254, 120, 4,.25)", borderRadius: 100, padding: "13px 24px", fontWeight: 700, color: "#003060", boxShadow: "0 8px 24px rgba(0,48,96,.06)" }}><MapPin size={17} color="#EA580C" />{area}</span>))}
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
              {["Certified SEO Expert — Google & Semrush Accredited", "Transparent monthly reporting on rankings, calls and enquiries", "Local SEO, Google Business Profile and technical SEO under one roof", "Direct communication on WhatsApp, 24/7 support", "Based in Multan, Pakistan, with nationwide and global delivery"].map((a, i) => (<li key={i}><Star size={18} color="#EA580C" />{a}</li>))}
            </ul>
            <Link href="/case-studies" className="btn-line">View Case Studies &amp; Results <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <div className="center"><div className="eyebrow">How We Work</div>
            <h2>Our Local SEO Process in Multan</h2>
            <p className="lead">A clear 5-step framework to take your Multan business from invisible to found on Google Search and Google Maps.</p></div>
          <div className="grid3" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>
            {process.map((s, i) => (<div className="card" key={i}><div className="num">{String(i + 1).padStart(2, "0")}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">Who It Suits</div>
            <h2>Multan Businesses That Benefit from Local SEO</h2>
            <p className="lead">Any Multan business customers search for by area and service can benefit — these are the types of local businesses local search suits most.</p></div>
          <div className="grid3">
            {[
              ["Real Estate & Property", "Buyers and tenants search by area first. A complete profile, area-focused pages and genuine reviews put your agency in front of them — see our real-estate case study for how this work is structured."],
              ["Clinics & Healthcare", "Patients compare ratings, timings and location before booking. Accurate profile details and a steady, genuine review routine build the trust that turns searches into appointments."],
              ["Restaurants & Cafes", "Hungry customers decide from Maps: photos, hours, ratings and directions. Local SEO keeps that listing complete, current and easy to act on."],
              ["Salons & Personal Services", "Nearby customers search by service and area, then message or call. Profile services, photos and reviews do the persuading before they ever reach your website."],
              ["Schools & Coaching", "Parents research options area by area. Local pages and a well-kept profile help your institute appear for the searches that lead to admissions enquiries."],
              ["Shops & Local Trades", "From retail to repair services, 'near me' searches drive walk-ins and calls. Consistent details across directories keep customers finding the right number and address."],
            ].map((s, i) => (
              <div className="card" key={i}>
                <div className="icon"><Search size={24} /></div>
                <h3>{s[0]}</h3><p>{s[1]}</p>
              </div>))}
          </div>
          <p className="lead" style={{ textAlign: "center", margin: "36px auto 0" }}>See the <Link href="/case-studies">case studies</Link> for how local SEO work is structured, and <a href="https://share.google/dky0iUJ80iS5IvN25" target="_blank" rel="noopener noreferrer">find us on Google</a> to read our own Google reviews.</p>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Pricing</div>
            <h2>Local SEO Packages for Multan Businesses</h2>
            <p className="lead">Simple monthly packages in USD, no setup fee. Start with a free audit — the right package is recommended from your actual competition and goals, not sold blind.</p></div>
          <div className="grid3">
            {[
              ["Basic", "$149/month", "For a single location getting its Google presence in order: profile optimization, local keywords, citations and monthly reporting."],
              ["Standard", "$299/month", "For businesses in competitive Multan niches that need ongoing profile management, content and review growth."],
              ["Premium", "$499/month", "For multi-area or highly competitive businesses that need the full local SEO programme with priority support."],
            ].map((s, i) => (
              <div className="card" key={i}>
                <h3>{s[0]}</h3>
                <p><strong style={{ color: "#003060", fontSize: "1.3rem" }}>{s[1]}</strong></p>
                <p>{s[2]}</p>
              </div>))}
          </div>
          <p className="lead" style={{ textAlign: "center", margin: "36px auto 0" }}>Full details on the <Link href="/packages">Packages page</Link>. Payment is arranged and confirmed in writing before work begins — ask about PKR payment when you request your free audit.</p>
        </div>
      </section>

      <GoogleReviews isDark={false} />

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
          <div style={{ background: "#003060", borderRadius: 26, padding: "48px 44px", display: "flex", gap: 30, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", boxShadow: "0 20px 50px rgba(0,48,96,.18)" }}>
            <div style={{ maxWidth: 640 }}>
              <div className="eyebrow" style={{ color: "#FDBA74" }}>Start Free</div>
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
            <li><Check size={18} color="#EA580C" />Based in Multan, Punjab, Pakistan — serving Multan and businesses across Pakistan</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
