import Link from "next/link";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "50px", paddingBottom: "60px" }}>
          {/* Brand & Bio */}
          <div style={{ maxWidth: "320px" }}>
            <div style={{ marginBottom: "25px" }}>
              <Logo variant="footer" />
            </div>
            <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: "1.8", marginBottom: "25px", fontSize: "0.92rem" }}>
              Professional Local SEO & Digital Growth Agency headquartered in Multan, Pakistan. Delivering data-driven SEO, custom web engineering, and international search domination for clients worldwide.
            </p>
            <div style={{ display: "flex", gap: "15px" }}>
              <a
                href="https://www.facebook.com/people/Ahmad-Local-SEO-Expert/61583047634466/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "white", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}
                title="Facebook"
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h3V1H13c-3.3 0-5 1.7-5 5v2z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/rana-ahmad-17b8253b4/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "white", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}
                title="LinkedIn"
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://wa.me/923196902479"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-footer"
                title="WhatsApp"
              >
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.501-5.734-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.873-6.958C16.608 1.982 14.135.96 11.51.959c-5.44 0-9.866 4.415-9.869 9.85-.001 1.77.476 3.498 1.38 5.04L1.97 20.54l4.677-1.386zM17.47 14.887c-.313-.156-1.854-.915-2.131-1.015-.278-.1-.481-.15-.681.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.663.069-.313-.156-1.32-.486-2.515-1.553-.93-.83-1.558-1.856-1.74-2.169-.184-.313-.02-.483.137-.638.141-.14.313-.365.47-.55.156-.185.209-.313.313-.52.104-.207.052-.39-.026-.547-.078-.156-.681-1.64-.933-2.247-.246-.593-.497-.512-.681-.52-.176-.008-.378-.01-.58-.01-.202 0-.531.076-.809.378-.278.303-1.062 1.037-1.062 2.529 0 1.491 1.087 2.932 1.238 3.131.15.2 2.138 3.264 5.18 4.58.723.312 1.288.499 1.729.639.727.23 1.39.198 1.912.12.582-.087 1.854-.759 2.115-1.456.26-.697.26-1.296.183-1.422-.078-.126-.28-.2-.594-.356z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: "white", marginBottom: "20px", fontSize: "1.1rem" }}>Navigation</h4>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Home</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/about" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>About Us</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>All Services</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/case-studies" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Case Studies</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/portfolio" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Portfolio</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/blog" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Blog Articles</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/contact" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Contact</Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 style={{ color: "white", marginBottom: "20px", fontSize: "1.1rem" }}>Core Services</h4>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/local-seo" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Local SEO Services</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/google-business-profile" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Google Business Profile</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/seo" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Organic SEO Services</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/technical-seo" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Technical SEO</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/web-design" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Custom Web Design</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/web-development" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Custom Web Development</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/services/google-ads" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Google Ads (PPC)</Link>
              </li>
            </ul>
          </div>

          {/* Regional Portals */}
          <div>
            <h4 style={{ color: "white", marginBottom: "20px", fontSize: "1.1rem" }}>Target Markets</h4>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/locations/usa" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>United States (USA)</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/locations/uk" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>United Kingdom (UK)</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/locations/canada" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Canada</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/locations/australia" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Australia</Link>
              </li>
              <li style={{ marginBottom: "10px" }}>
                <Link href="/locations/pakistan" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>Pakistan (Headquarters)</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ color: "white", marginBottom: "20px", fontSize: "1.1rem" }}>Contact Us</h4>
            <ul style={{ listStyle: "none", padding: "0" }}>
              <li style={{ marginBottom: "12px", color: "rgba(255,255,255,0.7)", display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.9rem" }}>
                <Phone size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <a href="tel:+923196902479" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>+92 319 6902479</a>
              </li>
              <li style={{ marginBottom: "12px", color: "rgba(255,255,255,0.7)", display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.9rem" }}>
                <Mail size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span>musk01615@gmail.com</span>
              </li>
              <li style={{ marginBottom: "12px", color: "rgba(255,255,255,0.7)", display: "flex", gap: "10px", alignItems: "flex-start", lineHeight: "1.5", fontSize: "0.88rem" }}>
                <MapPin size={16} style={{ color: "var(--primary)", flexShrink: 0, marginTop: "4px" }} />
                <span>Shop #8, Pracha Street, Chowk B.C.G., Gulzaib Colony, Multan, 60000, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom" style={{ marginTop: "0", paddingTop: "25px", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.88rem" }}>
            &copy; 2026 Ahmad Local SEO Expert. All rights reserved. Professional SEO & Web Engineering.
          </p>
          <div style={{ display: "flex", gap: "20px", fontSize: "0.85rem" }}>
            <Link href="/privacy-policy" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
              Terms & Conditions
            </Link>
            <Link href="/sitemap.xml" style={{ color: "rgba(255,255,255,0.6)", textDecoration: "none" }}>
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
