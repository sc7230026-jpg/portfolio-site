import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import StructureTail, { ContactCtaSection } from "@/components/StructureSections";

export const metadata = {
  title: "Privacy Policy | Ahmad Local SEO Expert",
  description: "Read the Privacy Policy for Ahmad Local SEO Expert. Understand how we collect, use, and protect your personal data in accordance with international standards.",
  alternates: {
    canonical: "https://ahmad-local-seo-expert.vercel.app/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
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
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>1. Introduction</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Ahmad Local SEO Expert (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting the privacy and personal data of our website visitors, clients, and prospective partners. This Privacy Policy details the types of information we collect, how it is used, and the steps we take to protect it in compliance with applicable global privacy standards including the EU/UK General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>2. Information We Collect</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                We collect personal information that you voluntarily provide to us when you:
              </p>
              <ul style={{ paddingLeft: "25px", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>Submit an inquiry via our contact form or free SEO audit request form (name, email address, website URL, phone number, and project notes).</li>
                <li>Communicate with us directly through email, phone, or WhatsApp (+92 319 6902479).</li>
                <li>Interact with our automated AI chatbot on the website.</li>
                <li>Engage our professional SEO, web design, web development, or advertising services.</li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>3. How We Use Your Information</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                The information we collect is strictly utilized to:
              </p>
              <ul style={{ paddingLeft: "25px", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>Generate and deliver your requested website SEO audit and competitive analysis.</li>
                <li>Communicate regarding ongoing client campaigns, project deliverables, and milestone updates.</li>
                <li>Process invoices and contractual agreements.</li>
                <li>Maintain the security, performance, and integrity of our website platform.</li>
                <li>We do NOT sell, rent, or trade your personal information to third parties.</li>
              </ul>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>4. Analytics, Cookies & Tracking</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Our website may utilize standard, privacy-focused analytics tools to monitor aggregated web traffic metrics (such as page views, bounce rate, and browser types). These cookies help us optimize site navigation and content structure. You can disable cookies at any time through your browser settings without affecting the core usability of our website.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>5. Data Security & Storage</h2>
              <p style={{ color: "var(--text-muted)" }}>
                We apply industry-standard technical measures, including SSL 256-bit encryption, strict access controls, and secure database protocols to prevent unauthorized access, loss, or alteration of your personal data.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>6. Your Rights</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Depending on your geographic location, you have the right to request access to the personal data we hold about you, request corrections, or request deletion of your information. To exercise any of these rights, contact us directly at musk01615@gmail.com.
              </p>
            </div>

            <div style={{ background: "rgba(0, 48, 96, 0.03)", padding: "30px", borderRadius: "16px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", color: "var(--dark-navy)" }}>7. Contact Information</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                For any questions or privacy concerns regarding this policy, please reach out to:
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
