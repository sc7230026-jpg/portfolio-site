import Link from "next/link";
import { notFound } from "next/navigation";
import { blogCategories, blogPosts } from "@/data/blogData";
import { BookOpen, Calendar, Clock, ArrowRight, Layers, Tag } from "lucide-react";
import StructureTail, { ContactCtaSection } from "@/components/StructureSections";

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export async function generateStaticParams() {
  return blogCategories
    .filter((c) => c !== "All")
    .map((c) => ({
      category: slugify(c),
    }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const originalCat = blogCategories.find((c) => slugify(c) === category);

  if (!originalCat) {
    return { title: "Category Not Found | Ahmad Local SEO Expert" };
  }

  return {
    title: `${originalCat} Articles & Guides | Ahmad Local SEO Expert Blog`,
    description: `Read the latest expert articles, case studies, and actionable guides on ${originalCat} by Ahmad Local SEO Expert.`,
    alternates: {
      canonical: `https://ahmad-local-seo-expert.vercel.app/blog/category/${category}`,
    },
  };
}

export default async function BlogCategoryPage({ params }) {
  const { category } = await params;
  const originalCat = blogCategories.find((c) => slugify(c) === category);

  if (!originalCat) {
    notFound();
  }

  const posts = blogPosts.filter((p) => p.category === originalCat);

  return (
    <main style={{ minHeight: "100vh", background: "var(--white)" }}>
      {/* ── Hero ── */}
      <section style={{ 
        background: "linear-gradient(135deg, var(--dark-navy) 0%, #001f40 100%)", 
        color: "white", 
        padding: "140px 0 80px", 
        position: "relative" 
      }}>
        <div className="container" style={{ maxWidth: "900px", textAlign: "center" }}>
          {/* Breadcrumb */}
          <nav style={{ marginBottom: "20px", fontSize: "0.85rem", color: "rgba(255,255,255,0.7)" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>Home</Link>
            {" / "}
            <Link href="/blog" style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none" }}>Blog</Link>
            {" / "}
            <span style={{ color: "var(--primary)", fontWeight: "600" }}>{originalCat}</span>
          </nav>

          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(16, 96, 208, 0.25)",
            border: "1px solid rgba(16, 96, 208, 0.45)",
            padding: "8px 18px",
            borderRadius: "50px",
            fontSize: "0.9rem",
            fontWeight: "600",
            marginBottom: "20px",
            color: "#60a5fa"
          }}>
            <Tag size={16} /> Category Archive
          </div>

          <h1 style={{ fontSize: "clamp(2.3rem, 4.5vw, 3.4rem)", color: "white", marginBottom: "15px", fontWeight: "800" }}>
            {originalCat} <span style={{ color: "var(--primary)" }}>Articles & Guides</span>
          </h1>

          <p style={{ fontSize: "1.15rem", lineHeight: "1.7", color: "rgba(255,255,255,0.85)", maxWidth: "750px", margin: "0 auto" }}>
            In-depth guides, ranking strategies, and industry best practices focused on {originalCat}.
          </p>
        </div>
      </section>

      {/* ── Posts Grid ── */}
      <section className="section-padding">
        <div className="container" style={{ maxWidth: "1050px" }}>
          {posts.length > 0 ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "30px" }}>
              {posts.map((post) => (
                <article
                  key={post.slug}
                  style={{
                    background: "white",
                    borderRadius: "20px",
                    border: "1px solid var(--border)",
                    boxShadow: "var(--shadow)",
                    padding: "35px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "var(--transition)"
                  }}
                >
                  <div>
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      style={{ width: "100%", height: "auto", aspectRatio: "1200 / 630", objectFit: "contain", background: "white", borderRadius: "14px", display: "block", marginBottom: "20px" }}
                    />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px", fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      <span style={{ background: "var(--light-blue)", color: "var(--primary)", padding: "4px 10px", borderRadius: "50px", fontWeight: "600" }}>
                        {post.category}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Clock size={14} /> {post.readTime}
                      </span>
                    </div>

                    <h2 style={{ fontSize: "1.35rem", marginBottom: "12px", color: "var(--dark-navy)", lineHeight: "1.4" }}>
                      <Link href={`/blog/${post.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
                        {post.title}
                      </Link>
                    </h2>

                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", lineHeight: "1.7", marginBottom: "25px" }}>
                      {post.excerpt}
                    </p>
                  </div>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Calendar size={14} /> {post.date}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.9rem", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}
                    >
                      Read Guide <ArrowRight size={14} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "20px" }}>
                More articles are currently being crafted for this category. Check back soon!
              </p>
              <Link href="/blog" className="btn btn-primary">
                Return to All Articles
              </Link>
            </div>
          )}
        </div>
      </section>
      <ContactCtaSection />

    </main>
  );
}
