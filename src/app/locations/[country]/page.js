import Link from "next/link";
import { notFound } from "next/navigation";
import { targetLocations, getLocationBySlug } from "@/data/locationsData";
import { 
  Globe, 
  MapPin, 
  CheckCircle, 
  Phone, 
  ArrowRight, 
  Clock, 
  CreditCard, 
  ShieldCheck, 
  HelpCircle,
  Award
} from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import StructureTail from "@/components/StructureSections";

export async function generateStaticParams() {
  return targetLocations.map((loc) => ({
    country: loc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { country } = await params;
  const location = getLocationBySlug(country);

  if (!location) {
    return { title: "Location Not Found | Ahmad Local SEO Expert" };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `https://ahmad-local-seo-expert.vercel.app/locations/${location.slug}`,
    },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://ahmad-local-seo-expert.vercel.app/locations/${location.slug}`,
    },
  };
}

export default async function RegionalLocationPage({ params }) {
  const { country } = await params;
  const location = getLocationBySlug(country);

  if (!location) {
    notFound();
  }

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "140px 0 80px", 
        position: "relative" 
      }}>
        <div className="container" style={{ maxWidth: "950px" }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "20px", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link href="/services" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>Locations</Link>
            {" / "}
            <span style={{ color: "var(--primary)", fontWeight: "600" }}>{location.country}</span>
          </nav>

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(16, 96, 208, 0.25)",
            border: "1px solid rgba(16, 96, 208, 0.45)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.95rem",
            fontWeight: "600",
            marginBottom: "20px",
            color: "#60a5fa"
          }}>
            <span>{location.flag}</span> International Remote Delivery Model
          </div>

          <h1 style={{ fontSize: "clamp(2.3rem, 4.5vw, 3.6rem)", color: "white", marginBottom: "20px", fontWeight: "800", lineHeight: "1.2" }}>
            {location.headline}
          </h1>

          <p style={{ fontSize: "1.2rem", lineHeight: "1.7", color: "rgba(255,255,255,0.85)", marginBottom: "35px" }}>
            {location.subheadline}
          </p>

          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 32px" }}>
              Claim Free {location.country} SEO Audit <ArrowRight size={18} />
            </Link>
            <a 
              href="tel:+923196902479" 
              className="btn btn-call-nav"
              aria-label="Call Now: 03196902479"
            >
              <Phone size={18} /> +92 319 6902479
            </a>
            <a 
              href="https://wa.me/923196902479" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline" 
              style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}
            >
              WhatsApp Direct
            </a>
          </div>
        </div>
      </section>

      {/* ── Key Operational Specs Strip ── */}
      <section style={{ padding: "30px 0", background: "white", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "1000px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "25px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Clock className="text-primary" size={24} />
              <div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Time Zone Overlap:</div>
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>Direct Overlap Windows</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <CreditCard className="text-primary" size={24} />
              <div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Invoicing Currency:</div>
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>{location.currency}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck className="text-primary" size={24} />
              <div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Delivery Model:</div>
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>Senior Remote Specialists</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Clients in Country Choose Us ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "1050px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "50px", alignItems: "center" }}>
            <div>
              <div style={{ color: "var(--primary)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", fontSize: "0.85rem", marginBottom: "10px" }}>
                Target Market Specialization
              </div>
              <h2 style={{ fontSize: "2.3rem", marginBottom: "20px" }}>
                Tailored Digital Strategy for {location.country}
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "25px" }}>
                {location.overview}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {location.whyUs.map((point, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                    <CheckCircle size={18} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                    <span style={{ fontSize: "0.95rem", fontWeight: "500" }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ 
              background: "rgba(0, 48, 96, 0.03)", 
              padding: "35px", 
              borderRadius: "20px", 
              border: "1px solid var(--border)" 
            }}>
              <h3 style={{ fontSize: "1.3rem", marginBottom: "20px", color: "var(--dark-navy)" }}>
                Most Requested Services for {location.country}
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                {location.topServices.map((ts, idx) => (
                  <Link
                    key={idx}
                    href={`/services/${ts.slug}`}
                    style={{
                      background: "white",
                      padding: "18px 20px",
                      borderRadius: "14px",
                      border: "1px solid var(--border)",
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "var(--transition)"
                    }}
                  >
                    <span style={{ fontWeight: "600", color: "var(--text-main)", fontSize: "0.95rem" }}>
                      {ts.title}
                    </span>
                    <ArrowRight size={16} className="text-primary" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Honest Transparency Notice ── */}
      <section style={{ background: "rgba(0, 48, 96, 0.02)", padding: "60px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "850px", textAlign: "center" }}>
          <ShieldCheck size={36} className="text-primary" style={{ margin: "0 auto 15px" }} />
          <h3 style={{ fontSize: "1.5rem", marginBottom: "12px" }}>Radical Transparency & Zero Deception</h3>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.7", fontSize: "0.98rem" }}>
            Ahmad Local SEO Expert is proudly based in Multan, Pakistan. We never set up fake foreign mailboxes, virtual front offices, or pretend to be locally domiciled in {location.country}. Our clients choose us for our world-class technical competence, white-hat integrity, and exceptional return on investment.
          </p>
        </div>
      </section>

      {/* ── Client Reviews ── */}
      <StructureTail skip={["contact"]} />

      <GoogleReviews />

      {/* ── FAQs ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "850px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "2.2rem", marginBottom: "10px" }}>Frequently Asked Questions</h2>
            <p style={{ color: "var(--text-muted)" }}>Common questions about our {location.country} client partnerships.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {location.faqs.map((faq, i) => (
              <div 
                key={i}
                style={{ 
                  background: "white", 
                  borderRadius: "16px", 
                  padding: "25px 30px", 
                  border: "1px solid var(--border)", 
                  boxShadow: "var(--shadow)" 
                }}
              >
                <h3 style={{ fontSize: "1.1rem", marginBottom: "10px", display: "flex", alignItems: "center", gap: "10px", color: "var(--dark-navy)" }}>
                  <HelpCircle size={18} className="text-primary" /> {faq.q}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", paddingLeft: "28px" }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Scale Your {location.country} Search Presence Today
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Receive a forensic analysis of your local rankings, competitor gap analysis, and tailored quote.
          </p>
          <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 36px" }}>
              Request Free Audit
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ background: "transparent", color: "white", borderColor: "rgba(255,255,255,0.4)" }}>
              Contact Us Directly
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
