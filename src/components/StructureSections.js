import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Code,
  MessageSquare,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import CountUp from "@/components/CountUp";
import { portfolioProjects } from "@/data/portfolioData";

/*
 * Shared page-structure sections (reference section order), built only from
 * content that already exists on this site:
 *  2 Journey      -> About page story checklist (numbered, alternating)
 *  3 Founder      -> About page founding/mission text (Rana Ahmad)
 *  5 Core Values  -> About page core pillars
 *  6 Numbers      -> Homepage counting stats
 *  7 Process      -> Local SEO Multan 5-step process
 *  8 Portfolio    -> portfolioData featured projects
 *  9 Get In Touch -> Homepage CTA copy/buttons
 * Section 4 (Our Team) is deliberately absent: the site has no team content.
 * Design is unchanged: existing classes, colours and card styles only.
 */

const journeyItems = [
  "Headquartered in Multan, Pakistan with global delivery capabilities",
  "Over 51 integrated service specializations spanning SEO, Design, Development & Paid Ads",
  "Direct client communication via Zoom, WhatsApp, and transparent dashboard tracking",
  "Proven track record ranking #1 in high-density competitive metropolitan markets",
];

export function JourneySection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center">
          <div className="badge">Our Story &amp; Philosophy</div>
          <h2 className="section-title">
            Built on Real Rankings, Measurable ROI, and Radical Transparency
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "30px", maxWidth: "1000px", margin: "0 auto" }}>
          {journeyItems.map((item, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "30px",
                alignItems: "center",
                direction: i % 2 === 1 ? "rtl" : "ltr",
              }}
            >
              <div
                style={{
                  background: "var(--light)",
                  border: "1px solid var(--border)",
                  borderRadius: "24px",
                  padding: "50px 40px",
                  textAlign: "center",
                  direction: "ltr",
                }}
              >
                <span style={{ fontSize: "4rem", fontWeight: "800", color: "var(--primary)", fontFamily: "Outfit, sans-serif" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", fontSize: "1.1rem", direction: "ltr", margin: 0 }}>
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FounderSection() {
  return (
    <section className="section-padding" style={{ background: "var(--light)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "center", maxWidth: "1000px", margin: "0 auto" }}>
          <div
            style={{
              background: "var(--light)",
              border: "1px solid var(--border)",
              borderRadius: "24px",
              padding: "60px 40px",
              textAlign: "center",
              color: "var(--dark-navy)",
            }}
          >
            <div style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "10px" }}>Rana Ahmad</div>
            <div style={{ color: "var(--text-muted)" }}>Founded by Rana Ahmad</div>
          </div>
          <div>
            <div className="badge">Message from the Founder</div>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "20px" }}>
              Founded by Rana Ahmad, Ahmad Local SEO Expert was created with a straightforward mission: eliminate the empty promises, vanity metrics, and bloated retainers that plague the digital marketing industry.
            </p>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.8", margin: 0 }}>
              Operating from our office in Multan, Pakistan, we combine international technical SEO standards with hyper-targeted localized optimization. Today, we manage search visibility, custom web development, and paid customer acquisition campaigns for clients across the United States, United Kingdom, Canada, Australia, and Pakistan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const coreValues = [
  {
    title: "Data-Driven Precision",
    desc: "No guesswork or vanity metrics. Every SEO tactic, keyword map, and ad spend is calibrated against actual revenue and conversion data.",
    icon: <TrendingUp className="text-primary" size={28} />,
  },
  {
    title: "100% White-Hat Standards",
    desc: "Strict adherence to Google Search Essentials and Helpful Content guidelines, ensuring your domain builds lasting, penalty-proof authority.",
    icon: <ShieldCheck className="text-primary" size={28} />,
  },
  {
    title: "Full-Stack Technical Depth",
    desc: "Combining forensic SEO expertise with modern web engineering (Next.js, React, WordPress) so technical bottlenecks never stand in the way of ranking.",
    icon: <Code className="text-primary" size={28} />,
  },
  {
    title: "Transparent Remote Delivery",
    desc: "Direct communication with senior specialists, scheduled overlap calls for US/UK/AU time zones, and clear bi-weekly sprint reporting.",
    icon: <Clock className="text-primary" size={28} />,
  },
];

export function ValuesSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center">
          <div className="badge">Our Competitive Edge</div>
          <h2 className="section-title">Why Ambitious Brands Choose Us</h2>
          <p className="section-subtitle">
            We combine enterprise-level analytical rigour with the agility and responsiveness of a dedicated boutique partner.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "30px" }}>
          {coreValues.map((value, i) => (
            <div
              key={i}
              style={{
                background: "white",
                padding: "35px 30px",
                borderRadius: "20px",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "var(--light-orange)",
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {value.icon}
                </div>
                <span style={{ fontWeight: "800", color: "var(--primary)" }}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>{value.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", margin: 0 }}>{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: "200+", label: "Multan GMB Listings Ranked" },
  { value: "98%", label: "Success Retention Rate" },
  { value: "5M+", label: "Organic Impressions Driven" },
  { value: "7+ Years", label: "Search Marketing Experience" },
];

export function NumbersSection() {
  return (
    <section className="stats" style={{ padding: "80px 0", background: "var(--light)" }}>
      <div className="container">
        <div className="text-center">
          <div className="badge">By The Numbers</div>
          <h2 className="section-title">Our Achievements in Numbers</h2>
        </div>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-item">
              <span className="stat-number">
                <CountUp value={stat.value} duration={1800} />
              </span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const processSteps = [
  { step: "01", title: "Deep Local SEO Audit", desc: "We analyze your current rankings, citations, GMB profile, and competitor landscape in Multan." },
  { step: "02", title: "Keyword & Market Research", desc: "Identify the highest-value local keywords your Multan customers are searching for." },
  { step: "03", title: "On-Page & Technical Optimization", desc: "Optimize your website structure, meta tags, and content for local search relevance." },
  { step: "04", title: "Citation & Link Building", desc: "Build authoritative local citations and earn backlinks from relevant Pakistani websites." },
  { step: "05", title: "Ongoing Monitoring & Reporting", desc: "Track rankings, traffic, and leads with transparent monthly reports and strategy adjustments." },
];

export function ProcessSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="text-center">
          <div className="badge">How We Work</div>
          <h2 className="section-title">Our Local SEO Process</h2>
          <p className="section-subtitle">
            A proven 5-step framework to take your Multan business from invisible to #1 on Google.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
          {processSteps.map((p) => (
            <div
              key={p.step}
              style={{
                background: "white",
                padding: "30px 24px",
                borderRadius: "20px",
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div style={{ fontSize: "2rem", fontWeight: "800", color: "var(--primary)", marginBottom: "12px" }}>{p.step}</div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>{p.title}</h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: "1.7", margin: 0 }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioSection() {
  const featured = portfolioProjects.filter((p) => p.featured).slice(0, 3);
  return (
    <section className="section-padding" style={{ background: "var(--light)" }}>
      <div className="container">
        <div className="text-center">
          <div className="badge">Our Work</div>
          <h2 className="section-title">Portfolio &amp; Case Studies</h2>
          <p className="section-subtitle">
            See how we optimize local and international businesses to capture top Google rankings.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
          {featured.map((project) => (
            <article
              key={project.id}
              style={{ background: "white", borderRadius: "24px", overflow: "hidden", border: "1px solid rgba(0, 48, 96, 0.12)" }}
            >
              <div style={{ background: "var(--light)", borderBottom: "1px solid var(--border)", padding: "30px", color: "var(--dark-navy)" }}>
                <span className="case-tag" style={{ background: "var(--primary-glow)", color: "var(--primary)", marginBottom: "15px" }}>
                  {project.category}
                </span>
                <h3 style={{ fontSize: "1.5rem", color: "var(--dark-navy)", margin: 0 }}>{project.title}</h3>
              </div>
              <div style={{ padding: "32px" }}>
                <p style={{ color: "var(--text-muted)", marginBottom: "18px", fontSize: "0.95rem", lineHeight: "1.7" }}>
                  {project.description}
                </p>
                <p style={{ color: "var(--primary)", fontWeight: "700", fontSize: "0.95rem", margin: 0 }}>{project.results}</p>
              </div>
            </article>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <Link href="/portfolio" className="btn btn-outline" style={{ padding: "14px 32px" }}>
            View Full Portfolio <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ContactCtaSection() {
  return (
    <section
      style={{
        background: "var(--dark-navy)",
        padding: "80px 0",
        color: "white",
        textAlign: "center",
      }}
    >
      <div className="container">
        <div className="badge">Get In Touch</div>
        <h2 style={{ fontSize: "2.8rem", fontWeight: "800", marginBottom: "20px", color: "white" }}>
          Ready to Scale Your Business?
        </h2>
        <p style={{ fontSize: "1.2rem", maxWidth: "650px", margin: "0 auto 40px", color: "rgba(255,255,255,0.9)", lineHeight: "1.7" }}>
          Get ranked on Google, generate more customer enquiries, and dominate local search in Multan, Pakistan. Let&apos;s start today.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
          <a href="tel:+923196902479" className="btn btn-call-white" style={{ padding: "16px 36px" }} aria-label="Call Now: +92 319 6902479">
            <Phone size={18} /> Call Now: +92 319 6902479
          </a>
          <a
            href="https://wa.me/923196902479"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ padding: "16px 36px", display: "inline-flex", alignItems: "center", gap: "10px" }}
          >
            <MessageSquare size={18} /> Chat on WhatsApp Now
          </a>
        </div>
      </div>
    </section>
  );
}

/*
 * Reference-order tail for a typical page: 5 Values, 6 Numbers, 7 Process,
 * 8 Portfolio, 9 Get In Touch. Pass skip={["process"]} etc. for blocks the
 * page already has in its own content, so nothing is duplicated.
 */
export default function StructureTail({ skip = [] }) {
  return (
    <>
      {!skip.includes("values") && <ValuesSection />}
      {!skip.includes("numbers") && <NumbersSection />}
      {!skip.includes("process") && <ProcessSection />}
      {!skip.includes("portfolio") && <PortfolioSection />}
      {!skip.includes("contact") && <ContactCtaSection />}
    </>
  );
}
