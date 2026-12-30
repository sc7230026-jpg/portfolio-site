"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Phone, ChevronDown, Search, Palette, Code, TrendingUp } from "lucide-react";
import Logo from "@/components/Logo";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => {
    setIsOpen(false);
    setServicesDropdown(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services", hasDropdown: true },
    { name: "Packages", path: "/packages" },
    { name: "Case Studies", path: "/case-studies" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceCategoriesMenu = [
    {
      title: "SEO & Local SEO",
      href: "/services",
      icon: <Search size={18} className="text-primary" />,
      items: [
        { name: "Local SEO Services", path: "/services/local-seo" },
        { name: "Google Business Profile", path: "/services/google-business-profile" },
        { name: "Organic SEO Services", path: "/services/seo" },
        { name: "Technical SEO", path: "/services/technical-seo" },
      ]
    },
    {
      title: "Web Design",
      href: "/services",
      icon: <Palette size={18} className="text-primary" />,
      items: [
        { name: "Custom Web Design", path: "/services/web-design" },
        { name: "WordPress Web Design", path: "/services/wordpress-web-design" },
        { name: "E-commerce Web Design", path: "/services/ecommerce-web-design" },
        { name: "Landing Page Design", path: "/services/landing-page-design" },
      ]
    },
    {
      title: "Web Development",
      href: "/services",
      icon: <Code size={18} className="text-primary" />,
      items: [
        { name: "Custom Web Development", path: "/services/web-development" },
        { name: "WordPress Development", path: "/services/wordpress-development" },
        { name: "E-commerce Development", path: "/services/ecommerce-development" },
        { name: "Website Maintenance", path: "/services/website-maintenance" },
      ]
    },
    {
      title: "Digital Marketing",
      href: "/services",
      icon: <TrendingUp size={18} className="text-primary" />,
      items: [
        { name: "Digital Marketing Strategy", path: "/services/digital-marketing" },
        { name: "Google Ads (PPC)", path: "/services/google-ads" },
        { name: "Meta Ads (FB/Insta)", path: "/services/meta-ads" },
        { name: "Lead Generation", path: "/services/lead-generation" },
      ]
    }
  ];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <Logo variant="header" onClick={closeMenu} />

        {/* Desktop Links */}
        <ul className="nav-links">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              return (
                <li 
                  key={link.path}
                  ref={dropdownRef}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                >
                  <Link
                    href={link.path}
                    className={pathname.startsWith("/services") ? "active" : ""}
                    style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
                  >
                    {link.name} <ChevronDown size={14} style={{ transform: servicesDropdown ? "rotate(180deg)" : "rotate(0deg)", transition: "0.2s" }} />
                  </Link>

                  {/* Mega Dropdown Menu */}
                  {servicesDropdown && (
                    <div
                      style={{
                        position: "absolute",
                        top: "100%",
                        left: "-180px",
                        width: "680px",
                        background: "rgba(255,255,255,0.98)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid var(--border)",
                        borderRadius: "16px",
                        padding: "24px",
                        boxShadow: "0 20px 50px rgba(0,48,96,0.15)",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "20px",
                        zIndex: 1000,
                      }}
                    >
                      {serviceCategoriesMenu.map((cat, cIdx) => (
                        <div key={cIdx} style={{ background: "var(--light)", padding: "14px", borderRadius: "10px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px", color: "var(--dark-navy)", fontWeight: "700", fontSize: "0.95rem" }}>
                            {cat.icon}
                            <span>{cat.title}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                            {cat.items.map((sub, sIdx) => (
                              <Link
                                key={sIdx}
                                href={sub.path}
                                onClick={closeMenu}
                                style={{
                                  color: "var(--text-muted)",
                                  textDecoration: "none",
                                  fontSize: "0.85rem",
                                  transition: "0.2s",
                                  padding: "4px 0",
                                }}
                                onMouseEnter={(e) => (e.target.style.color = "var(--primary)")}
                                onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
                              >
                                • {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                      <div style={{ gridColumn: "1 / -1", textAlign: "center", borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
                        <Link
                          href="/services"
                          onClick={closeMenu}
                          style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.9rem", textDecoration: "none" }}
                        >
                          View All 22 Services & 51 Capabilities &rarr;
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={pathname === link.path ? "active" : ""}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA buttons */}
        <div className="nav-cta">
          <a href="tel:+923196902479" className="btn btn-call-nav" style={{ padding: "12px 24px" }} aria-label="Call Now: +92 319 6902479">
            <Phone size={16} /> Call Now
          </a>
          <Link href="/seo-audit" className="btn btn-cta-orange" style={{ padding: "12px 24px" }}>
            Free SEO Audit
          </Link>
          <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="mobile-nav-menu"
          style={{
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            top: "90px",
            left: "0",
            width: "100%",
            maxHeight: "calc(100vh - 90px)",
            overflowY: "auto",
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(15px)",
            padding: "30px 20px",
            borderBottom: "1px solid var(--border)",
            textAlign: "center",
            gap: "20px",
            zIndex: "999",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={closeMenu}
              style={{
                textDecoration: "none",
                color: pathname === link.path ? "var(--primary)" : "var(--dark-navy)",
                fontSize: "1.15rem",
                fontWeight: "600",
                transition: "0.3s",
              }}
            >
              {link.name}
            </Link>
          ))}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "15px" }}>
            <a
              href="tel:+923196902479"
              className="btn btn-call-nav"
              style={{ justifyContent: "center" }}
              onClick={closeMenu}
              aria-label="Call Now: +92 319 6902479"
            >
              <Phone size={16} /> Call Now: +92 319 6902479
            </a>
            <Link
              href="/seo-audit"
              className="btn btn-primary"
              style={{ justifyContent: "center" }}
              onClick={closeMenu}
            >
              Free SEO Audit
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
