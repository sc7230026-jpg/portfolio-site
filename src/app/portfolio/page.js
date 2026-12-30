import Link from "next/link";
import { portfolioProjects } from "@/data/portfolioData";
import { ArrowRight, Layers, CheckCircle } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";

export const metadata = {
  title: "Portfolio & Recent Work | Ahmad Local SEO Expert",
  description: "Browse featured web design, web development, SEO, and digital marketing projects delivered by Ahmad Local SEO Expert for clients worldwide.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/portfolio",
  },
};

export default function PortfolioPage() {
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
            <Layers size={16} /> Verified Production Projects
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "white", marginBottom: "20px", fontWeight: "800" }}>
            Our Work & <span style={{ color: "var(--primary)" }}>Project Portfolio</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "rgba(255,255,255,0.85)", marginBottom: "35px" }}>
            A selection of modern web platforms, local SEO campaigns, and digital growth systems delivered for businesses worldwide.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/services" className="btn btn-primary">
              View All Services <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Start a Project
            </Link>
          </div>
        </div>
      </section>

      {/* ── Projects Grid ── */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
            {portfolioProjects.map((project) => (
              <div 
                key={project.id}
                style={{
                  background: "white",
                  borderRadius: "20px",
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)",
                  padding: "35px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "var(--transition)"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                    <span style={{ 
                      background: "var(--light-blue)", 
                      color: "var(--primary)", 
                      padding: "4px 12px", 
                      borderRadius: "50px", 
                      fontSize: "0.8rem", 
                      fontWeight: "700" 
                    }}>
                      {project.category}
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      {project.client}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "var(--dark-navy)" }}>
                    {project.title}
                  </h3>

                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", marginBottom: "20px" }}>
                    {project.description}
                  </p>

                  <div style={{ 
                    background: "rgba(16, 96, 208, 0.05)", 
                    padding: "16px 20px", 
                    borderRadius: "12px", 
                    borderLeft: "3px solid var(--primary)",
                    marginBottom: "25px"
                  }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--primary)", marginBottom: "4px" }}>
                      Documented Outcome:
                    </div>
                    <div style={{ color: "var(--text-main)", fontWeight: "600", fontSize: "0.92rem" }}>
                      {project.results}
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "25px" }}>
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx}
                        style={{ 
                          background: "rgba(0, 48, 96, 0.04)", 
                          color: "var(--text-main)", 
                          padding: "4px 10px", 
                          borderRadius: "6px", 
                          fontSize: "0.8rem",
                          fontWeight: "500"
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <Link href="/case-studies" className="btn btn-outline" style={{ width: "100%", justifyContent: "center" }}>
                    Read Case Study Details <ArrowRight size={16} />
                  </Link>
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
            Have a Vision for Your Brand?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Whether you need a full website redesign or local search engine domination, we deliver production-grade excellence.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Request Free Audit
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
