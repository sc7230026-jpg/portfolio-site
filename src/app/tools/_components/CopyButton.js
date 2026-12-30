"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

// Copy-to-clipboard button with a visible confirmation. Falls back to a
// prompt-free message if the Clipboard API is unavailable.
export default function CopyButton({ text, label = "Copy", className = "btn btn-outline" }) {
  const [state, setState] = useState("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button type="button" onClick={handleCopy} className={className} style={{ justifyContent: "center" }}>
      {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
      {state === "copied" ? "Copied" : state === "failed" ? "Copy failed — select the text manually" : label}
    </button>
  );
}
