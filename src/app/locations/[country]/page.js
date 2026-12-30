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
      images: [{ url: "/logo-og.svg", alt: "Ahmad Local SEO Expert" }],
    },
  };
}

export default async function RegionalLocationPage({ params }) {
  const { country } = await params;
  const location = getLocationBySlug(country);

  if (!location) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Local SEO Services for ${location.country} Businesses`,
    serviceType: "Local SEO",
    description: location.metaDescription,
    provider: { "@id": "https://ahmad-local-seo-expert.vercel.app/#organization" },
    areaServed: { "@type": "Country", name: location.country },
    url: `https://ahmad-local-seo-expert.vercel.app/locations/${location.slug}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ahmad-local-seo-expert.vercel.app/" },
      { "@type": "ListItem", position: 2, name: `Local SEO in ${location.country}`, item: `https://ahmad-local-seo-expert.vercel.app/locations/${location.slug}` },
    ],
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* ── Hero ── */}
      <section style={{ 
        background: "linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%)", 
        color: "var(--dark-navy)", 
        padding: "140px 0 80px", 
        position: "relative" 
      }}>
        <div className="container" style={{ maxWidth: "950px" }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "20px", fontSize: "0.85rem", color: "#52677D" }}>
            <Link href="/" style={{ color: "#52677D", textDecoration: "none" }}>Home</Link>
            {" / "}
            <span>Locations</span>
            {" / "}
            <span style={{ color: "var(--primary)", fontWeight: "600" }}>{location.country}</span>
          </nav>

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#FFF4E8",
            border: "1px solid rgba(254, 120, 4, 0.25)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.95rem",
            fontWeight: "600",
            marginBottom: "20px",
            color: "#EA580C"
          }}>
            <span>{location.flag}</span> {location.slug === "pakistan" ? "Based in Multan · Nationwide Delivery" : "International Remote Delivery Model"}
          </div>

          <h1 style={{ fontSize: "clamp(2.3rem, 4.5vw, 3.6rem)", color: "var(--dark-navy)", marginBottom: "20px", fontWeight: "800", lineHeight: "1.2" }}>
            {location.headline}
          </h1>

          <p style={{ fontSize: "1.2rem", lineHeight: "1.7", color: "var(--text-muted)", marginBottom: "35px" }}>
            {location.subheadline}
          </p>

          <div style={{ display: "flex", gap: "15px", flexWrap: "wrap", alignItems: "center" }}>
            <Link href="/seo-audit" className="btn btn-primary" style={{ padding: "16px 32px" }}>
              Claim Free {location.country} SEO Audit <ArrowRight size={18} />
            </Link>
            <a 
              href="tel:+923196902479" 
              className="btn btn-call-nav"
              aria-label="Call Now: +92 319 6902479"
            >
              <Phone size={18} /> +92 319 6902479
            </a>
            <a 
              href="https://wa.me/923196902479" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline" 
              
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
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>{location.timeZoneOverlap}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <CreditCard className="text-primary" size={24} />
              <div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Package Pricing:</div>
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>{location.currency}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldCheck className="text-primary" size={24} />
              <div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Delivery Model:</div>
                <div style={{ fontWeight: "700", fontSize: "0.95rem" }}>{location.deliveryModel}</div>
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
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "16px" }}>
                {location.overview}
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "25px" }}>
                {location.overview2}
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

      {/* ── Local Search Detail ── */}
      <section className="section-padding" style={{ paddingTop: "0" }}>
        <div className="container" style={{ maxWidth: "1050px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
            {location.details.map((d, idx) => (
              <div key={idx} style={{ background: "white", padding: "30px", borderRadius: "16px", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}>
                <h3 style={{ fontSize: "1.15rem", marginBottom: "12px", color: "var(--dark-navy)" }}>{d.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7" }}>{d.text}</p>
              </div>
            ))}
          </div>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.8", marginTop: "35px", textAlign: "center" }}>
            See how the work is structured: <Link href="/services/local-seo" style={{ color: "var(--primary)", fontWeight: "600" }}>Local SEO services</Link>,{" "}
            <Link href="/services/google-business-profile" style={{ color: "var(--primary)", fontWeight: "600" }}>Google Business Profile optimization</Link>,{" "}
            <Link href="/packages" style={{ color: "var(--primary)", fontWeight: "600" }}>monthly packages from $149</Link> and{" "}
            <Link href="/case-studies" style={{ color: "var(--primary)", fontWeight: "600" }}>case studies</Link>
            {location.slug === "pakistan" && (<>, or our <Link href="/services/local-seo-multan" style={{ color: "var(--primary)", fontWeight: "600" }}>Local SEO in Multan</Link> page if your business is in Multan</>)}
            {" "}— or start with a <Link href="/seo-audit" style={{ color: "var(--primary)", fontWeight: "600" }}>free SEO audit</Link>.
          </p>
        </div>
      </section>

      {/* ── Honest Transparency Notice ── */}
      <section style={{ background: "rgba(0, 48, 96, 0.02)", padding: "60px 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="container" style={{ maxWidth: "850px", textAlign: "center" }}>
          <ShieldCheck size={36} className="text-primary" style={{ margin: "0 auto 15px" }} />
          <h3 style={{ fontSize: "1.5rem", marginBottom: "12px" }}>Radical Transparency & Zero Deception</h3>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.7", fontSize: "0.98rem" }}>
            {location.transparencyNote}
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
        background: "var(--dark-navy)", 
        color: "white", 
        padding: "90px 0", 
        textAlign: "center" 
      }}>
        <div className="container" style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", color: "white", marginBottom: "15px" }}>
            Grow Your {location.country} Search Presence
          </h2>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", lineHeight: "1.7", marginBottom: "35px" }}>
            Start with a free audit of your Google Business Profile, local rankings and website — then a clear quote before anything begins. Monthly packages start at $149 with no setup fee.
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
