import Link from "next/link";
import { 
  Award, 
  CheckCircle, 
  Globe, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  TrendingUp, 
  Clock, 
  Code, 
  Search, 
  Layers,
  ArrowRight
} from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";

export const metadata = {
  title: "About Ahmad Local SEO Expert | Global Remote SEO & Digital Marketing",
  description: "Learn about Ahmad Local SEO Expert. Based in Multan, Pakistan, delivering high-impact SEO, web design, and digital marketing services to clients in USA, UK, Canada, Australia, and worldwide.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/about",
  },
};

export default function AboutPage() {
  const milestones = [
    { number: "150+", label: "Successful Global Campaigns" },
    { number: "5.0 ★", label: "Google Review Rating" },
    { number: "300%+", label: "Average Traffic Growth" },
    { number: "5+", label: "Countries Served (USA, UK, CA, AU, PK)" },
  ];

  const corePillars = [
    {
      title: "Data-Driven Precision",
      desc: "No guesswork or vanity metrics. Every SEO tactic, keyword map, and ad spend is calibrated against actual revenue and conversion data.",
      icon: <TrendingUp className="text-primary" size={28} />
    },
    {
      title: "100% White-Hat Standards",
      desc: "Strict adherence to Google Search Essentials and Helpful Content guidelines, ensuring your domain builds lasting, penalty-proof authority.",
      icon: <ShieldCheck className="text-primary" size={28} />
    },
    {
      title: "Full-Stack Technical Depth",
      desc: "Combining forensic SEO expertise with modern web engineering (Next.js, React, WordPress) so technical bottlenecks never stand in the way of ranking.",
      icon: <Code className="text-primary" size={28} />
    },
    {
      title: "Transparent Remote Delivery",
      desc: "Direct communication with senior specialists, scheduled overlap calls for US/UK/AU time zones, and clear bi-weekly sprint reporting.",
      icon: <Clock className="text-primary" size={28} />
    }
  ];

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero Section ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "140px 0 80px", 
        position: "relative" 
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "900px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(16, 96, 208, 0.2)",
            border: "1px solid rgba(16, 96, 208, 0.4)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "24px"
          }}>
            <Award size={16} style={{ color: "var(--primary)" }} /> Dedicated SEO & Digital Growth Partner
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "white", marginBottom: "20px", fontWeight: "800" }}>
            Bridging Local Precision with <span style={{ color: "var(--primary)" }}>Global Authority</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", marginBottom: "35px" }}>
            Ahmad Local SEO Expert is an international digital agency headquartered in Multan, Pakistan. We empower ambitious local businesses, growing startups, and global enterprises to dominate search engines and scale inbound revenue.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/services" className="btn btn-primary">
              Explore Our Services <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section style={{ background: "var(--white)", borderBottom: "1px solid var(--border)", padding: "40px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "30px", textAlign: "center" }}>
            {milestones.map((m, idx) => (
              <div key={idx} style={{ padding: "15px" }}>
                <div style={{ fontSize: "2.8rem", fontWeight: "800", color: "var(--primary)", fontFamily: "Outfit, sans-serif" }}>
                  {m.number}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.95rem", fontWeight: "600", marginTop: "5px" }}>
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Story & Positioning ── */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "60px", alignItems: "center" }}>
            <div>
              <div style={{ display: "inline-block", color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
                Our Story & Philosophy
              </div>
              <h2 style={{ fontSize: "2.4rem", marginBottom: "20px" }}>
                Built on Real Rankings, Measurable ROI, and Radical Transparency
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "20px" }}>
                Founded by Rana Ahmad, Ahmad Local SEO Expert was created with a straightforward mission: eliminate the empty promises, vanity metrics, and bloated retainers that plague the digital marketing industry.
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "25px" }}>
                Operating from our office in Multan, Pakistan, we combine international technical SEO standards with hyper-targeted localized optimization. Today, we manage search visibility, custom web development, and paid customer acquisition campaigns for clients across the United States, United Kingdom, Canada, Australia, and Pakistan.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "30px" }}>
                {[
                  "Headquartered in Multan, Pakistan with global delivery capabilities",
                  "Over 51 integrated service specializations spanning SEO, Design, Development & Paid Ads",
                  "Direct client communication via Zoom, WhatsApp, and transparent dashboard tracking",
                  "Proven track record ranking #1 in high-density competitive metropolitan markets"
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <CheckCircle size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                    <span style={{ fontSize: "0.95rem", fontWeight: "500" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ 
              background: "linear-gradient(135deg, rgba(0, 48, 96, 0.03) 0%, rgba(16, 96, 208, 0.06) 100%)", 
              borderRadius: "24px", 
              padding: "40px", 
              border: "1px solid var(--border)" 
            }}>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
                <MapPin className="text-primary" size={24} /> Headquarters & Operations
              </h3>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "20px", fontSize: "0.95rem" }}>
                We believe in 100% honesty about who we are and where we operate. We never use fake overseas addresses or pretend to have storefronts we do not own.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", background: "white", padding: "24px", borderRadius: "16px", border: "1px solid var(--border)", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <MapPin size={20} className="text-primary" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.9rem" }}>Office Address:</div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      Shop #8, Pracha Street, Chowk B.C.G., Gulzaib Colony, Multan, 60000, Pakistan
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <Phone size={20} className="text-primary" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.9rem" }}>Phone & WhatsApp:</div>
                    <a href="tel:+923196902479" style={{ color: "var(--primary)", textDecoration: "none", fontSize: "0.85rem", fontWeight: "600" }}>
                      +92 319 6902479
                    </a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <Mail size={20} className="text-primary" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.9rem" }}>Direct Email:</div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>musk01615@gmail.com</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <Globe size={20} className="text-primary" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "0.9rem" }}>Primary International Markets:</div>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>USA, UK, Canada, Australia, Pakistan</span>
                  </div>
                </div>
              </div>
              <Link href="/contact" className="btn btn-primary" style={{ width: "100%" }}>
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4 Core Pillars ── */}
      <section style={{ background: "rgba(0, 48, 96, 0.02)", padding: "100px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 60px" }}>
            <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
              Our Competitive Edge
            </div>
            <h2 style={{ fontSize: "2.4rem", marginBottom: "15px" }}>Why Ambitious Brands Choose Us</h2>
            <p style={{ color: "var(--text-muted)" }}>
              We combine enterprise-level analytical rigour with the agility and responsiveness of a dedicated boutique partner.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "30px" }}>
            {corePillars.map((pillar, i) => (
              <div key={i} style={{ 
                background: "white", 
                padding: "35px 30px", 
                borderRadius: "20px", 
                border: "1px solid var(--border)",
                boxShadow: "var(--shadow)",
                transition: "var(--transition)"
              }}>
                <div style={{ 
                  width: "56px", 
                  height: "56px", 
                  background: "var(--light-blue)", 
                  borderRadius: "14px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  marginBottom: "20px"
                }}>
                  {pillar.icon}
                </div>
                <h3 style={{ fontSize: "1.25rem", marginBottom: "12px" }}>{pillar.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7" }}>{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Reviews ── */}
      <GoogleReviews />

      {/* ── Final Call To Action ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Ready to Outrank Your Competitors?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Claim your complimentary preliminary SEO audit and discover the exact technical and local search opportunities waiting for your website.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Claim Free SEO Audit
            </Link>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
