"use client";

import { useState } from "react";
import {
  Type,
  FileText,
  Search as SearchIcon,
  Cpu,
  Map,
  Code,
  ShieldCheck,
  Sparkles,
  MessageSquare,
  Lightbulb,
  Key,
  Gauge,
  Smartphone,
  Link2Off,
  Zap,
  Unlock,
  Brain,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import StructureTail from "@/components/StructureSections";

export default function Tools() {
  const [activeTool, setActiveTool] = useState(null);
  const [inputVal, setInputVal] = useState("");
  const [result, setResult] = useState("");
  const [extraInput, setExtraInput] = useState("");
  const [speedError, setSpeedError] = useState("");

  const seoTools = [
    {
      id: "meta-title",
      name: "Meta Title Generator",
      desc: "Create meta title ideas for your pages, with a character count for each option.",
      icon: <Type />,
    },
    {
      id: "meta-desc",
      name: "Meta Description Generator",
      desc: "Draft a meta description for your page, with a character count to check its length.",
      icon: <FileText />,
    },
    {
      id: "robots-txt",
      name: "Robots.txt Generator",
      desc: "Easily create a robots.txt file to guide search engine crawlers on your website.",
      icon: <Cpu />,
    },
  ];

  const contentTools = [
    {
      id: "blog-title",
      name: "Blog Title Generator",
      desc: "Get blog title ideas from ready-made templates you can edit to fit your topic.",
      icon: <Sparkles />,
    },
    {
      id: "faq-gen",
      name: "FAQ Generator",
      desc: "Get starter FAQ questions for your service or product pages, with placeholders for your own answers.",
      icon: <MessageSquare />,
    },
  ];

  const webTools = [
    {
      id: "speed-check",
      name: "Website Speed Checker",
      desc: "Open your website in Google PageSpeed Insights for a real speed report from Google.",
      icon: <Gauge />,
    },
  ];

  const handleRunTool = (e) => {
    e.preventDefault();
    if (!inputVal) return;

    if (activeTool === "meta-title") {
      const kw = inputVal.trim();
      const titles = [
        `${kw}: A Practical Guide`,
        `How to Choose ${kw}: What to Look For`,
        `${kw} Services | Key Points to Compare`,
        `${kw} Explained: Tips and Common Questions`,
      ];
      setResult(
        titles
          .map((t) => `${t}\n(${t.length} characters — aim for roughly 50–60)`)
          .join("\n\n")
      );
    } else if (activeTool === "meta-desc") {
      const summary = inputVal.trim();
      const desc = `Learn about ${summary}: what it covers, who it helps, and the key points to check before you get started.`;
      setResult(
        `${desc}\n\n(${desc.length} characters — aim for roughly 140–160)`
      );
    } else if (activeTool === "robots-txt") {
      const sitemapUrl = extraInput.trim() || "https://example.com/sitemap.xml";
      setResult(
        [
          "User-agent: *",
          "Disallow: /wp-admin/",
          "Disallow: /tmp/",
          "Disallow: /private/",
          "",
          `Sitemap: ${sitemapUrl}`,
        ].join("\n")
      );
    } else if (activeTool === "blog-title") {
      const topic = inputVal.trim();
      setResult(
        [
          `10 Practical Tips About ${topic}`,
          `A Beginner's Guide to ${topic}`,
          `Why ${topic} Matters for Your Business`,
          `Common Questions About ${topic}, Answered`,
        ].join("\n\n")
      );
    } else if (activeTool === "faq-gen") {
      const service = inputVal.trim();
      setResult(
        [
          `Q: What is ${service}?`,
          `A: [Describe ${service} in 1–2 sentences: what it includes and who it is for.]`,
          "",
          `Q: How long does ${service} usually take?`,
          `A: [Add your own typical timeline here, based on how you actually deliver this service.]`,
          "",
          `Q: How much does ${service} cost?`,
          `A: [Add your pricing or what affects the price, so visitors know what to expect.]`,
          "",
          `Q: How do I get started with ${service}?`,
          `A: [Add your next step here, for example a contact form, phone number, or booking link.]`,
        ].join("\n")
      );
    } else if (activeTool === "speed-check") {
      const raw = inputVal.trim();
      const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
      let parsed;
      try {
        parsed = new URL(withProtocol);
      } catch {
        setSpeedError("Please enter a valid website URL, for example https://example.com");
        setResult("");
        return;
      }
      if (!parsed.hostname.includes(".")) {
        setSpeedError("Please enter a valid website URL, for example https://example.com");
        setResult("");
        return;
      }
      setSpeedError("");
      const psiUrl = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(parsed.href)}`;
      window.open(psiUrl, "_blank", "noopener,noreferrer");
      setResult(
        [
          `Opened Google PageSpeed Insights for: ${parsed.href}`,
          "",
          `Google runs the speed test and shows the real result on its own page — this tool does not calculate a score.`,
          "",
          `If a new tab did not open, copy this link into your browser:`,
          psiUrl,
        ].join("\n")
      );
    }
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="tools-hero">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "60px", alignItems: "center" }}>
            <div>
              <div className="badge">Free Local SEO Tools · No Sign-Up</div>
              <h1 style={{ fontSize: "3.5rem", marginBottom: "25px", lineHeight: "1.2" }}>
                Free <span className="text-primary">Local SEO Tools</span>
              </h1>
              <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", marginBottom: "40px", maxWidth: "600px" }}>
                Ten free tools for local businesses: a Google review link generator, LocalBusiness schema generator, GBP audit self-check and review calculator — plus instant generators that run in your browser and a speed check that opens Google PageSpeed Insights for a real report from Google. No sign-up, no email gate.
              </p>
              <div style={{ display: "flex", gap: "20px" }}>
                <a href="#local-tools" className="btn btn-primary">
                  Local SEO Tools
                </a>
                <a href="#playground" className="btn btn-outline">
                  Website &amp; Content Tools
                </a>
              </div>
            </div>
            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "25px",
                  boxShadow: "0 30px 60px rgba(0, 48, 96, 0.1)",
                  width: "100%",
                  maxWidth: "400px",
                  position: "relative",
                  zIndex: 2,
                }}
              >
                <div style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgba(0, 48, 96, 0.25)" }}></div>
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "rgba(0, 48, 96, 0.45)" }}></div>
                  <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "var(--btn-orange)" }}></div>
                </div>
                <div style={{ height: "10px", background: "rgba(0, 48, 96, 0.08)", borderRadius: "5px", width: "80%", marginBottom: "15px" }}></div>
                <div style={{ height: "10px", background: "rgba(0, 48, 96, 0.08)", borderRadius: "5px", width: "60%", marginBottom: "15px" }}></div>
                <div
                  style={{
                    height: "100px",
                    background: "var(--primary-glow)",
                    borderRadius: "15px",
                    marginSide: "15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "15px",
                  }}
                >
                  <Gauge style={{ width: "40px", height: "40px", color: "var(--primary)" }} />
                </div>
                <div style={{ height: "10px", background: "rgba(0, 48, 96, 0.08)", borderRadius: "5px", width: "90%" }}></div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: "-20px",
                  left: "-20px",
                  background: "var(--btn-orange)",
                  color: "white",
                  padding: "15px 25px",
                  borderRadius: "15px",
                  boxShadow: "0 10px 20px rgba(254, 120, 4, 0.2)",
                  zIndex: 3,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: "1.2rem" }}>10 Free Tools</div>
                <div style={{ fontSize: "0.8rem" }}>No sign-up needed</div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Local SEO tool pages */}
      <section id="local-tools" className="section-padding" style={{ background: "white", scrollMarginTop: "90px" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Google Business Profile &amp; Review Tools</h2>
            <p className="section-subtitle">Free local SEO tools for your Google Business Profile, reviews and website schema. Each tool has its own page, runs in your browser, and needs no sign-up.</p>
          </div>
          <div className="services-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
            {[
              { href: "/tools/google-review-link-generator", name: "Google Review Link Generator", desc: "Paste your Place ID and get a direct link customers use to leave a Google review, plus ready-made request messages." },
              { href: "/tools/google-business-profile-audit", name: "GBP Audit Self-Check", desc: "Answer 15 quick questions about your Google Business Profile and get a self-check score with a prioritized fix list." },
              { href: "/tools/local-business-schema-generator", name: "Local Business Schema Generator", desc: "Fill in your business details and copy ready-to-paste LocalBusiness JSON-LD schema for your website." },
              { href: "/tools/google-review-calculator", name: "Google Review Calculator", desc: "Work out how many 5-star reviews you need to reach your target rating — and what one 1-star review costs." },
            ].map((tool) => (
              <div key={tool.href} className="service-card">
                <h3><Link href={tool.href}>{tool.name}</Link></h3>
                <p>{tool.desc}</p>
                <Link href={tool.href} className="btn btn-outline" style={{ marginTop: "18px" }}>Use this free tool</Link>
              </div>
            ))}
          </div>
          <p style={{ textAlign: "center", color: "var(--text-muted)", marginTop: "36px", lineHeight: "1.7" }}>
            Want these done for you? See our <Link href="/services/google-business-profile">Google Business Profile optimization</Link>,{" "}
            <Link href="/packages">local SEO packages from $149/month</Link>, or start with a{" "}
            <Link href="/seo-audit">free local SEO audit</Link>. For third-party tools we recommend, read{" "}
            <Link href="/blog/top-free-seo-tools">our guide to the top free SEO tools</Link>.
          </p>
        </div>
      </section>

      {/* Interactive Tool Playground */}
      <section id="playground" className="section-padding" style={{ background: "var(--light)", scrollMarginTop: "90px" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Website &amp; Content Tools</h2>
            <p className="section-subtitle">Select any tool below to run it instantly in your browser.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "40px", marginTop: "40px" }}>
            {/* Tool Selection sidebar */}
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <h4 style={{ color: "var(--primary)", fontSize: "1.2rem", fontWeight: "700" }}>Select a Tool</h4>
              {[...seoTools, ...contentTools, ...webTools].map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setActiveTool(t.id);
                    setInputVal("");
                    setResult("");
                    setExtraInput("");
                    setSpeedError("");
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                    padding: "20px",
                    background: activeTool === t.id ? "var(--btn-orange)" : "white",
                    color: activeTool === t.id ? "white" : "var(--dark)",
                    border: "1px solid rgba(0, 48, 96, 0.12)",
                    borderRadius: "15px",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "var(--transition)",
                  }}
                >
                  <div
                    style={{
                      background: activeTool === t.id ? "rgba(255,255,255,0.2)" : "var(--primary-glow)",
                      color: activeTool === t.id ? "white" : "var(--primary)",
                      padding: "10px",
                      borderRadius: "10px",
                      display: "flex",
                    }}
                  >
                    {t.icon}
                  </div>
                  <div>
                    <strong style={{ display: "block" }}>{t.name}</strong>
                    <span style={{ fontSize: "0.75rem", opacity: 0.8 }}>{t.desc.slice(0, 50)}...</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Tool Execution Form */}
            <div className="contact-card" style={{ padding: "40px", display: "flex", flexDirection: "column", gap: "20px" }}>
              {activeTool ? (
                <>
                  <h3 style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--primary)" }}>
                    <Sparkles /> {activeTool === "meta-title" && "Meta Title Generator"}
                    {activeTool === "meta-desc" && "Meta Description Generator"}
                    {activeTool === "robots-txt" && "Robots.txt Generator"}
                    {activeTool === "blog-title" && "Blog Title Generator"}
                    {activeTool === "faq-gen" && "FAQ Generator"}
                    {activeTool === "speed-check" && "Website Speed Checker"}
                  </h3>
                  <form onSubmit={handleRunTool} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <div className="form-group">
                      <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
                        {activeTool === "meta-title" && "Enter Target Keywords"}
                        {activeTool === "meta-desc" && "Enter Page Content Summary"}
                        {activeTool === "robots-txt" && "Target User Agent"}
                        {activeTool === "blog-title" && "Enter Blog Topic"}
                        {activeTool === "faq-gen" && "Enter Service / Product Name"}
                        {activeTool === "speed-check" && "Enter Website URL"}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={
                          activeTool === "speed-check"
                            ? "e.g. https://example.com"
                            : activeTool === "robots-txt"
                            ? "e.g. *"
                            : "Type something here..."
                        }
                        value={inputVal}
                        onChange={(e) => setInputVal(e.target.value)}
                      />
                    </div>

                    {activeTool === "robots-txt" && (
                      <div className="form-group">
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
                          Sitemap URL (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. https://example.com/sitemap.xml"
                          value={extraInput}
                          onChange={(e) => setExtraInput(e.target.value)}
                        />
                      </div>
                    )}

                    {activeTool === "speed-check" && (
                      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", margin: 0 }}>
                        This opens Google PageSpeed Insights in a new tab. Google runs the test and shows the real
                        result there — we don&apos;t calculate or store a score on this page.
                      </p>
                    )}
                    {speedError && (
                      <p style={{ fontSize: "0.9rem", color: "var(--btn-orange)", margin: 0 }}>{speedError}</p>
                    )}
                    <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                      {activeTool === "speed-check" ? "Check on Google PageSpeed Insights" : "Run Tool"}
                    </button>
                  </form>

                  {result && (
                    <div style={{ marginTop: "20px" }}>
                      <h4 style={{ marginBottom: "10px" }}>Generated Output:</h4>
                      <pre
                        style={{
                          background: "var(--light)",
                          padding: "20px",
                          borderRadius: "12px",
                          fontFamily: "monospace",
                          whiteSpace: "pre-wrap",
                          fontSize: "0.9rem",
                          border: "1px solid rgba(0, 48, 96, 0.12)",
                        }}
                      >
                        {result}
                      </pre>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-muted)" }}>
                  <Brain size={48} style={{ color: "var(--primary)", marginBottom: "20px" }} />
                  <h3>No Tool Selected</h3>
                  <p>Choose any tool from the sidebar to start optimizing your content.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Use Our Tools */}
      <section className="section-padding" style={{ background: "white" }}>
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Why Use Our Tools?</h2>
            <p className="section-subtitle">
              We build tools that simplify complex SEO tasks, helping you achieve better results in less time.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "40px", marginTop: "60px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "20px", display: "flex", justifyContent: "center" }}>
                <Zap />
              </div>
              <h4 style={{ fontSize: "1.3rem", marginBottom: "15px" }}>Lightning Fast</h4>
              <p style={{ color: "var(--text-muted)" }}>The generators run instantly in your browser — no waiting for a server.</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "20px", display: "flex", justifyContent: "center" }}>
                <Unlock />
              </div>
              <h4 style={{ fontSize: "1.3rem", marginBottom: "15px" }}>100% Free</h4>
              <p style={{ color: "var(--text-muted)" }}>Use all 10 tools without sign-up, subscription, or hidden fees.</p>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "2.5rem", color: "var(--primary)", marginBottom: "20px", display: "flex", justifyContent: "center" }}>
                <Brain />
              </div>
              <h4 style={{ fontSize: "1.3rem", marginBottom: "15px" }}>Instant Generators</h4>
              <p style={{ color: "var(--text-muted)" }}>Simple templates that run in your browser and give you a starting draft to edit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Got questions about our SEO tools? Find the answers here.</p>
          </div>
          <div style={{ maxWidth: "800px", margin: "60px auto 0" }}>
            <div className="faq-item">
              <div className="faq-question">Are these tools really free to use?</div>
              <div className="faq-answer">
                Yes, all 10 tools on Ahmad Local SEO Expert are completely free to use. We don&apos;t require any registration, email address or payment to access them.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">How do the generators work?</div>
              <div className="faq-answer">
                The generators use ready-made templates that run in your browser — no AI model is involved. Treat the output as a starting draft and edit it to match your brand&apos;s voice and your actual services.
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">Do you save the data I input into the tools?</div>
              <div className="faq-answer">
                We value your privacy. The generators and local SEO tools process what you type locally in your browser and do not store it. The speed checker is different: when you click it, the URL you entered is sent to Google PageSpeed Insights so Google can run the test. We do not sell or share the data you input into our tools.
              </div>
            </div>
          </div>
        </div>
      </section>
      <StructureTail />

    </main>
  );
}
