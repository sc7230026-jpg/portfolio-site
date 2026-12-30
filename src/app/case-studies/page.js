import Link from "next/link";
import { caseStudies } from "@/data/caseStudiesData";
import { TrendingUp, ArrowRight, CheckCircle, Award, Star } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";

export const metadata = {
  title: "Local SEO Case Studies & Client Results | Ahmad Local SEO Expert",
  description: "Local SEO case studies from Ahmad Local SEO Expert: Google Business Profile, Google Maps ranking and SEO results for real estate, dental, HVAC and e-commerce businesses — with the strategy behind each result.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/case-studies",
  },
};

const caseFaqs = [
  ["How long do results like these take?", "The case studies on this page report timeframes of three to six months. Your timeline depends on your starting point, competition and reviews; profile and listing fixes can show within weeks, while competitive Maps and organic movement usually takes months."],
  ["Do you guarantee similar results?", "No. Nobody can guarantee a Google ranking or a specific result, because Google controls the results and every market is different. We commit to the work, honest reporting, and a free audit first so you can judge the opportunity before paying."],
  ["Can you share client references?", "Client details are shared only with permission. Start with a free audit of your own Google Business Profile and website, and ask us about references relevant to your industry during that conversation."],
];
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://ahmad-local-seo-expert.vercel.app/case-studies" },
  ],
};
const serviceLinks = {
  "Local SEO Services": "/services/local-seo",
  "Local SEO": "/services/local-seo",
  "Google Business Profile Optimization": "/services/google-business-profile",
  "Web Redesign": "/services/wordpress-web-design",
  "High-Converting Landing Page Design": "/services/landing-page-design",
  "Google Ads Management": "/services/google-ads",
  "Website Maintenance": "/services/website-maintenance",
  "E-commerce Development": "/services/ecommerce-development",
  "Technical SEO": "/services/technical-seo",
  "Meta Ads Management": "/services/meta-ads",
};

export default function CaseStudiesPage() {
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
            <Award size={16} /> Reported Client Results
          </div>
          <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)", color: "var(--dark-navy)", marginBottom: "20px", fontWeight: "800" }}>
            Client Success Stories & <span style={{ color: "var(--primary)" }}>SEO Case Studies</span>
          </h1>
          <p style={{ fontSize: "1.2rem", lineHeight: "1.8", color: "var(--text-muted)", marginBottom: "35px" }}>
            Local SEO, Google Business Profile and Google Maps work for real estate, dental, HVAC and e-commerce businesses — the challenge, the strategy, and the reported results for each project.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary">
              Get Your Free Audit <ArrowRight size={18} />
            </Link>
            <Link href="/contact" className="btn btn-outline" >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: "35px 0 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ background: "#FFFFFF", border: "1px solid rgba(0, 48, 96, 0.12)", borderLeft: "4px solid var(--btn-orange, #FE7804)", borderRadius: "12px", padding: "18px 22px" }}>
            <p style={{ margin: 0, lineHeight: "1.75", color: "var(--dark-navy)" }}>
              <strong>How to read these results:</strong> figures below are reported results for each project over the timeframe shown. They describe those businesses and markets; they are not a guarantee of the same outcome for another business.
            </p>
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
                  background: "linear-gradient(135deg, rgba(0, 48, 96, 0.04) 0%, rgba(254, 120, 4, 0.08) 100%)", 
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
                    background: "var(--btn-orange)", 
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
                      <Link key={sIdx} href={serviceLinks[service] || "/services"} style={{ background: "rgba(254, 120, 4, 0.08)", color: "var(--dark-navy)", borderRadius: "100px", padding: "6px 14px", fontSize: "0.82rem", fontWeight: "600", textDecoration: "none" }}>{service}</Link>
                    ))}
                  </div>

                  <h3 style={{ fontSize: "1.15rem", marginBottom: "15px", color: "var(--dark-navy)" }}>Reported Results {study.timeframe ? <span style={{ color: "var(--text-muted)", fontWeight: "500", fontSize: "0.95rem" }}>({study.timeframe})</span> : null}</h3>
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
                    background: "rgba(254, 120, 4, 0.04)", 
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

      <FaqSection faqs={caseFaqs} title="Case Study Questions, Answered" />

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
            Want Results Like These? Start With a Free Audit
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            We will inspect your Google Business Profile, website, citations and competitors, then show you the prioritized fixes before you choose a package.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Get Your Free SEO Audit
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
