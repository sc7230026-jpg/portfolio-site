"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Palette, 
  Code, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight, 
  Phone, 
  Award, 
  Layers, 
  ShieldCheck, 
  Filter 
} from "lucide-react";
import { allServices, serviceCategories } from "@/data/servicesData";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    ["What is local SEO?", "Local SEO is search optimization for geographically targeted searches. It helps your business appear in Google Maps and the Local Pack when nearby customers search for your service, instead of only ranking web pages in standard search results."],
    ["How much do local SEO services cost?", <>Monthly local SEO packages start at $149 per month (Basic), with Standard at $299 per month and Premium at $499 per month, and no setup fee. See the <a href="/packages">Packages page</a> for full details.</>],
    ["How long does local SEO take to work?", "Google Business Profile improvements can show within weeks. Competitive organic rankings generally take three to six months of consistent work, with progress tracked and reported monthly."],
    ["Do you work with clients outside Pakistan?", "Yes. Based in Multan, Pakistan, Ahmad Local SEO Expert serves businesses across Pakistan and clients in the USA, UK, Canada and Australia, working online through WhatsApp, Zoom and shared reporting."]
  ];

  const filteredServices = allServices.filter((service) => {
    const matchesCategory = selectedCategory === "all" || service.category === selectedCategory;
    const matchesSearch = 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.mappedServices.some((ms) => ms.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero Section ── */}
      <section style={{ 
        background: "linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%)", 
        color: "var(--dark-navy)", 
        padding: "140px 0 80px", 
        position: "relative" 
      }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "900px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#FFF4E8",
            border: "1px solid rgba(254, 120, 4, 0.25)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "24px",
            color: "#EA580C"
          }}>
            <Layers size={16} /> 51 Integrated Digital Solutions Across 4 Domains
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "var(--dark-navy)", marginBottom: "20px", fontWeight: "800" }}>
            Comprehensive Digital Growth & <span style={{ color: "var(--primary)" }}>SEO Services</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "var(--text-muted)", marginBottom: "35px" }}>
            From Google Maps 3-Pack domination and forensic technical audits to custom full-stack web development and high-ROAS paid media funnels, we provide the complete growth architecture for modern brands.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary">
              Claim Free SEO Audit <ArrowRight size={18} />
            </Link>
            <a href="tel:+923196902479" className="btn btn-call-nav" aria-label="Call Now: +92 319 6902479">
              <Phone size={16} /> +92 319 6902479
            </a>
            <Link href="/services/local-seo-multan" className="btn btn-outline">
              Local SEO Expert in Multan <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 4 Category Highlights ── */}
      <section style={{ padding: "60px 0", background: "rgba(0, 48, 96, 0.02)", borderBottom: "1px solid var(--border)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "25px" }}>
            {serviceCategories.map((cat) => (
              <div 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{ 
                  background: selectedCategory === cat.id ? "var(--dark-navy)" : "white",
                  color: selectedCategory === cat.id ? "white" : "var(--text-main)",
                  padding: "30px", 
                  borderRadius: "20px", 
                  border: selectedCategory === cat.id ? "2px solid var(--primary)" : "1px solid var(--border)",
                  boxShadow: "var(--shadow)",
                  cursor: "pointer",
                  transition: "var(--transition)"
                }}
              >
                <div style={{ 
                  width: "50px", 
                  height: "50px", 
                  borderRadius: "14px", 
                  background: selectedCategory === cat.id ? "var(--btn-orange)" : "var(--light-orange)", 
                  color: selectedCategory === cat.id ? "white" : "var(--primary)",
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  marginBottom: "20px"
                }}>
                  {cat.id === "seo-local-seo" && <Search size={24} />}
                  {cat.id === "web-design" && <Palette size={24} />}
                  {cat.id === "web-development" && <Code size={24} />}
                  {cat.id === "digital-marketing" && <TrendingUp size={24} />}
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "8px", color: selectedCategory === cat.id ? "white" : "var(--dark-navy)" }}>
                  {cat.title}
                </h3>
                <p style={{ fontSize: "0.88rem", lineHeight: "1.6", color: selectedCategory === cat.id ? "rgba(255,255,255,0.75)" : "var(--text-muted)" }}>
                  {cat.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Directory & Filter Bar ── */}
      <section className="section-padding">
        <div className="container">
          {/* Controls */}
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            gap: "20px", 
            marginBottom: "40px", 
            flexWrap: "wrap" 
          }}>
            {/* Filter Tabs */}
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                onClick={() => setSelectedCategory("all")}
                style={{
                  padding: "10px 20px",
                  borderRadius: "50px",
                  border: selectedCategory === "all" ? "2px solid var(--primary)" : "1px solid var(--border)",
                  background: selectedCategory === "all" ? "var(--btn-orange)" : "white",
                  color: selectedCategory === "all" ? "white" : "var(--text-main)",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  transition: "var(--transition)"
                }}
              >
                All Services ({allServices.length})
              </button>
              {serviceCategories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.id)}
                  style={{
                    padding: "10px 20px",
                    borderRadius: "50px",
                    border: selectedCategory === c.id ? "2px solid var(--primary)" : "1px solid var(--border)",
                    background: selectedCategory === c.id ? "var(--btn-orange)" : "white",
                    color: selectedCategory === c.id ? "white" : "var(--text-main)",
                    fontWeight: "700",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    transition: "var(--transition)"
                  }}
                >
                  {c.title.split(" ")[0]} ({c.services.length})
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div style={{ position: "relative", minWidth: "260px" }}>
              <input
                type="text"
                placeholder="Search services or capabilities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 18px 12px 42px",
                  borderRadius: "50px",
                  border: "1px solid var(--border)",
                  fontSize: "0.9rem",
                  outline: "none"
                }}
              />
              <Search 
                size={18} 
                style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} 
              />
            </div>
          </div>

          {/* Grid of 22 Services */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
            {filteredServices.map((service) => (
              <div
                key={service.slug}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  padding: "35px",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "var(--transition)"
                }}
              >
                <div>
                  <div style={{ 
                    display: "inline-block", 
                    background: "var(--light-orange)", 
                    color: "var(--primary)", 
                    padding: "4px 12px", 
                    borderRadius: "50px", 
                    fontSize: "0.78rem", 
                    fontWeight: "700",
                    marginBottom: "15px"
                  }}>
                    {service.heroBadge}
                  </div>
                  <h3 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "var(--dark-navy)" }}>
                    {service.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", marginBottom: "20px" }}>
                    {service.shortDesc}
                  </p>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "15px", marginBottom: "25px" }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--dark-navy)", marginBottom: "10px" }}>
                      Covered Capabilities:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {service.mappedServices.slice(0, 3).map((item, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                          <CheckCircle size={15} style={{ color: "var(--primary)", flexShrink: 0 }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  href={service.slug === "seo-audit" ? "/seo-audit" : `/services/${service.slug}`}
                  className="btn btn-outline"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Explore Details & Pricing <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Complete 51 Service Matrix Table ── */}
      <section style={{ padding: "80px 0", background: "rgba(0, 48, 96, 0.02)", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 50px" }}>
            <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
              Comprehensive Service Architecture
            </div>
            <h2 style={{ fontSize: "2.3rem", marginBottom: "15px" }}>Complete 51-Capability Master Inventory</h2>
            <p style={{ color: "var(--text-muted)" }}>
              Every single capability from our complete master inventory is fully mapped, specialized, and executed according to international best practices.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "25px" }}>
            {serviceCategories.map((cat) => (
              <div 
                key={cat.id}
                style={{ 
                  background: "white", 
                  borderRadius: "18px", 
                  padding: "30px", 
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)"
                }}
              >
                <h4 style={{ fontSize: "1.15rem", marginBottom: "15px", color: "var(--dark-navy)", borderBottom: "2px solid var(--primary)", paddingBottom: "10px" }}>
                  {cat.title}
                </h4>
                <ul style={{ listStyle: "none", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {cat.services.map((s) => (
                    <li key={s.slug}>
                      <Link 
                        href={s.slug === "seo-audit" ? "/seo-audit" : `/services/${s.slug}`}
                        style={{ 
                          textDecoration: "none", 
                          color: "var(--text-main)", 
                          fontSize: "0.9rem", 
                          display: "flex", 
                          alignItems: "center", 
                          gap: "8px",
                          transition: "var(--transition)"
                        }}
                      >
                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--btn-orange)" }} />
                        <span style={{ fontWeight: "500" }}>{s.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={faqs} title="SEO Services Questions, Answered" />

      {/* ── Client Reviews ── */}
      <StructureTail skip={["contact"]} />

      <GoogleReviews />

      {/* ── Consultation CTA ── */}
      <section style={{ 
        background: "var(--dark-navy)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Need a Tailored Strategy for Your Business?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Whether you need a full-scale organic SEO roadmap or a custom web development package, our team is ready to analyze your requirements.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Claim Free SEO Audit
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
