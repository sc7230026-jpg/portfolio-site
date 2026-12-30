import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import StructureTail, { ContactCtaSection } from "@/components/StructureSections";

export const metadata = {
  title: "Terms and Conditions | Ahmad Local SEO Expert",
  description: "Read the Terms and Conditions for Ahmad Local SEO Expert. Professional service agreements for SEO, web design, web development, and digital marketing.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "140px 0 60px" 
      }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", color: "white", marginBottom: "15px", fontWeight: "800" }}>
            Terms and Conditions
          </h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.05rem" }}>
            Last Updated: November 2026 • Ahmad Local SEO Expert
          </p>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "900px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "30px", lineHeight: "1.8", color: "var(--text-main)" }}>
            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>1. Agreement to Terms</h2>
              <p style={{ color: "var(--text-muted)" }}>
                By accessing or using the website of Ahmad Local SEO Expert (https://ahmad-local-seo-expert.vercel.app/) or engaging our services, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you should discontinue use of our site and services.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>2. Scope of Services</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Ahmad Local SEO Expert provides remote digital marketing services, including Search Engine Optimization (SEO), Local SEO, Google Business Profile optimization, Web Design, Custom Web Development, Website Maintenance, and Paid Advertising Management. Specific project deliverables, milestone timelines, and fee schedules are outlined in individual project proposals and service agreements.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>3. SEO Disclaimer & Performance Standards</h2>
              <p style={{ color: "var(--text-muted)" }}>
                While we apply industry-leading, 100% white-hat methodologies strictly compliant with Google Search Essentials, search engine ranking algorithms remain proprietary and subject to periodic core updates by third-party search providers. Consequently, no ethical agency can guarantee specific #1 organic ranking positions on Google. We guarantee diligent, transparent execution of all documented deliverables and data-driven optimizations.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>4. Client Obligations</h2>
              <p style={{ color: "var(--text-muted)" }}>
                To enable successful campaign execution, clients agree to provide necessary website access credentials (e.g., CMS, hosting, Google Search Console, Google Analytics, Google Business Profile), timely feedback on creative assets, and prompt verification of business details. Delays in client feedback may adjust project milestone completion dates.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>5. Intellectual Property Rights</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Upon receipt of full payment for completed projects, the client retains full intellectual property ownership of the custom website design, code, and content generated specifically for their project. Ahmad Local SEO Expert reserves the right to showcase non-confidential project results, ranking screenshots, and summaries in our public case studies and portfolio.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>6. Invoicing and Payments</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Service invoices are issued in USD, GBP, CAD, AUD, or PKR depending on your geographic region. Monthly SEO retainers and maintenance plans are billed in advance at the start of each billing cycle. Custom web development projects typically follow milestone-based payments (e.g., 50% deposit upon kickoff and 50% upon final staging approval prior to live deployment).
              </p>
            </div>

            <div style={{ background: "rgba(0, 48, 96, 0.03)", padding: "30px", borderRadius: "16px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", color: "var(--dark-navy)" }}>7. Contact Information</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                For inquiries regarding our terms, please contact:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.95rem" }}>
                <div><strong>Business:</strong> Ahmad Local SEO Expert</div>
                <div><strong>Address:</strong> Shop #8, Pracha Street, Chowk B.C.G., Gulzaib Colony, Multan, 60000, Pakistan</div>
                <div><strong>Phone / WhatsApp:</strong> +92 319 6902479</div>
                <div><strong>Email:</strong> musk01615@gmail.com</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactCtaSection />

    </main>
  );
}
