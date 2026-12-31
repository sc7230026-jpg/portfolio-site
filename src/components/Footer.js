import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Youtube } from "lucide-react";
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
              <a href="https://www.instagram.com/ahmadlocalseoerpert/" target="_blank" rel="noopener noreferrer" className="footer-social" title="Instagram" aria-label="Ahmad Local SEO Expert on Instagram"><Instagram size={18} aria-hidden="true" /></a>
              <a href="https://www.threads.com/@ahmadlocalseoerpert" target="_blank" rel="noopener noreferrer" className="footer-social" title="Threads" aria-label="Ahmad Local SEO Expert on Threads"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.66-3.73 1.66-1.01 0-1.862-.35-2.467-1.012-.654-.717-.93-1.74-.806-2.967.15-1.471.93-2.598 2.2-3.173 1.14-.52 2.65-.55 4.36-.09.38.09.71.19 1.01.3-.1-.49-.29-.94-.56-1.31-.49-.68-1.23-1.04-2.2-1.06-1.18-.02-2.2.56-2.86 1.64l-1.76-1.08C8.1 6.93 9.91 6.02 11.85 6.05c1.64.03 2.93.72 3.83 2.05.55.81.89 1.83 1.01 3.02.66.3 1.25.7 1.74 1.2.98 1 1.54 2.36 1.54 3.86 0 1.85-.75 3.58-2.12 4.9C16.7 23.1 14.72 24 12.186 24zm-1.09-9.28c-.63 0-1.1.27-1.32.75-.26.57-.18 1.36.19 1.94.3.46.79.72 1.39.72.79 0 1.38-.34 1.8-1.04.4-.66.61-1.58.62-2.72-.61-.29-1.18-.45-1.68-.45z"/></svg></a>
              <a href="https://uk.pinterest.com/ahmadlocalseoexpert/" target="_blank" rel="noopener noreferrer" className="footer-social" title="Pinterest" aria-label="Ahmad Local SEO Expert on Pinterest"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg></a>
              <a href="https://x.com/ahmadlocalseo" target="_blank" rel="noopener noreferrer" className="footer-social" title="X" aria-label="Ahmad Local SEO Expert on X"><svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
              <a href="https://www.youtube.com/@ahmadlocalseoexpert" target="_blank" rel="noopener noreferrer" className="footer-social" title="YouTube" aria-label="Ahmad Local SEO Expert on YouTube"><Youtube size={18} aria-hidden="true" /></a>
              <a href="https://www.quora.com/profile/Ahmad-Local-SEO-Expert" target="_blank" rel="noopener noreferrer" className="footer-social" title="Quora" aria-label="Ahmad Local SEO Expert on Quora"><svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 18.9c-.5.3-1.1.4-1.7.4-3.2 0-5.4-2.9-5.4-6.6 0-3.8 2.3-6.7 5.5-6.7 3.2 0 5.4 2.9 5.4 6.6 0 1.2-.2 2.3-.7 3.2l2 1.9-1.4 1.5-1.8-1.7c-.6.6-1.2 1.1-1.9 1.4zm-1.7-1.7c2 0 3.3-1.9 3.3-4.6S12.9 8 10.9 8 7.6 9.9 7.6 12.6s1.3 4.6 3.3 4.6z"/></svg></a>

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
