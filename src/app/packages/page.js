import { Check } from "lucide-react";
import Link from "next/link";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";

export const metadata = {
  title: "SEO Packages & Pricing | Ahmad Local SEO Expert",
  description: "Explore our transparent SEO packages and pricing plans. Choose a plan that fits your business stage and dominate search results.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/packages" },
};

export default function Packages() {
  const plans = [
    {
      name: "Basic Package",
      price: "$149",
      description: "For a business that wants a properly optimized Google presence and steady local visibility.",
      features: [
        "Google Business Profile Optimization",
        "4 Google Posts per Month",
        "5 Keywords Tracking",
        "20 Local Citations",
        "Monthly Performance Report",
        "No Setup Fee",
      ],
      ctaText: "Select Basic",
      highlight: false,
    },
    {
      name: "Standard Package",
      price: "$299",
      description: "Our most popular package for growing businesses that want more keywords, reviews and local rankings.",
      features: [
        "10 Keywords Tracking",
        "8 Google Posts per Month",
        "Review Generation System",
        "40 Local Citations",
        "On-Page Local SEO",
        "Geo-Grid Rank Tracking",
        "No Setup Fee",
      ],
      ctaText: "Select Standard",
      highlight: true,
    },
    {
      name: "Premium Package",
      price: "$499",
      description: "A complete local SEO programme for businesses in competitive markets.",
      features: [
        "20 Keywords Tracking",
        "Technical SEO",
        "Schema Markup Setup",
        "Local Link Building",
        "Monthly Strategy Call",
        "No Setup Fee",
      ],
      ctaText: "Select Premium",
      highlight: false,
    },
  ];

  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Local SEO Packages",
    itemListElement: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.price.replace("$", ""),
      priceCurrency: "USD",
      description: plan.description,
    })),
  };

  const faqs = [
    ["How much does local SEO cost?", <>At Ahmad Local SEO Expert, local SEO packages start at $149 per month for the Basic Package. The Standard Package is $299 per month and the Premium Package is $499 per month, with no setup fee on any package. For comparison, international managed local SEO typically starts around $499 to $725 per month. See the <Link href="/packages">local SEO packages</Link> above for full details.</>],
    ["How long does local SEO take to show results?", "Google Business Profile improvements can show within weeks. Competitive rankings generally take three to six months of consistent work. Progress is tracked and reported monthly, so you can see movement before full results arrive."],
    ["Do you guarantee first-page or #1 rankings?", "No. No honest agency can guarantee Google rankings, because Google controls the results. What we guarantee is the work itself: a properly optimized Google Business Profile, citations, posts, review system and monthly reporting, all visible to you."],
    ["Is local SEO worth it for a small business?", "Yes, if customers search for your service near them. Local SEO services for small business put your business in Google Maps and the Local Pack, where nearby customers call and visit. The Basic Package at $149 per month is built for small businesses that want a properly optimized Google presence without a setup fee."]
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }} />
      {/* Packages Hero */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container text-center">
          <div className="badge">Transparent Pricing</div>
          <h1 style={{ fontSize: "3.5rem", marginBottom: "20px" }}>
            Invest in Your <span className="text-primary">Success</span>
          </h1>
          <p style={{ maxWidth: "800px", margin: "0 auto", fontSize: "1.2rem", color: "var(--text-muted)" }}>
            Choose a plan that fits your business stage. No hidden fees, just real, measurable growth.
          </p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="section-padding">
        <div className="container">
          <div
            className="services-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "30px",
            }}
          >
            {plans.map((plan, index) => (
              <div
                key={index}
                className="service-card"
                style={{
                  border: plan.highlight ? "3px solid var(--primary)" : "1px solid rgba(0, 48, 96, 0.12)",
                  position: "relative",
                  transform: plan.highlight ? "scale(1.03)" : "none",
                  boxShadow: plan.highlight ? "0 20px 40px rgba(254, 120, 4, 0.15)" : "var(--shadow)",
                }}
              >
                {plan.highlight && (
                  <div
                    className="badge"
                    style={{
                      position: "absolute",
                      top: "-20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "var(--btn-orange)",
                      color: "white",
                      boxShadow: "0 10px 20px rgba(254, 120, 4, 0.25)",
                    }}
                  >
                    Most Popular
                  </div>
                )}
                <h3 style={{ fontSize: "1.6rem", marginTop: plan.highlight ? "10px" : "0" }}>
                  {plan.name}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", margin: "15px 0" }}>
                  {plan.description}
                </p>
                <div style={{ fontSize: "2.8rem", fontWeight: "800", margin: "15px 0", color: "var(--dark)" }}>
                  {plan.price}
                  <span style={{ fontSize: "1rem", color: "var(--text-muted)", fontWeight: "500" }}>/mo</span>
                </div>
                <ul
                  style={{
                    listStyle: "none",
                    padding: "0",
                    marginBottom: "35px",
                    flexGrow: 1,
                  }}
                >
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      style={{
                        marginBottom: "12px",
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        fontSize: "0.9rem",
                        color: "var(--text-muted)",
                        lineHeight: "1.4",
                      }}
                    >
                      <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "2px" }} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#contact"
                  className={`btn ${plan.highlight ? "btn-primary" : "btn-outline"}`}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  {plan.ctaText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={faqs} title="Pricing Questions, Answered" lead="Local SEO services for small business, with packages from $149 to $499 per month and no setup fee. Here are the questions businesses ask most before choosing a plan." />
      <StructureTail />

    </main>
  );
}
