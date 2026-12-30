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
        background: "linear-gradient(180deg, #FFFBF5 0%, #FFFFFF 100%)", 
        color: "var(--dark-navy)", 
        padding: "140px 0 60px" 
      }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", color: "var(--dark-navy)", marginBottom: "15px", fontWeight: "800" }}>
            Privacy Policy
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
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>1. Introduction</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Ahmad Local SEO Expert (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting the privacy and personal data of our website visitors, clients, and prospective partners. This Privacy Policy details the types of information we collect, how it is used, and the steps we take to protect it in line with applicable global privacy standards, including the EU/UK General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA), where they apply to you.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>2. Information We Collect</h2>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                We collect personal information that you voluntarily provide to us when you:
              </p>
              <ul style={{ paddingLeft: "25px", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>Send us an enquiry through the contact form, the free audit form or the homepage form on this website, or communicate with us directly through email, phone, or WhatsApp (+92 319 6902479) — for example your name, email address, website URL, business category, phone number and project notes. When you submit one of these forms, the details you enter are transmitted over an encrypted (HTTPS) connection to FormSubmit, a third-party form-to-email provider, which processes them only to deliver your enquiry by email to our inbox at musk01615@gmail.com. FormSubmit states that it retains form submissions for 30 days; after delivery, your enquiry is stored in our email inbox. We use the details only to reply to you and, for audit requests, to prepare and send your free audit report. Please do not enter passwords or payment card details in any form.</li>
                <li>Interact with our automated AI chatbot on the website. Chat messages are sent to our website server to generate a reply and may be processed by a third-party AI service provider for that purpose. Chat history is kept in your browser&apos;s session storage so the conversation survives page navigation, and is cleared when you close the tab or clear the chat. Please do not share passwords or sensitive personal information in the chat.</li>
                <li>Use our free tools. The generators, calculators and checklists run in your browser and do not upload or store what you type. The one exception is the website speed checker, which opens Google PageSpeed Insights with the URL you enter so Google can run the test.</li>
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
                We do not currently use analytics or advertising cookies on this website, and no third-party analytics or tracking scripts (such as Google Analytics) are loaded. The chatbot uses your browser&apos;s session storage, as described above, which is not a cookie and is cleared when the tab closes. Our hosting provider may process standard server logs (such as IP address and browser type) for security and reliability. If we add analytics in the future, we will update this policy before doing so. You can block or delete cookies and site data at any time through your browser settings without affecting the core usability of our website.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>5. Data Security & Storage</h2>
              <p style={{ color: "var(--text-muted)" }}>
                We apply reasonable technical measures, including an encrypted (HTTPS) connection and restricted access to business email and accounts, to protect personal data you send us against unauthorized access, loss, or alteration. Form submissions pass through FormSubmit, our form-to-email provider, on their way to our inbox, as described in section 2 above; we do not sell, rent or trade the details you submit. No method of transmission over the internet is completely secure, so please do not send passwords or payment card details through a form, by email, WhatsApp or chat.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: "1.6rem", marginBottom: "15px", color: "var(--dark-navy)" }}>6. Your Rights</h2>
              <p style={{ color: "var(--text-muted)" }}>
                Depending on your geographic location, you have the right to request access to the personal data we hold about you, request corrections, or request deletion of your information. To exercise any of these rights, email us at musk01615@gmail.com with the subject line &ldquo;Privacy request&rdquo; and tell us what you would like us to do. We will respond as soon as reasonably possible, and we may need to verify your identity before acting on a request.
              </p>
            </div>

            <div style={{ background: "rgba(0, 48, 96, 0.03)", padding: "30px", borderRadius: "16px", border: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: "1.2rem", marginBottom: "12px", color: "var(--dark-navy)" }}>7. Contact Information</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "10px" }}>
                For any questions or privacy concerns regarding this policy, please reach out below. See also our <Link href="/terms-and-conditions">Terms and Conditions</Link> and <Link href="/contact">contact page</Link>.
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
