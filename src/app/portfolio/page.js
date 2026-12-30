import Link from "next/link";
import { portfolioProjects } from "@/data/portfolioData";
import { ArrowRight, Layers, CheckCircle } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";

export const metadata = {
  title: "Our Work: SEO & Web Design Portfolio | Ahmad Local SEO Expert",
  description: "Recent local SEO, web design and e-commerce projects from Ahmad Local SEO Expert, with the reported outcome for each project and links to detailed case studies.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/portfolio",
  },
};

const portfolioFaqs = [
  ["Can I see examples of your work?", "Yes. This page summarises recent local SEO, web design and e-commerce projects, and the case studies page explains the challenge, strategy and reported results behind the main projects in more detail."],
  ["Have you worked with businesses like mine?", "Projects shown here cover real estate, dental, home services, e-commerce, legal and automotive businesses. If your industry is different, ask during the free audit and we will explain honestly what local SEO can and cannot do in your market."],
  ["Do you redesign existing websites?", "Yes. WordPress redesigns are planned to protect existing rankings with a URL map and redirects, and web design scope is quoted in writing before work starts."],
];
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://ahmad-local-seo-expert.vercel.app/portfolio" },
  ],
};

export default function PortfolioPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* ── Hero ── */}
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
            <Layers size={16} /> Recent Client Projects
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "var(--dark-navy)", marginBottom: "20px", fontWeight: "800" }}>
            Recent Work &amp; <span style={{ color: "var(--primary)" }}>Client Projects</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "var(--text-muted)", marginBottom: "35px" }}>
            Local SEO, web design and e-commerce projects for businesses in Pakistan and internationally. Each summary shows the work done and the reported outcome; detailed strategy is on the case studies page.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/services" className="btn btn-primary">
              View All Services <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline" >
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
                      background: "var(--light-orange)", 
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
                    background: "rgba(254, 120, 4, 0.05)", 
                    padding: "16px 20px", 
                    borderRadius: "12px", 
                    borderLeft: "3px solid var(--primary)",
                    marginBottom: "25px"
                  }}>
                    <div style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--primary)", marginBottom: "4px" }}>
                      Reported Outcome:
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

      <FaqSection faqs={portfolioFaqs} title="Portfolio Questions, Answered" />

      {/* ── Client Reviews ── */}
      <StructureTail skip={["portfolio", "contact"]} />

      <GoogleReviews />

      {/* ── CTA ── */}
      <section style={{ 
        background: "var(--dark-navy)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Want Similar Work for Your Business?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Start with a free audit of your Google Business Profile and website, or tell us about your redesign or store project for a fixed quote.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Get Your Free SEO Audit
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
