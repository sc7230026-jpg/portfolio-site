import { Check } from "lucide-react";
import Link from "next/link";
import StructureTail from "@/components/StructureSections";
import FaqSection from "@/components/FaqSection";

export const metadata = {
  title: "Local SEO Packages & Pricing | From $149/mo – Ahmad Local SEO Expert",
  description: "Transparent local SEO packages: Basic $149, Standard $299 and Premium $499 per month, no setup fee. GBP optimization, citations, reviews and monthly reporting included.",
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
      ctaText: "Start With Basic",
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
      ctaText: "Start With Standard",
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
      ctaText: "Start With Premium",
      highlight: false,
    },
  ];

  // Same features as the cards above, nothing added: true = included,
  // false = not listed in that package, text = the quantity included.
  const comparison = [
    ["Google Business Profile Optimization", true, false, false],
    ["Google Posts per Month", "4", "8", false],
    ["Keywords Tracking", "5", "10", "20"],
    ["Local Citations", "20", "40", false],
    ["Monthly Performance Report", true, true, true],
    ["Review Generation System", false, true, false],
    ["On-Page Local SEO", false, true, false],
    ["Geo-Grid Rank Tracking", false, true, false],
    ["Technical SEO", false, false, true],
    ["Schema Markup Setup", false, false, true],
    ["Local Link Building", false, false, true],
    ["Monthly Strategy Call", false, false, true],
    ["No Setup Fee", true, true, true],
  ];

  const fits = [
    {
      title: "Basic — Starting Out",
      text: "For a small business that first needs its Google Business Profile properly optimized, regular Google Posts, citations and a monthly report, without a setup fee.",
    },
    {
      title: "Standard — Growing",
      text: "For a growing business that wants more keywords tracked, a review generation system, on-page local SEO and geo-grid rank tracking to see where it ranks across its area.",
    },
    {
      title: "Premium — Competitive Market",
      text: "For a business in a competitive market that also needs technical SEO, schema markup, local link building and a monthly strategy call.",
    },
  ];

  const steps = [
    {
      title: "Free Audit First",
      text: <>We review your Google Business Profile, rankings, citations, reviews and competitors before recommending a package. <Link href="/seo-audit">Get your free local SEO audit</Link>.</>,
    },
    {
      title: "A Clear Plan",
      text: <>Based on the audit, we recommend the package that fits your goals and market — see our <Link href="/services/local-seo">local SEO services</Link> and <Link href="/services/google-business-profile">Google Business Profile optimization</Link> for what the work covers.</>,
    },
    {
      title: "Monthly Work",
      text: "Each month we carry out the work in your package — profile updates, Google Posts, citations, reviews and tracking, depending on the package you choose.",
    },
    {
      title: "Monthly Reporting",
      text: "You receive a report on the work done and the movement in your tracked rankings and profile actions, such as calls and direction requests where available.",
    },
  ];

  const pricingSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Local SEO Packages",
    url: "https://ahmad-local-seo-expert.vercel.app/packages",
    itemListElement: plans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.price.replace("$", ""),
      priceCurrency: "USD",
      description: `${plan.description} Includes: ${plan.features.join(", ")}.`,
    })),
  };

  const faqs = [
    ["How much does local SEO cost?", <>At Ahmad Local SEO Expert, local SEO packages start at $149 per month for the Basic Package. The Standard Package is $299 per month and the Premium Package is $499 per month, with no setup fee on any package. For comparison, international managed local SEO typically starts around $499 to $725 per month. Not sure which fits? <Link href="/seo-audit">Start with a free local SEO audit</Link>.</>],
    ["What is included in a local SEO package?", <>It depends on the package. Basic ($149/month) covers <Link href="/services/google-business-profile">Google Business Profile optimization</Link>, 4 Google Posts per month, tracking for 5 keywords, 20 local citations and a monthly performance report. Standard ($299/month) covers 10 keywords, 8 Google Posts, a review generation system, 40 local citations, on-page local SEO and geo-grid rank tracking. Premium ($499/month) covers 20 keywords, technical SEO, schema markup setup, local link building and a monthly strategy call. No package has a setup fee, and the comparison table above shows each package exactly as listed.</>],
    ["How long does local SEO take to show results?", "Google Business Profile improvements can show within weeks. Competitive rankings generally take three to six months of consistent work. Progress is tracked and reported monthly, so you can see movement before full results arrive."],
    ["Do you guarantee first-page or #1 rankings?", "No. No honest agency can guarantee Google rankings, because Google controls the results. What we guarantee is the work itself: a properly optimized Google Business Profile, citations, posts, review system and monthly reporting, all visible to you."],
    ["Is local SEO worth it for a small business?", "Yes, if customers search for your service near them. Local SEO services for small business put your business in Google Maps and the Local Pack, where nearby customers call and visit. The Basic Package at $149 per month is built for small businesses that want a properly optimized Google presence without a setup fee."],
    ["Is there a setup fee or long contract?", "No. There is no setup fee on any package, and every package is month-to-month with no long-term contract — Basic is $149 per month, Standard is $299 per month and Premium is $499 per month. You stay because the work and monthly reports are worth it, not because a contract locks you in."],
    ["How do I cancel my package?", <>Cancel anytime by giving us notice in writing (email or WhatsApp message) before your next billing cycle starts, and you will not be charged again. Cancellation takes effect at the end of your current paid cycle. We do not offer a refund guarantee, so fees for a cycle that has already started are not refunded. Full details are in our <Link href="/terms-and-conditions">terms and conditions</Link>.</>],
    ["How do I pay, and when does work start?", "Work starts after your first payment. Payment is by bank transfer, with card payment coming soon — ask us about the current payment options when you choose a package, and we will confirm the details in writing before you pay anything. After that, each monthly cycle is billed in advance and you receive a monthly report on the work done."],
    ["What is the difference between Standard and Premium?", "Standard ($299/month) focuses on local visibility: 10 keywords tracked, 8 Google Posts per month, a review generation system, 40 local citations, on-page local SEO and geo-grid rank tracking. Premium ($499/month) is for competitive markets: 20 keywords tracked, technical SEO, schema markup setup, local link building and a monthly strategy call. The comparison table above lists both packages exactly; if you are unsure which fits, start with the free audit and we will recommend one."],
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingSchema) }} />
      {/* Packages Hero */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container text-center">
          <div className="badge">Transparent Pricing</div>
          <h1 style={{ fontSize: "3.5rem", marginBottom: "20px" }}>
            Local SEO Packages From <span className="text-primary">$149/Month</span> — No Setup Fee
          </h1>
          <p style={{ maxWidth: "800px", margin: "0 auto", fontSize: "1.2rem", color: "var(--text-muted)", lineHeight: "1.7" }}>
            Three monthly local SEO packages: Basic at $149, Standard at $299 and Premium at $499 per month, with no setup fee on any package. Not sure which one fits your business? Start with a free local SEO audit and we will recommend the right package before you spend anything.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", marginTop: "32px" }}>
            <Link href="/seo-audit" className="btn btn-primary">Not Sure? Get a Free Audit First</Link>
            <Link href="/contact" className="btn btn-outline">Ask About a Package</Link>
          </div>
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
                  href="/contact"
                  className={`btn ${plan.highlight ? "btn-primary" : "btn-outline"}`}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  {plan.ctaText}
                </Link>
                <p style={{ textAlign: "center", marginTop: "14px", fontSize: "0.9rem" }}>
                  <a
                    href={`https://wa.me/923196902479?text=${encodeURIComponent(`Hi, I am interested in the ${plan.name} (${plan.price}/month).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Or WhatsApp us about {plan.name.replace(" Package", "")}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Compare Local SEO Packages</h2>
            <p className="section-subtitle">Every feature below is shown exactly as listed in each package above, so you can compare Basic, Standard and Premium side by side.</p>
          </div>
          <div style={{ overflowX: "auto", background: "#FFFFFF", borderRadius: "16px", border: "1px solid rgba(0, 48, 96, 0.12)" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem", minWidth: "640px" }}>
              <thead>
                <tr style={{ background: "var(--dark-navy)", color: "white" }}>
                  <th style={{ textAlign: "left", padding: "16px 20px" }}>Feature</th>
                  {plans.map((plan) => (
                    <th key={plan.name} style={{ textAlign: "center", padding: "16px 20px" }}>
                      {plan.name.replace(" Package", "")}
                      <span style={{ display: "block", fontWeight: "500", fontSize: "0.85rem", opacity: 0.85 }}>{plan.price}/month</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map(([feature, ...values], rowIndex) => (
                  <tr key={feature} style={{ background: rowIndex % 2 === 1 ? "var(--light)" : "#FFFFFF", borderTop: "1px solid rgba(0, 48, 96, 0.08)" }}>
                    <th scope="row" style={{ textAlign: "left", padding: "14px 20px", fontWeight: "600", color: "var(--dark)" }}>{feature}</th>
                    {values.map((value, colIndex) => (
                      <td key={colIndex} style={{ textAlign: "center", padding: "14px 20px", color: "var(--text-muted)" }}>
                        {value === true ? (
                          <Check size={18} style={{ color: "var(--primary)" }} aria-label="Included" />
                        ) : value === false ? (
                          <span aria-label="Not included">—</span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ textAlign: "center", color: "var(--text-muted)", marginTop: "24px", lineHeight: "1.7" }}>
            Need a combination that is not shown here? <Link href="/contact">Ask us</Link> before choosing, or <Link href="/seo-audit">start with the free audit</Link> and we will recommend the package that fits.
          </p>
        </div>
      </section>

      {/* Which Package Fits */}
      <section className="section-padding">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Which Package Fits Your Business?</h2>
            <p className="section-subtitle">Local SEO services for small business and growing companies alike — choose by where your business is now, not by the biggest feature list.</p>
          </div>
          <div className="services-grid">
            {fits.map((fit) => (
              <div key={fit.title} className="service-card">
                <h3>{fit.title}</h3>
                <p>{fit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">From free audit to monthly reporting, here is what happens when you start a package.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {steps.map((step, index) => (
              <div key={step.title} className="service-card">
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "var(--btn-orange)",
                    color: "white",
                    fontWeight: "800",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "18px",
                  }}
                >
                  {index + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "880px" }}>
          <div className="text-center">
            <h2 className="section-title">Package Terms, Plainly</h2>
            <p className="section-subtitle">Month-to-month packages with no long-term contract. Here is exactly how billing, cancellation and reporting work.</p>
          </div>
          <div style={{ background: "var(--light)", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "16px", padding: "32px" }}>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "14px", color: "var(--text-muted)", lineHeight: "1.7" }}>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>Monthly prices:</strong> Basic $149/month, Standard $299/month, Premium $499/month.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>No setup fee</strong> on any package.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>Month-to-month, no long-term contract.</strong> Every package runs one monthly billing cycle at a time.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>Cancel anytime:</strong> give us notice in writing (email or WhatsApp message) before your next billing cycle starts and you will not be charged again. Cancellation takes effect at the end of your current paid cycle, and we do not offer a refund guarantee for a cycle that has already started.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>Payment:</strong> by bank transfer, with card payment coming soon. Work starts after your first payment, and each monthly cycle is billed in advance. Ask us about current payment options before you start — details are confirmed in writing before you pay.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>Monthly reports:</strong> every package includes a monthly report on the work done and your tracked rankings and profile actions.</span>
              </li>
              <li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span><strong style={{ color: "var(--dark)" }}>No ranking or refund guarantee:</strong> we guarantee the work and reporting described above, not Google rankings or sales. See our <Link href="/terms-and-conditions">terms and conditions</Link> for the full terms, or <Link href="/contact">ask us</Link> before choosing a package.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FaqSection faqs={faqs} title="Pricing Questions, Answered" lead="Local SEO services for small business, with packages from $149 to $499 per month and no setup fee. Here are the questions businesses ask most before choosing a plan." />
      <StructureTail />

    </main>
  );
}
