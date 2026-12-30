// Visible FAQ section. Questions are researched question keywords only
// (competitor FAQs, 30 Dec 2026; invented questions removed after recheck).
// No FAQPage schema: Google retired FAQ rich results (May 2026).
export default function FaqSection({ faqs, title = "Frequently Asked Questions", lead }) {
  return (
    <section className="section-padding" style={{ background: "var(--light)" }}>
      <div className="container" style={{ maxWidth: "880px" }}>
        <div className="text-center" style={{ marginBottom: "40px" }}>
          <div className="badge">FAQs</div>
          <h2 style={{ fontSize: "2.2rem", marginBottom: "14px" }}>{title}</h2>
          {lead ? (
            <p style={{ color: "var(--text-muted)", lineHeight: "1.7", maxWidth: "700px", margin: "0 auto" }}>{lead}</p>
          ) : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {faqs.map(([q, a]) => (
            <details
              key={q}
              style={{
                background: "#FFFFFF",
                border: "1px solid rgba(0, 48, 96, 0.12)",
                borderRadius: "16px",
                padding: "20px 24px",
              }}
            >
              <summary style={{ fontWeight: "700", color: "var(--dark-navy)", cursor: "pointer", lineHeight: "1.5" }}>
                {q}
              </summary>
              <p style={{ color: "var(--text-muted)", lineHeight: "1.75", marginTop: "12px" }}>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
