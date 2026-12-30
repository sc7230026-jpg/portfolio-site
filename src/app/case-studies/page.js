import Link from "next/link";
import { caseStudies } from "@/data/caseStudiesData";
import { TrendingUp, ArrowRight, CheckCircle, Award, Star } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";

export const metadata = {
  title: "Case Studies & Measurable SEO Results | Ahmad Local SEO Expert",
  description: "Explore real-world case studies and documented growth results achieved for clients across USA, UK, Canada, and Pakistan by Ahmad Local SEO Expert.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero ── */}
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
            background: "rgba(16, 96, 208, 0.25)",
            border: "1px solid rgba(16, 96, 208, 0.45)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "24px",
            color: "#60a5fa"
          }}>
            <Award size={16} /> Documented Growth & Measurable ROI
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "white", marginBottom: "20px", fontWeight: "800" }}>
            Client Success Stories & <span style={{ color: "var(--primary)" }}>SEO Case Studies</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", marginBottom: "35px" }}>
            Discover how we engineer high-converting digital strategies that take businesses from obscurity to the top of Google search results and Google Maps 3-Pack.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary">
              Get Your Free Audit <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* ── Case Studies List ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "60px" }}>
            {caseStudies.map((study, idx) => (
              <div 
                key={study.id}
                style={{
                  background: "white",
                  borderRadius: "24px",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)",
                  overflow: "hidden"
                }}
              >
                {/* Header Bar */}
                <div style={{ 
                  background: "linear-gradient(135deg, rgba(0, 48, 96, 0.04) 0%, rgba(16, 96, 208, 0.08) 100%)", 
                  padding: "30px 40px", 
                  borderBottom: "1px solid var(--border)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "15px"
                }}>
                  <div>
                    <span style={{ 
                      fontSize: "0.85rem", 
                      fontWeight: "700", 
                      color: "var(--primary)", 
                      textTransform: "uppercase", 
                      letterSpacing: "0.5px" 
                    }}>
                      {study.industry} • {study.location}
                    </span>
                    <h2 style={{ fontSize: "1.7rem", marginTop: "5px", color: "var(--dark-navy)" }}>
                      {study.title}
                    </h2>
                  </div>
                  <div style={{ 
                    background: "var(--primary)", 
                    color: "white", 
                    padding: "6px 16px", 
                    borderRadius: "50px", 
                    fontSize: "0.85rem", 
                    fontWeight: "700" 
                  }}>
                    Timeframe: {study.timeframe}
                  </div>
                </div>

                {/* Content Body */}
                <div style={{ padding: "40px" }}>
                  <p style={{ fontSize: "1.1rem", lineHeight: "1.7", color: "var(--text-main)", marginBottom: "30px" }}>
                    {study.summary}
                  </p>

                  {/* Services Provided */}
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "25px" }}>
                    <span style={{ fontSize: "0.8rem", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted)", alignSelf: "center" }}>Services:</span>
                    {study.servicesProvided.map((service, sIdx) => (
                      <span key={sIdx} style={{ background: "rgba(16, 96, 208, 0.08)", color: "var(--dark-navy)", borderRadius: "100px", padding: "6px 14px", fontSize: "0.82rem", fontWeight: "600" }}>{service}</span>
                    ))}
                  </div>

                  <h3 style={{ fontSize: "1.15rem", marginBottom: "15px", color: "var(--dark-navy)" }}>Results {study.timeframe ? <span style={{ color: "var(--text-muted)", fontWeight: "500", fontSize: "0.95rem" }}>({study.timeframe})</span> : null}</h3>
                  {/* Metrics Grid */}
                  <div style={{ 
                    display: "grid", 
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", 
                    gap: "20px", 
                    marginBottom: "35px",
                    background: "rgba(0, 48, 96, 0.02)",
                    padding: "25px",
                    borderRadius: "16px",
                    border: "1px solid var(--border)"
                  }}>
                    {study.results.map((res, rIdx) => (
                      <div key={rIdx} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "2.2rem", fontWeight: "800", color: "var(--primary)", fontFamily: "Outfit, sans-serif" }}>
                          {res.metric}
                        </div>
                        <div style={{ color: "var(--text-muted)", fontSize: "0.88rem", fontWeight: "600", marginTop: "4px" }}>
                          {res.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Challenge & Strategy */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "35px", marginBottom: "35px" }}>
                    <div>
                      <h4 style={{ fontSize: "1.15rem", marginBottom: "12px", color: "var(--dark-navy)" }}>The Challenge:</h4>
                      <p style={{ color: "var(--text-muted)", lineHeight: "1.7", fontSize: "0.95rem" }}>{study.challenge}</p>
                    </div>
                    <div>
                      <h4 style={{ fontSize: "1.15rem", marginBottom: "12px", color: "var(--dark-navy)" }}>Strategic Roadmap Executed:</h4>
                      <ul style={{ listStyle: "none", padding: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
                        {study.strategy.map((strat, sIdx) => (
                          <li key={sIdx} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.92rem", color: "var(--text-muted)" }}>
                            <CheckCircle size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "3px" }} />
                            <span>{strat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Client Testimonial */}
                  <div style={{ 
                    background: "rgba(16, 96, 208, 0.04)", 
                    padding: "25px 30px", 
                    borderRadius: "16px", 
                    borderLeft: "4px solid var(--primary)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px"
                  }}>
                    <div style={{ display: "flex", gap: "4px", color: "#f59e0b" }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="#f59e0b" />
                      ))}
                    </div>
                    <blockquote style={{ fontStyle: "italic", color: "var(--text-main)", fontSize: "0.98rem", lineHeight: "1.7" }}>
                      &ldquo;{study.testimonial.quote}&rdquo;
                    </blockquote>
                    <div style={{ fontSize: "0.88rem", fontWeight: "700", color: "var(--dark-navy)" }}>
                      {study.testimonial.author} &mdash; <span style={{ fontWeight: "500", color: "var(--text-muted)" }}>{study.testimonial.role}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Reviews ── */}
      <StructureTail skip={["portfolio", "contact"]} />

      <GoogleReviews />

      {/* ── CTA ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Ready to Become Our Next Success Story?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Let us inspect your website and show you how to capture dominant rankings in your geographic market.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Claim Free SEO Audit
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Contact Us Today
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
