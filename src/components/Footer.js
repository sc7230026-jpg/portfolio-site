import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "@/components/Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/services/local-seo-multan", label: "Local SEO in Multan" },
  { href: "/packages", label: "Packages" },
  { href: "/tools", label: "Free SEO Tools" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog Articles" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/services/local-seo", label: "Local SEO Services" },
  { href: "/services/google-business-profile", label: "Google Business Profile" },
  { href: "/services/seo", label: "Organic SEO Services" },
  { href: "/services/technical-seo", label: "Technical SEO" },
  { href: "/services/web-design", label: "Custom Web Design" },
  { href: "/services/web-development", label: "Custom Web Development" },
  { href: "/services/google-ads", label: "Google Ads (PPC)" },
];

const marketLinks = [
  { href: "/locations/usa", label: "United States (USA)" },
  { href: "/locations/uk", label: "United Kingdom (UK)" },
  { href: "/locations/canada", label: "Canada" },
  { href: "/locations/australia", label: "Australia" },
  { href: "/locations/pakistan", label: "Pakistan" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          {/* Brand & Bio */}
          <div className="footer-brand">
            <Logo variant="footer" />
            <p className="footer-about">
              Professional Local SEO &amp; Digital Growth Agency serving clients worldwide.
              Data-driven SEO and web engineering for local businesses that want more calls,
              more customers and real growth.
            </p>
            <div className="footer-socials">
              <a
                href="tel:+923196902479"
                className="footer-social"
                title="Call +92 319 6902479"
                aria-label="Call Ahmad Local SEO Expert"
              >
                <Phone size={18} aria-hidden="true" />
              </a>
              <a
                href="mailto:musk01615@gmail.com"
                className="footer-social"
                title="Email musk01615@gmail.com"
                aria-label="Email Ahmad Local SEO Expert"
              >
                <Mail size={18} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/923196902479"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.501-5.734-1.451L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.413 9.863-9.847.001-2.63-1.019-5.101-2.873-6.958C16.608 1.982 14.135.96 11.51.959c-5.44 0-9.866 4.415-9.869 9.85-.001 1.77.476 3.498 1.38 5.04L1.97 20.54l4.677-1.386zM17.47 14.887c-.313-.156-1.854-.915-2.131-1.015-.278-.1-.481-.15-.681.15-.2.3-.775.98-.95 1.18-.175.2-.35.225-.663.069-.313-.156-1.32-.486-2.515-1.553-.93-.83-1.558-1.856-1.74-2.169-.184-.313-.02-.483.137-.638.141-.14.313-.365.47-.55.156-.185.209-.313.313-.52.104-.207.052-.39-.026-.547-.078-.156-.681-1.64-.933-2.247-.246-.593-.497-.512-.681-.52-.176-.008-.378-.01-.58-.01-.202 0-.531.076-.809.378-.278.303-1.062 1.037-1.062 2.529 0 1.491 1.087 2.932 1.238 3.131.15.2 2.138 3.264 5.18 4.58.723.312 1.288.499 1.729.639.727.23 1.39.198 1.912.12.582-.087 1.854-.759 2.115-1.456.26-.697.26-1.296.183-1.422-.078-.126-.28-.2-.594-.356z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61596952538275"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social"
                title="Facebook"
                aria-label="Ahmad Local SEO Expert on Facebook"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <nav className="footer-col" aria-label="Quick links">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className="footer-col" aria-label="Services">
            <h4 className="footer-heading">Our Services</h4>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="footer-col footer-contact">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-contact-icon"><Phone size={16} /></span>
                <a href="tel:+923196902479">+92 319 6902479</a>
              </li>
              <li>
                <span className="footer-contact-icon"><Mail size={16} /></span>
                <a href="mailto:musk01615@gmail.com">musk01615@gmail.com</a>
              </li>
              <li>
                <span className="footer-contact-icon"><MapPin size={16} /></span>
                <span>Multan, Pakistan</span>
              </li>
              <li>
                <span className="footer-contact-icon"><MapPin size={16} /></span>
                <a href="https://share.google/dky0iUJ80iS5IvN25" target="_blank" rel="noopener noreferrer">Find us on Google</a>
              </li>
            </ul>
            <Link href="/seo-audit" className="footer-cta">
              Get Your Free SEO Audit
            </Link>
          </div>
        </div>

        {/* Target markets */}
        <div className="footer-markets">
          <span className="footer-markets-label">Target Markets</span>
          {marketLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ahmad Local SEO Expert. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
