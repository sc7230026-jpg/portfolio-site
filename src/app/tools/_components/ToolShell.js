import Link from "next/link";
import { Check, X } from "lucide-react";
import FaqSection from "@/components/FaqSection";
import StructureTail from "@/components/StructureSections";

const BASE = "https://ahmad-local-seo-expert.vercel.app";

// Shared shell for individual free-tool pages: breadcrumb, H1, answer-first
// intro, the tool itself, how-to, honest does/doesn't trust block, visible
// FAQ (no FAQPage schema), related links and CTA. Schema: WebApplication +
// BreadcrumbList only, no invented ratings.
export default function ToolShell({
  slug,
  name,
  h1,
  intro,
  children,
  howTo,
  does,
  doesnt,
  faqs,
  faqLead,
  related,
}) {
  const url = `${BASE}/tools/${slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", name: "Ahmad Local SEO Expert", url: BASE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE },
        { "@type": "ListItem", position: 2, name: "Free Local SEO Tools", item: `${BASE}/tools` },
        { "@type": "ListItem", position: 3, name, item: url },
      ],
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="section-padding" style={{ background: "var(--light)", paddingBottom: "40px" }}>
        <div className="container" style={{ maxWidth: "920px" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "24px" }}>
            <Link href="/">Home</Link> {" › "}
            <Link href="/tools">Free Local SEO Tools</Link> {" › "}
            <span aria-current="page">{name}</span>
          </nav>
          <div className="badge">Free Tool · No Sign-Up</div>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", margin: "16px 0 18px", lineHeight: "1.2" }}>{h1}</h1>
          <p style={{ fontSize: "1.15rem", color: "var(--text-muted)", lineHeight: "1.7", maxWidth: "780px" }}>{intro}</p>
          <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", marginTop: "14px" }}>
            Runs in your browser — nothing you type here is uploaded or stored, and there is no email gate.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ paddingTop: "40px" }}>
        <div className="container" style={{ maxWidth: "920px" }}>{children}</div>
      </section>

      <section className="section-padding" style={{ background: "var(--light)" }}>
        <div className="container" style={{ maxWidth: "920px" }}>
          <h2 className="section-title">How to Use This Tool</h2>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {howTo.map((step, index) => (
              <div key={step.title} className="service-card">
                <div
                  style={{
                    width: "44px", height: "44px", borderRadius: "50%", background: "var(--btn-orange)",
                    color: "white", fontWeight: "800", display: "flex", alignItems: "center",
                    justifyContent: "center", marginBottom: "18px",
                  }}
                >
                  {index + 1}
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginTop: "48px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "16px", padding: "28px" }}>
              <h3 style={{ marginBottom: "16px" }}>What This Tool Does</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-muted)", lineHeight: "1.65" }}>
                {does.map((item) => (
                  <li key={item} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <Check size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "3px" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "16px", padding: "28px" }}>
              <h3 style={{ marginBottom: "16px" }}>What It Does Not Do</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-muted)", lineHeight: "1.65" }}>
                {doesnt.map((item) => (
                  <li key={item} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <X size={18} style={{ color: "var(--btn-orange)", flexShrink: 0, marginTop: "3px" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginTop: "28px", fontSize: "0.95rem" }}>
            This tool is provided free and as-is, for guidance only. Ahmad Local SEO Expert is not affiliated with
            Google. Always check the output before you publish or share it — see our{" "}
            <Link href="/terms-and-conditions">terms and conditions</Link>.
          </p>
        </div>
      </section>

      <FaqSection faqs={faqs} title={`${name} Questions`} lead={faqLead} />

      <section className="section-padding">
        <div className="container" style={{ maxWidth: "920px" }}>
          <h2 className="section-title">Related Tools &amp; Services</h2>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {related.map((item) => (
              <div key={item.href} className="service-card">
                <h3>
                  <Link href={item.href}>{item.label}</Link>
                </h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "48px", background: "var(--light)", border: "1px solid rgba(0, 48, 96, 0.12)",
              borderRadius: "16px", padding: "36px", textAlign: "center",
            }}
          >
            <h3 style={{ fontSize: "1.6rem", marginBottom: "12px" }}>Want This Done for You?</h3>
            <p style={{ color: "var(--text-muted)", lineHeight: "1.7", maxWidth: "640px", margin: "0 auto 24px" }}>
              Start with a free local SEO audit of your Google Business Profile, rankings, citations and reviews —
              or see our month-to-month local SEO packages from $149/month with no setup fee.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
              <Link href="/seo-audit" className="btn btn-primary">Get a Free SEO Audit</Link>
              <Link href="/packages" className="btn btn-outline">See Packages From $149/mo</Link>
            </div>
          </div>
        </div>
      </section>

      <StructureTail />
    </main>
  );
}
