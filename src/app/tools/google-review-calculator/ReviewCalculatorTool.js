"use client";

import { useMemo, useState } from "react";

// Pure maths, in the browser: reviews needed to reach a target average, and
// the impact of a single 1-star review. Google displays ratings rounded to
// one decimal, which the result notes explain.
export default function ReviewCalculatorTool() {
  const [rating, setRating] = useState("4.3");
  const [count, setCount] = useState("40");
  const [target, setTarget] = useState("4.8");
  const [newStars, setNewStars] = useState("5");

  const result = useMemo(() => {
    const r = parseFloat(rating);
    const c = parseInt(count, 10);
    const t = parseFloat(target);
    const s = parseInt(newStars, 10);
    if (![r, t].every(Number.isFinite) || !Number.isFinite(c)) return { error: "Enter your current rating, review count and target rating." };
    if (r < 0 || r > 5 || t < 0 || t > 5) return { error: "Ratings must be between 0 and 5." };
    if (c < 0) return { error: "Review count cannot be negative." };

    const lines = [];
    if (c === 0) {
      lines.push(`With no reviews yet, your first ${s}-star review sets your average to ${s.toFixed(1)}. Every early review moves the average a lot, so ask your first customers consistently.`);
    } else if (r >= t) {
      lines.push(`Your current average (${r.toFixed(1)} from ${c} reviews) is already at or above your ${t.toFixed(1)} target. The job now is protecting it: keep asking every customer, and reply to every review.`);
    } else if (s <= t) {
      lines.push(`New ${s}-star reviews can never lift an average to ${t.toFixed(1)} — the average only approaches ${s.toFixed(1)} as reviews are added. Choose a higher star value or a lower target.`);
    } else if (t >= 5) {
      lines.push(`A perfect 5.0 average is only possible if every review is 5 stars. With a current average of ${r.toFixed(1)}, no number of new 5-star reviews reaches exactly 5.0 — it gets closer and closer, and Google rounds the display to one decimal, so 4.95+ shows as 5.0. Try a target of 4.9 to see the numbers.`);
    } else {
      const needed = Math.ceil((c * (t - r)) / (s - t));
      const newAverage = (r * c + s * needed) / (c + needed);
      lines.push(`You need ${needed} new ${s}-star review${needed === 1 ? "" : "s"} to reach a ${t.toFixed(1)} average (that takes you to ${newAverage.toFixed(2)}, shown by Google rounded to one decimal).`);
    }

    if (c > 0) {
      const afterOneStar = (r * c + 1) / (c + 1);
      lines.push(`One new 1-star review would move you from ${r.toFixed(1)} to ${afterOneStar.toFixed(2)} (displayed as ${afterOneStar.toFixed(1)}).`);
      if (r < 5) {
        // Solve (r*c + 1 + 5n) / (c + 1 + n) >= r  =>  n >= (r - 1) / (5 - r)
        const n = Math.ceil((r - 1) / (5 - r) - 1e-9);
        if (n > 0) lines.push(`It would then take ${n} new 5-star review${n === 1 ? "" : "s"} just to get back to ${r.toFixed(1)}.`);
      }
    }
    return { lines };
  }, [rating, count, target, newStars]);

  const field = (label, id, value, setter, props = {}) => (
    <div className="form-group" style={{ marginBottom: 0 }}>
      <label htmlFor={id} style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
        {label}
      </label>
      <input id={id} type="number" value={value} onChange={(e) => setter(e.target.value)} {...props} />
    </div>
  );

  return (
    <div className="contact-card" style={{ padding: "40px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "18px" }}>
        {field("Current rating (0–5)", "calc-rating", rating, setRating, { min: 0, max: 5, step: 0.1 })}
        {field("Current review count", "calc-count", count, setCount, { min: 0, step: 1 })}
        {field("Target rating (0–5)", "calc-target", target, setTarget, { min: 0, max: 5, step: 0.1 })}
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="calc-stars" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
            New reviews will be
          </label>
          <select
            id="calc-stars"
            value={newStars}
            onChange={(e) => setNewStars(e.target.value)}
            style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid rgba(0, 48, 96, 0.2)" }}
          >
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
          </select>
        </div>
      </div>

      <div style={{ marginTop: "28px", background: "var(--light)", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "12px", padding: "22px 26px" }}>
        {result.error ? (
          <p style={{ color: "var(--btn-orange)", margin: 0 }}>{result.error}</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px", color: "var(--text-muted)", lineHeight: "1.7" }}>
            {result.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
      </div>
      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "16px", lineHeight: "1.65" }}>
        Google displays your rating rounded to one decimal place, so small movements may not change the number
        customers see until you cross a rounding boundary. The maths assumes every new review is the star value you
        selected — real reviews vary.
      </p>
    </div>
  );
}
