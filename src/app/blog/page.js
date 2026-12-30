"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock, Calendar, User, Search, Phone, MessageSquare } from "lucide-react";
import { blogPosts, blogCategories, getFeaturedPost } from "@/data/blogData";
import StructureTail from "@/components/StructureSections";

const blogClusters = [
  {
    title: "Start Here: Local SEO Basics",
    description: "What local SEO is, and whether it or traditional SEO should come first for your business.",
    slugs: ["what-is-local-seo", "seo-vs-local-seo"],
  },
  {
    title: "Google Business Profile & Maps",
    description: "Set up your profile properly, then work the levers that move your Maps position.",
    slugs: ["google-business-profile-optimization", "improve-google-maps-ranking"],
  },
  {
    title: "SEO Fundamentals",
    description: "Keywords, on-page structure, technical health, content, internal links and backlinks.",
    slugs: ["how-to-find-right-keywords", "on-page-seo-guide", "technical-seo-checklist", "seo-friendly-content", "internal-linking-seo", "what-are-backlinks"],
  },
  {
    title: "Tools & Growth",
    description: "Free tools worth using, and the order to run marketing channels in.",
    slugs: ["top-free-seo-tools", "digital-marketing-strategies-growth"],
  },
];

function categorySlug(cat) {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const featuredPost = getFeaturedPost();
  const postBySlug = Object.fromEntries(blogPosts.map((post) => [post.slug, post]));

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
    <main>
      {/* Hero Section */}
      <section style={{ background: "linear-gradient(180deg, var(--light) 0%, #FFFFFF 100%)", padding: "120px 0 60px" }}>
        <div className="container text-center">
          <div className="badge">
            <BookOpen size={16} /> SEO Knowledge Hub
          </div>
          <h1 style={{ fontSize: "3.2rem", marginBottom: "20px", lineHeight: "1.2" }}>
            Local SEO Blog: <span className="text-primary">Google Maps & Business Profile Guides</span>
          </h1>
          <p style={{ fontSize: "1.15rem", color: "var(--text-muted)", maxWidth: "750px", margin: "0 auto", lineHeight: "1.7" }}>
            Practical guides for small and local businesses, written by{" "}
            <Link href="/about" style={{ color: "var(--primary)", fontWeight: "600" }}>Ahmad</Link>{" "}
            and updated as Google changes. New here? Start with{" "}
            <Link href="/blog/what-is-local-seo" style={{ color: "var(--primary)", fontWeight: "600" }}>what local SEO is</Link>,
            then browse the clusters below — or skip straight to a{" "}
            <Link href="/seo-audit" style={{ color: "var(--primary)", fontWeight: "600" }}>free SEO audit</Link>{" "}
            of your own business.
          </p>
        </div>
      </section>

      {/* Blog Categories Filter Section */}
      <section style={{ padding: "20px 0 40px", borderBottom: "1px solid rgba(0, 48, 96, 0.12)", background: "white" }}>
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center" }}>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "100px",
                  border: selectedCategory === cat ? "1px solid var(--primary)" : "1px solid rgba(0, 48, 96, 0.15)",
                  background: selectedCategory === cat ? "var(--btn-orange)" : "var(--light)",
                  color: selectedCategory === cat ? "white" : "var(--dark)",
                  fontWeight: "700",
                  fontSize: "0.88rem",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Blog Section (Shown when "All" is selected) */}
      {selectedCategory === "All" && featuredPost && (
        <section className="section-padding" style={{ paddingBottom: "40px" }}>
          <div className="container">
            <div style={{ marginBottom: "20px" }}>
              <span className="badge" style={{ margin: 0 }}>Featured Article</span>
            </div>
            <div
              style={{
                background: "white",
                color: "var(--dark-navy)",
                borderRadius: "28px",
                overflow: "hidden",
                display: "grid",
                gridTemplateColumns: "1.1fr 1fr",
                gap: "40px",
                border: "1px solid rgba(0, 48, 96, 0.2)",
                boxShadow: "0 25px 50px rgba(0, 48, 96, 0.15)",
              }}
            >
              {/* Left Content */}
              <div style={{ padding: "50px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px" }}>
                  <span
                    style={{
                      background: "var(--primary-glow)",
                      color: "var(--primary)",
                      fontSize: "0.85rem",
                      fontWeight: "700",
                      padding: "6px 16px",
                      borderRadius: "100px",
                    }}
                  >
                    {featuredPost.category}
                  </span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={14} /> {featuredPost.readTime}
                  </span>
                </div>
                <h2 style={{ fontSize: "2.2rem", color: "var(--dark-navy)", marginBottom: "18px", lineHeight: "1.25" }}>
                  <Link href={`/blog/${featuredPost.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: "1.05rem", lineHeight: "1.7", marginBottom: "30px" }}>
                  {featuredPost.excerpt}
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", paddingTop: "20px", borderTop: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                    <Calendar size={14} /> {featuredPost.date}
                  </div>
                  <Link href={`/blog/${featuredPost.slug}`} className="btn btn-primary" style={{ padding: "12px 28px" }}>
                    Read Full Article <ArrowRight size={16} />
                  </Link>
                </div>
              </div>

              {/* Right Featured Image */}
              <div style={{ position: "relative", minHeight: "300px", background: "white", display: "flex", alignItems: "center", overflow: "hidden", minWidth: 0 }}>
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  style={{ width: "100%", maxWidth: "100%", height: "auto", display: "block" }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Topic Clusters (all posts linked with descriptive anchors) */}
      {selectedCategory === "All" && (
        <section className="section-padding" style={{ paddingTop: "20px", paddingBottom: "20px" }}>
          <div className="container">
            <h2 className="section-title" style={{ textAlign: "left", marginBottom: "8px" }}>Browse by Topic</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "35px" }}>
              Every guide on this blog, grouped into the order most businesses should read them.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
              {blogClusters.map((cluster) => (
                <div key={cluster.title} style={{ background: "white", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "24px", padding: "30px", boxShadow: "var(--shadow)" }}>
                  <h3 style={{ fontSize: "1.25rem", color: "var(--dark)", marginBottom: "10px", lineHeight: "1.35" }}>{cluster.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: "1.65", marginBottom: "18px" }}>{cluster.description}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {cluster.slugs.map((slug) => (
                      <li key={slug} style={{ marginBottom: "12px" }}>
                        <Link href={`/blog/${slug}`} style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.95rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                          {postBySlug[slug]?.title} <ArrowRight size={14} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: "30px" }}>
              Browse by category:{" "}
              {blogCategories.filter((cat) => cat !== "All").map((cat, i) => (
                <span key={cat}>
                  {i > 0 ? " · " : ""}
                  <Link href={`/blog/category/${categorySlug(cat)}`} style={{ color: "var(--primary)", fontWeight: "600" }}>{cat}</Link>
                </span>
              ))}
            </p>
          </div>
        </section>
      )}

      {/* Latest Articles Grid */}
      <section className="section-padding" style={{ paddingTop: selectedCategory === "All" ? "40px" : "60px" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
            <div>
              <h2 className="section-title" style={{ textAlign: "left", marginBottom: "8px" }}>
                {selectedCategory === "All" ? "Latest Articles" : `${selectedCategory} Articles`}
              </h2>
              <p style={{ color: "var(--text-muted)", margin: 0 }}>
                Showing {filteredPosts.length} practical guide{filteredPosts.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "30px" }}>
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                style={{
                  background: "white",
                  border: "1px solid rgba(0, 48, 96, 0.12)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  boxShadow: "var(--shadow)",
                }}
              >
                {/* Card Image */}
                <div style={{ aspectRatio: "1200 / 630", position: "relative", borderBottom: "1px solid rgba(0, 48, 96, 0.12)", background: "white" }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      left: "16px",
                      background: "white",
                      color: "var(--primary)",
                      fontSize: "0.78rem",
                      fontWeight: "700",
                      padding: "4px 12px",
                      borderRadius: "100px",
                      boxShadow: "0 2px 8px rgba(0, 48, 96, 0.08)",
                    }}
                  >
                    {post.category}
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      bottom: "16px",
                      right: "16px",
                      background: "rgba(0, 48, 96, 0.85)",
                      color: "white",
                      fontSize: "0.75rem",
                      padding: "3px 10px",
                      borderRadius: "6px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>

                {/* Card Content */}
                <div style={{ padding: "30px", flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "12px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Calendar size={13} /> {post.date}
                    </span>
                    <span>•</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <User size={13} /> {post.author}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.3rem", color: "var(--dark)", marginBottom: "12px", lineHeight: "1.35" }}>
                    <Link href={`/blog/${post.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                      {post.title}
                    </Link>
                  </h3>

                  <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", lineHeight: "1.65", flexGrow: 1, marginBottom: "25px" }}>
                    {post.excerpt}
                  </p>

                  <div style={{ paddingTop: "18px", borderTop: "1px solid rgba(0, 48, 96, 0.12)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontWeight: "700",
                        color: "var(--primary)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                      }}
                    >
                      Read More <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <StructureTail skip={["contact"]} />

      {/* High-Converting CTA Banner */}
      <section style={{ background: "var(--dark-navy)", padding: "80px 0", color: "white", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ fontSize: "2.6rem", fontWeight: "800", marginBottom: "20px", color: "white" }}>
            Ready to Improve Your Local Search Visibility?
          </h2>
          <p style={{ fontSize: "1.15rem", maxWidth: "650px", margin: "0 auto 40px", color: "rgba(255,255,255,0.9)", lineHeight: "1.7" }}>
            Don&apos;t just read about SEO — let Ahmad Local SEO Expert implement a custom, data-driven local SEO roadmap for your business.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
            <Link href="/seo-audit" className="btn btn-call-white" style={{ padding: "16px 36px" }}>
              Book Free Consultation <ArrowRight size={18} />
            </Link>
            <Link href="/packages" className="btn btn-call-white" style={{ padding: "16px 36px" }}>
              View Packages <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+923196902479"
              className="btn btn-whatsapp"
              style={{
                padding: "16px 36px",
              }}
              aria-label="Call Now: +92 319 6902479"
            >
              <Phone size={18} /> Call Now: +92 319 6902479
            </a>
            <a
              href="https://wa.me/923196902479"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{
                padding: "16px 36px",
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}
            >
              <MessageSquare size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
