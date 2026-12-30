import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  allServices, 
  getServiceBySlug, 
  getAllServiceSlugs, 
  serviceCategories 
} from "@/data/servicesData";
import { 
  CheckCircle, 
  ArrowRight, 
  ShieldCheck, 
  Phone, 
  HelpCircle, 
  Layers, 
  Zap, 
  TrendingUp, 
  Check, 
  Award 
} from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import { ValuesSection, NumbersSection, PortfolioSection } from "@/components/StructureSections";

// Generate static params for all 22 dedicated service pages
export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    slug,
  }));
}

// Generate dynamic metadata for each service page
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Ahmad Local SEO Expert",
    };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `https://ahmad-local-seo-expert.vercel.app/services/${service.slug}`,
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://ahmad-local-seo-expert.vercel.app/services/${service.slug}`,
      type: "website",
      images: [{ url: "/logo-og.svg", alt: "Ahmad Local SEO Expert" }],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  // Find related services from other categories or within same category
  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug && s.slug !== "seo-audit")
    .slice(0, 4);

  // FAQ Schema JSON-LD for rich snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDesc,
    provider: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
    ],
    url: `https://ahmad-local-seo-expert.vercel.app/services/${service.slug}`,
  };

  // Answer-first summaries, hand-written per core local SEO service only
  // (research 30 Dec 2026). Non-local services get no box: the $149
  // package price does not apply to web design or ads.
  const quickAnswers = {
    "local-seo": "Ahmad Local SEO Expert provides local SEO services for small business owners who need nearby customers to find them on Google. The work covers Google Business Profile optimization, local keyword research, citations and reviews, and acts as a Google Maps ranking service aimed at the Local 3-Pack. Monthly packages start at $149 with no setup fee; see the Packages page for details.",
    "google-business-profile": "Google Business Profile optimization and ongoing GBP management by Ahmad Local SEO Expert: categories, services, photos, posts, Q&A and review replies are set up and maintained so your profile competes in Google Maps results. GBP work is included in monthly local SEO packages starting at $149 with no setup fee.",
    "local-citations": "Local citations are directory listings that repeat your business name, address and phone number consistently, which supports Google Maps and local pack visibility. Ahmad Local SEO Expert builds and cleans up citations as part of monthly local SEO packages starting at $149 with no setup fee.",
    "seo-audit": "An SEO audit is a diagnostic review of your website, Google Business Profile, citations and competitors, ending in a prioritized list of fixes. Ahmad Local SEO Expert offers a free SEO audit before any package is recommended, so you see the problems and the plan first.",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://ahmad-local-seo-expert.vercel.app/services" },
      { "@type": "ListItem", position: 3, name: service.title, item: `https://ahmad-local-seo-expert.vercel.app/services/${service.slug}` },
    ],
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* Structured Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero Section ── */}
      <section style={{ 
        background: "linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%)", 
        color: "var(--dark-navy)", 
        padding: "135px 0 75px", 
        position: "relative" 
      }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "20px", fontSize: "0.85rem", color: "#52677D" }}>
            <Link href="/" style={{ color: "#52677D", textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link href="/services" style={{ color: "#52677D", textDecoration: "none" }}>Services</Link>
            {" / "}
            <span style={{ color: "var(--primary)", fontWeight: "600" }}>{service.title}</span>
          </nav>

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
            marginBottom: "20px",
            color: "#EA580C"
          }}>
            <Award size={16} /> {service.heroBadge}
          </div>

          <h1 style={{ fontSize: "clamp(2.3rem, 4.5vw, 3.6rem)", color: "var(--dark-navy)", marginBottom: "20px", fontWeight: "800", lineHeight: "1.2" }}>
            {service.headline}
          </h1>

          <p style={{ fontSize: "1.2rem", lineHeight: "1.7", color: "var(--text-muted)", marginBottom: "35px", maxWidth: "880px" }}>
            {service.subheadline}
          </p>

          {quickAnswers[service.slug] ? (
            <div style={{ background: "#FFFFFF", border: "1px solid rgba(0, 48, 96, 0.12)", borderLeft: "4px solid var(--btn-orange, #FE7804)", borderRadius: "12px", padding: "18px 22px", marginBottom: "35px", maxWidth: "880px" }}>
              <p style={{ margin: 0, lineHeight: "1.75", color: "var(--dark-navy)" }}>
                <strong>Quick answer:</strong> {quickAnswers[service.slug]}
              </p>
            </div>
          ) : null}

          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 32px" }}>
              {service.ctaLabel || "Claim Free SEO Audit"} <ArrowRight size={18} />
            </Link>
            <a 
              href="tel:+923196902479" 
              className="btn btn-call-nav" 
              style={{ padding: "16px 28px" }}
              aria-label="Call Now: +92 319 6902479"
            >
              <Phone size={18} /> +92 319 6902479
            </a>
            <a 
              href="https://wa.me/923196902479" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline" 
              style={{ background: "transparent", color: "var(--dark-navy)", borderColor: "rgba(0,48,96,0.35)", padding: "16px 28px" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Service Coverage & Technical Scope ── */}
      <section style={{ padding: "50px 0", background: "rgba(0, 48, 96, 0.02)", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          <div style={{ 
            background: "white", 
            borderRadius: "20px", 
            padding: "35px", 
            border: "1px solid var(--border)", 
            boxShadow: "var(--shadow)" 
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "35px" }}>
              <div>
                <h3 style={{ fontSize: "1.15rem", marginBottom: "15px", display: "flex", alignItems: "center", gap: "8px", color: "var(--dark-navy)" }}>
                  <Layers className="text-primary" size={20} /> Included Core Capabilities
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {service.mappedServices.map((ms, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}>
                      <CheckCircle size={16} style={{ color: "var(--primary)", flexShrink: 0 }} />
                      <span style={{ fontWeight: "600", color: "var(--text-main)" }}>{ms}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: "1.15rem", marginBottom: "15px", display: "flex", alignItems: "center", gap: "8px", color: "var(--dark-navy)" }}>
                  <Zap className="text-primary" size={20} /> Technical Deliverables
                </h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {service.technicalComponents.map((tc, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.95rem" }}>
                      <span style={{ 
                        width: "8px", 
                        height: "8px", 
                        borderRadius: "50%", 
                        background: "var(--btn-orange)", 
                        display: "inline-block", 
                        flexShrink: 0 
                      }} />
                      <span style={{ color: "var(--text-muted)" }}>{tc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Extra answer-first sections (data-driven; only services
             with extraSections in servicesData render these) ── */}
      {service.extraSections?.map((section, sIdx) => (
        <section
          key={sIdx}
          style={{
            padding: "65px 0",
            background: sIdx % 2 === 1 ? "rgba(0, 48, 96, 0.02)" : "var(--white)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="container" style={{ maxWidth: "1000px" }}>
            <h2 style={{ fontSize: "2.1rem", marginBottom: "16px", color: "var(--dark-navy)" }}>
              {section.heading}
            </h2>
            {section.intro ? (
              <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: "1.75", maxWidth: "880px", marginBottom: section.bullets || section.columns ? "28px" : "0" }}>
                {section.intro}
              </p>
            ) : null}

            {section.bullets ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "14px 30px" }}>
                {section.bullets.map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.98rem", lineHeight: "1.65" }}>
                    <CheckCircle size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ color: "var(--text-main)" }}>{item}</span>
                  </div>
                ))}
              </div>
            ) : null}

            {section.columns ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
                {section.columns.map((col, i) => (
                  <div
                    key={i}
                    style={{
                      background: "white",
                      padding: "28px",
                      borderRadius: "18px",
                      border: "1px solid var(--border)",
                      boxShadow: "var(--shadow)",
                    }}
                  >
                    <h3 style={{ fontSize: "1.15rem", marginBottom: "14px", fontWeight: "700", color: "var(--dark-navy)" }}>{col.title}</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {col.bullets.map((item, j) => (
                        <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "0.95rem", lineHeight: "1.6" }}>
                          <Check size={17} className="text-primary" style={{ flexShrink: 0, marginTop: "3px" }} />
                          <span style={{ color: "var(--text-muted)" }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {section.links ? (
              <div style={{ display: "flex", gap: "12px 28px", flexWrap: "wrap", marginTop: "28px" }}>
                {section.links.map((link, i) => (
                  <Link
                    key={i}
                    href={link.href}
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: "600", fontSize: "0.95rem", textDecoration: "none" }}
                  >
                    {link.label} <ArrowRight size={15} />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {/* ── Key Strategic Benefits ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ textAlign: "center", maxWidth: "750px", margin: "0 auto 50px" }}>
            <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
              {service.benefitsEyebrow || "Measurable Business Impact"}
            </div>
            <h2 style={{ fontSize: "2.4rem", marginBottom: "15px" }}>
              {service.benefitsHeading || `Why Invest in Professional ${service.title}?`}
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "1.05rem" }}>
              {service.benefitsIntro || "Every deliverable is calibrated to produce tangible commercial growth, higher customer acquisition, and defensible digital authority."}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "25px" }}>
            {service.benefits.map((benefit, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: "white", 
                  padding: "30px", 
                  borderRadius: "18px", 
                  border: "1px solid var(--border)", 
                  boxShadow: "var(--shadow)",
                  display: "flex",
                  gap: "16px",
                  alignItems: "flex-start",
                  transition: "var(--transition)"
                }}
              >
                <div style={{ 
                  width: "42px", 
                  height: "42px", 
                  borderRadius: "12px", 
                  background: "var(--light-orange)", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center", 
                  flexShrink: 0 
                }}>
                  <Check size={20} className="text-primary" />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.1rem", marginBottom: "8px", fontWeight: "700" }}>Key Benefit #{idx + 1}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.6" }}>{benefit}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Frequently Asked Questions ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ textAlign: "center", marginBottom: "45px" }}>
            <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
              Direct Answers
            </div>
            <h2 style={{ fontSize: "2.3rem", marginBottom: "15px" }}>Frequently Asked Questions</h2>
            <p style={{ color: "var(--text-muted)" }}>
              Clear, honest explanations regarding our {service.title}.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {service.faqs.map((faq, i) => (
              <div 
                key={i}
                style={{ 
                  background: "white", 
                  borderRadius: "16px", 
                  padding: "28px 30px", 
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)"
                }}
              >
                <h3 style={{ fontSize: "1.15rem", marginBottom: "12px", display: "flex", alignItems: "flex-start", gap: "10px", color: "var(--dark-navy)" }}>
                  <HelpCircle size={20} className="text-primary" style={{ flexShrink: 0, marginTop: "2px" }} />
                  {faq.q}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", paddingLeft: "30px" }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Client Reviews ── */}
      <ValuesSection />
      <NumbersSection />

      {/* ── 4-Step Strategic Execution Process ── */}
      <section style={{ background: "rgba(0, 48, 96, 0.02)", padding: "90px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 50px" }}>
            <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
              {service.processEyebrow || "Structured Methodology"}
            </div>
            <h2 style={{ fontSize: "2.4rem", marginBottom: "15px" }}>{service.processHeading || "Our 4-Step Execution Framework"}</h2>
            <p style={{ color: "var(--text-muted)" }}>
              {service.processIntro || "A disciplined, milestone-driven process ensuring predictable delivery and compounding results."}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "25px" }}>
            {service.process.map((step, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: "white", 
                  padding: "35px 25px", 
                  borderRadius: "20px", 
                  border: "1px solid var(--border)",
                  boxShadow: "var(--shadow)",
                  position: "relative"
                }}
              >
                <div style={{ 
                  fontSize: "2rem", 
                  fontWeight: "800", 
                  color: "var(--primary)", 
                  fontFamily: "Outfit, sans-serif", 
                  marginBottom: "15px",
                  opacity: 0.85
                }}>
                  {step.step}
                </div>
                <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", fontWeight: "700" }}>{step.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: "1.7" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PortfolioSection />

      <GoogleReviews />

      {/* ── Related Services (Internal Linking) ── */}
      <section style={{ padding: "80px 0", background: "rgba(0, 48, 96, 0.02)", borderTop: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "1100px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px", flexWrap: "wrap", gap: "20px" }}>
            <div>
              <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "8px" }}>
                Explore More Solutions
              </div>
              <h2 style={{ fontSize: "2rem" }}>Complementary Digital Growth Services</h2>
            </div>
            <Link href="/services" className="btn btn-outline" style={{ padding: "12px 24px" }}>
              View All 22 Services <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            {relatedServices.map((rel, idx) => (
              <Link 
                key={idx}
                href={`/services/${rel.slug}`}
                style={{ 
                  textDecoration: "none", 
                  background: "white", 
                  padding: "25px", 
                  borderRadius: "16px", 
                  border: "1px solid var(--border)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "var(--transition)"
                }}
              >
                <div>
                  <h4 style={{ color: "var(--dark-navy)", fontSize: "1.1rem", marginBottom: "10px" }}>{rel.title}</h4>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: "1.6", marginBottom: "15px" }}>{rel.shortDesc}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--primary)", fontWeight: "600", fontSize: "0.88rem" }}>
                  Learn More <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Consultation & Audit CTA ── */}
      <section style={{ 
        background: "var(--dark-navy)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            {service.finalCtaHeading || "Ready to Accelerate Your Search Dominance?"}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            {service.finalCtaText || "Contact Ahmad Local SEO Expert today for a free custom audit and strategic consultation tailored specifically to your website."}
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Request Free SEO Audit
            </Link>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              WhatsApp Directly
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
