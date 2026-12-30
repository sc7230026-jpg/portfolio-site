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
        background: "linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%)", 
        color: "var(--dark-navy)", 
        padding: "140px 0 60px" 
      }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", color: "var(--dark-navy)", marginBottom: "15px", fontWeight: "800" }}>
            Terms and Conditions
          </h1>
          <p style={{ color: "#52677D", fontSize: "1.05rem" }}>
            Last Updated: December 2026 • Ahmad Local SEO Expert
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
                While we apply industry-leading, 100% white-hat methodologies strictly compliant with Google Search Essentials, search engine ranking algorithms remain proprietary and subject to periodic core updates by third-party search providers. Consequently, no ethical agency can guarantee specific #1 organic ranking positions on Google, and we do not guarantee rankings, traffic, leads, sales or refunds. We guarantee diligent, transparent execution of all documented deliverables and data-driven optimizations, reported monthly for package clients.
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
                Service invoices are issued in USD, GBP, CAD, AUD, or PKR depending on your geographic region. Monthly SEO packages and maintenance plans are billed in advance at the start of each billing cycle, and work starts after the first payment is received. Payment is by bank transfer, with card payment coming soon; the payment options available to you are confirmed in writing before you pay. Custom web development projects typically follow milestone-based payments (e.g., 50% deposit upon kickoff and 50% upon final staging approval prior to live deployment).
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>7. Monthly Packages, Cancellation &amp; Refunds</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Our <Link href="/packages">local SEO packages</Link> (Basic $149/month, Standard $299/month, Premium $499/month) are month-to-month with no setup fee and no long-term contract. You may cancel at any time by giving us notice in writing (email or WhatsApp message) before your next billing cycle starts; cancellation then takes effect at the end of your current paid cycle and no further charges are made. Each package includes a monthly report on the work done. We do not offer a refund guarantee: fees for a billing cycle that has already started are not refunded, and the work and reporting for that paid cycle will be completed.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>8. Free Tools</h2>
              <p style={{ color: "var(--text-muted)" }}>
                The free tools on this website (including the <Link href="/tools">local SEO tools</Link>) are provided free of charge and &ldquo;as is&rdquo;, for guidance only and without warranty of any kind. Tool results — such as generated links, schema code, checklist scores and review calculations — are not guarantees of rankings or business outcomes, and the GBP audit checklist score is a self-check based on your own answers, not a scan of your live profile. You are responsible for checking any tool output before publishing or sharing it. Ahmad Local SEO Expert is not affiliated with Google.
              </p>
            </div>

            <div style={{ background: "rgba(0, 48, 96, 0.03)", padding: "30px", borderRadius: "16px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", color: "var(--dark-navy)" }}>9. Contact Information</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                For inquiries regarding our terms, please contact us below. See also our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/contact">contact page</Link>.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.95rem" }}>
                <div><strong>Business:</strong> Ahmad Local SEO Expert</div>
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
