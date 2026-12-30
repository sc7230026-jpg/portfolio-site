"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

// Honest self-check: the visitor answers 15 yes/no questions about their own
// profile. We never fetch or simulate live Google data, so the score is
// labelled a self-check everywhere it appears.
const CHECKS = [
  { id: "verified", group: "Basics", priority: 1, label: "Your profile is claimed and verified, and you can edit it", fix: "Claim and verify the profile first — nothing else can be fixed until you control it." },
  { id: "primary-category", group: "Basics", priority: 2, label: "Primary category is the most specific category for your main service", fix: "Change the primary category to the closest match for your main service; it is one of the strongest local ranking signals." },
  { id: "name", group: "Basics", priority: 3, label: "Business name matches your real signage — no added keywords or city names", fix: "Remove keyword stuffing from the name. It breaks Google's guidelines and risks suspension." },
  { id: "address", group: "Basics", priority: 4, label: "Address or service area is correct and matches your website and citations", fix: "Make name, address and phone identical on your profile, website and directory listings." },
  { id: "phone-website", group: "Basics", priority: 5, label: "Phone number and website link are correct and working", fix: "Test both. Link the website to the most relevant page, not a broken or redirected URL." },
  { id: "hours", group: "Basics", priority: 6, label: "Opening hours are set, including special hours for holidays", fix: "Add regular hours and update special hours before holidays so customers are not turned away." },
  { id: "secondary-categories", group: "Services", priority: 7, label: "Relevant secondary categories are added (only ones you truly offer)", fix: "Add secondary categories for real services only — irrelevant categories dilute relevance." },
  { id: "services", group: "Services", priority: 8, label: "Services or products are listed with descriptions", fix: "List each service with a short description using the words customers search with." },
  { id: "description", group: "Services", priority: 9, label: "Business description is written and says what you do, where, and for whom", fix: "Write a clear description of your services and area. No links, offers or keyword lists." },
  { id: "attributes", group: "Services", priority: 10, label: "Attributes are set (payment, accessibility, amenities where offered)", fix: "Complete the attributes Google offers for your category — they answer customer questions in search." },
  { id: "photos", group: "Photos & Posts", priority: 11, label: "Logo, cover photo and recent real photos of your business are uploaded", fix: "Upload clear, recent photos: exterior, interior, team and work. Avoid stock photos." },
  { id: "posts", group: "Photos & Posts", priority: 12, label: "You have published a Google Post in the last month", fix: "Post updates, offers or news regularly so the profile looks active and current." },
  { id: "reviews-replied", group: "Reviews", priority: 13, label: "You reply to reviews — positive and negative", fix: "Reply to every review politely and specifically. Unanswered negative reviews put customers off." },
  { id: "review-system", group: "Reviews", priority: 14, label: "You have a system to ask customers for reviews (link, QR, message)", fix: "Create a direct review link and ask every customer the same way — no incentives, no filtering." },
  { id: "qa", group: "Reviews", priority: 15, label: "Common customer questions are answered on the profile (Q&A)", fix: "Seed and answer the questions customers ask most: prices, parking, booking, service area." },
];

export default function AuditChecklistTool() {
  const [checked, setChecked] = useState({});
  const done = CHECKS.filter((c) => checked[c.id]);
  const missing = CHECKS.filter((c) => !checked[c.id]).sort((a, b) => a.priority - b.priority);
  const answered = Object.keys(checked).length;
  const score = Math.round((done.length / CHECKS.length) * 100);

  const band = useMemo(() => {
    if (answered === 0) return "Tick each item your profile already has. Your self-check score and fix list update as you go.";
    if (score >= 85) return "Strong profile on paper. The remaining fixes below are polish — and a live audit can check rankings and competitors this checklist cannot see.";
    if (score >= 55) return "A working profile with real gaps. Fix the items below in order; the first few usually matter most.";
    return "Your profile needs attention. Work through the fix list in order, starting with verification, category and contact details.";
  }, [answered, score]);

  const groups = [...new Set(CHECKS.map((c) => c.group))];

  return (
    <div className="contact-card" style={{ padding: "40px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", marginBottom: "8px" }}>
        <h3 style={{ margin: 0 }}>GBP self-check — 15 questions</h3>
        <div style={{ fontWeight: "800", fontSize: "1.4rem", color: "var(--dark-navy)" }}>
          {done.length}/{CHECKS.length} · {score}%
        </div>
      </div>
      <div style={{ height: "10px", background: "rgba(0, 48, 96, 0.1)", borderRadius: "5px", overflow: "hidden", marginBottom: "16px" }}>
        <div style={{ height: "100%", width: `${score}%`, background: "var(--btn-orange)", transition: "width 0.3s ease" }} />
      </div>
      <p style={{ color: "var(--text-muted)", lineHeight: "1.65", marginBottom: "28px" }}>{band}</p>

      {groups.map((group) => (
        <fieldset key={group} style={{ border: "none", padding: 0, margin: "0 0 26px" }}>
          <legend style={{ fontWeight: "700", color: "var(--primary)", marginBottom: "12px" }}>{group}</legend>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {CHECKS.filter((c) => c.group === group).map((check) => (
              <label
                key={check.id}
                style={{
                  display: "flex", gap: "12px", alignItems: "flex-start", cursor: "pointer",
                  background: checked[check.id] ? "var(--light)" : "#FFFFFF",
                  border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "12px", padding: "14px 16px", lineHeight: "1.55",
                }}
              >
                <input
                  type="checkbox"
                  checked={Boolean(checked[check.id])}
                  onChange={(e) => setChecked((prev) => ({ ...prev, [check.id]: e.target.checked }))}
                  style={{ marginTop: "4px", width: "18px", height: "18px", flexShrink: 0 }}
                />
                <span>{check.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <button type="button" className="btn btn-outline" onClick={() => setChecked({})}>
        Reset checklist
      </button>

      {answered > 0 && missing.length > 0 && (
        <div style={{ marginTop: "32px" }}>
          <h3 style={{ marginBottom: "6px" }}>Your prioritized fix list</h3>
          <p style={{ color: "var(--text-muted)", lineHeight: "1.65", marginBottom: "16px" }}>
            Based only on your answers above — this self-check cannot see your live profile, rankings or competitors.
            For that, get the <Link href="/seo-audit">free local SEO audit</Link>.
          </p>
          <ol style={{ paddingLeft: "22px", color: "var(--text-muted)", lineHeight: "1.7", display: "flex", flexDirection: "column", gap: "10px", margin: 0 }}>
            {missing.map((check) => (
              <li key={check.id}>
                <strong style={{ color: "var(--dark)" }}>{check.label}.</strong> {check.fix}
              </li>
            ))}
          </ol>
        </div>
      )}
      {answered > 0 && missing.length === 0 && (
        <p style={{ marginTop: "32px", color: "var(--text-muted)", lineHeight: "1.7" }}>
          Every self-check item is ticked. A live audit can still check what this checklist cannot: your actual Maps
          rankings, competitor profiles and citation consistency.{" "}
          <Link href="/seo-audit">Get the free local SEO audit</Link>.
        </p>
      )}
    </div>
  );
}
