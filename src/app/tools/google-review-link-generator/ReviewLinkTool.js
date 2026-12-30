"use client";

import { useMemo, useState } from "react";
import CopyButton from "../_components/CopyButton";

// Builds Google's direct "write a review" link from a Place ID, entirely in
// the browser. No business search (that needs Google's Places API) and no QR
// code generation yet — the link itself can be pasted into any QR maker.
export default function ReviewLinkTool() {
  const [placeIdInput, setPlaceIdInput] = useState("");
  const [businessName, setBusinessName] = useState("");

  const { placeId, error } = useMemo(() => {
    const raw = placeIdInput.trim();
    if (!raw) return { placeId: "", error: "" };
    // Accept a full writereview URL pasted by mistake and extract the ID.
    const fromUrl = raw.match(/[?&]placeid=([^&\s]+)/i);
    const candidate = fromUrl ? decodeURIComponent(fromUrl[1]) : raw;
    if (/^[A-Za-z0-9_-]{10,}$/.test(candidate)) return { placeId: candidate, error: "" };
    return {
      placeId: "",
      error: "That does not look like a Place ID. A Place ID is a long code starting with letters like “ChIJ…” — see the steps below for how to find yours.",
    };
  }, [placeIdInput]);

  const reviewLink = placeId
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`
    : "";
  const name = businessName.trim() || "our business";

  const messages = reviewLink
    ? [
        {
          label: "WhatsApp / SMS message",
          text: `Hi, thanks for choosing ${name}! If you were happy with our service, a quick Google review would mean a lot: ${reviewLink}`,
        },
        {
          label: "Email message",
          text: `Subject: Thanks for choosing ${name}\n\nHi,\n\nThank you for your business. If you have a moment, please share your experience in a Google review — it helps other customers find us:\n\n${reviewLink}\n\nThank you!`,
        },
        {
          label: "Invoice / receipt line",
          text: `Enjoyed our service? Leave us a Google review: ${reviewLink}`,
        },
      ]
    : [];

  return (
    <div className="contact-card" style={{ padding: "40px" }}>
      <div className="form-group">
        <label htmlFor="business-name" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
          Business name (optional, used in the message templates)
        </label>
        <input
          id="business-name"
          type="text"
          placeholder="e.g. Ahmad Local SEO Expert"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="place-id" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
          Your Google Place ID
        </label>
        <input
          id="place-id"
          type="text"
          placeholder="e.g. ChIJN1t_tDeuEmsRUsoyG83frY4"
          value={placeIdInput}
          onChange={(e) => setPlaceIdInput(e.target.value)}
        />
        {error && <p style={{ fontSize: "0.9rem", color: "var(--btn-orange)", marginTop: "10px" }}>{error}</p>}
      </div>

      {reviewLink && (
        <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div>
            <h3 style={{ marginBottom: "10px" }}>Your Google review link</h3>
            <p
              style={{
                background: "var(--light)", padding: "16px 20px", borderRadius: "12px", wordBreak: "break-all",
                fontFamily: "monospace", fontSize: "0.9rem", border: "1px solid rgba(0, 48, 96, 0.12)", marginBottom: "14px",
              }}
            >
              {reviewLink}
            </p>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <CopyButton text={reviewLink} label="Copy review link" className="btn btn-primary" />
              <a href={reviewLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Test the link
              </a>
            </div>
            <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "14px", lineHeight: "1.65" }}>
              Always test the link first — it should open the review form for your business. QR code generation is
              not built into this tool yet; paste the link into any QR code maker to print it on cards, receipts or
              your shop counter.
            </p>
          </div>

          {messages.map((message) => (
            <div key={message.label}>
              <h4 style={{ marginBottom: "10px" }}>{message.label}</h4>
              <pre
                style={{
                  background: "var(--light)", padding: "16px 20px", borderRadius: "12px", whiteSpace: "pre-wrap",
                  fontFamily: "inherit", fontSize: "0.95rem", border: "1px solid rgba(0, 48, 96, 0.12)",
                  marginBottom: "12px", lineHeight: "1.65",
                }}
              >
                {message.text}
              </pre>
              <CopyButton text={message.text} label={`Copy ${message.label.toLowerCase()}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
