"use client";

import { useMemo, useState } from "react";
import CopyButton from "../_components/CopyButton";

const BUSINESS_TYPES = [
  "LocalBusiness", "ProfessionalService", "Store", "Restaurant", "CafeOrCoffeeShop",
  "Dentist", "MedicalClinic", "Plumber", "Electrician", "HVACBusiness", "HairSalon",
  "BeautySalon", "AutoRepair", "RealEstateAgent", "LegalService", "AccountingService",
  "HomeAndConstructionBusiness", "TravelAgency", "HealthAndBeautyBusiness",
];

const DAY_PRESETS = [
  { label: "Monday to Friday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { label: "Monday to Saturday", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
  { label: "Every day", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] },
  { label: "No opening hours", days: [] },
];

// Form -> LocalBusiness JSON-LD, entirely in the browser. Deliberately has no
// rating/review fields: schema must describe facts about your business, not
// invent a star rating.
export default function SchemaTool() {
  const [form, setForm] = useState({
    type: "LocalBusiness", name: "", url: "", phone: "", email: "",
    street: "", city: "", region: "", postal: "", country: "",
    latitude: "", longitude: "", priceRange: "", sameAs: "",
    dayPreset: "0", opens: "09:00", closes: "17:00",
  });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const { code, warnings } = useMemo(() => {
    const warnings = [];
    if (!form.name.trim()) warnings.push("Business name is required — add it before using this code.");
    if (!form.phone.trim()) warnings.push("No phone number added. Add the same number shown on your Google Business Profile.");
    if (!form.street.trim() || !form.city.trim()) {
      warnings.push("Address is incomplete. Add street and city, or leave the address out entirely if you are a service-area business that hides its address.");
    }
    const lat = parseFloat(form.latitude);
    const lng = parseFloat(form.longitude);
    const hasGeo = Number.isFinite(lat) && Number.isFinite(lng);
    if ((form.latitude || form.longitude) && !hasGeo) {
      warnings.push("Latitude/longitude must both be numbers (for example 30.1575 and 71.5249), or both left blank.");
    }

    const schema = { "@context": "https://schema.org", "@type": form.type };
    if (form.name.trim()) schema.name = form.name.trim();
    if (form.url.trim()) schema.url = form.url.trim();
    if (form.phone.trim()) schema.telephone = form.phone.trim();
    if (form.email.trim()) schema.email = form.email.trim();
    if (form.priceRange.trim()) schema.priceRange = form.priceRange.trim();

    const address = { "@type": "PostalAddress" };
    if (form.street.trim()) address.streetAddress = form.street.trim();
    if (form.city.trim()) address.addressLocality = form.city.trim();
    if (form.region.trim()) address.addressRegion = form.region.trim();
    if (form.postal.trim()) address.postalCode = form.postal.trim();
    if (form.country.trim()) address.addressCountry = form.country.trim();
    if (Object.keys(address).length > 1) schema.address = address;

    if (hasGeo) schema.geo = { "@type": "GeoCoordinates", latitude: lat, longitude: lng };

    const preset = DAY_PRESETS[Number(form.dayPreset)];
    if (preset.days.length && form.opens && form.closes) {
      schema.openingHoursSpecification = {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: preset.days,
        opens: form.opens,
        closes: form.closes,
      };
    }

    const sameAs = form.sameAs.split("\n").map((s) => s.trim()).filter(Boolean);
    if (sameAs.length) schema.sameAs = sameAs;

    const json = JSON.stringify(schema, null, 2).replace(/</g, "\\u003c");
    return { code: `<script type="application/ld+json">\n${json}\n</script>`, warnings };
  }, [form]);

  const field = (label, key, props = {}) => (
    <div className="form-group" style={{ marginBottom: 0 }}>
      <label htmlFor={`schema-${key}`} style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
        {label}
      </label>
      <input id={`schema-${key}`} type="text" value={form[key]} onChange={set(key)} {...props} />
    </div>
  );

  const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px" };

  return (
    <div className="contact-card" style={{ padding: "40px" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div style={grid}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="schema-type" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
              Business type
            </label>
            <select id="schema-type" value={form.type} onChange={set("type")} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid rgba(0, 48, 96, 0.2)" }}>
              {BUSINESS_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          {field("Business name *", "name", { placeholder: "e.g. Ahmad Local SEO Expert" })}
        </div>
        <div style={grid}>
          {field("Website URL", "url", { placeholder: "https://yourwebsite.com" })}
          {field("Phone", "phone", { placeholder: "+92 319 6902479" })}
          {field("Email", "email", { placeholder: "you@yourbusiness.com" })}
        </div>
        <div style={grid}>
          {field("Street address", "street", { placeholder: "Street and building" })}
          {field("City", "city", { placeholder: "City" })}
          {field("Region / state", "region", { placeholder: "Region" })}
        </div>
        <div style={grid}>
          {field("Postal code", "postal", { placeholder: "Postal code" })}
          {field("Country", "country", { placeholder: "e.g. PK, GB, US" })}
          {field("Price range (optional)", "priceRange", { placeholder: "e.g. $$" })}
        </div>
        <div style={grid}>
          {field("Latitude (optional)", "latitude", { placeholder: "e.g. 30.1575" })}
          {field("Longitude (optional)", "longitude", { placeholder: "e.g. 71.5249" })}
        </div>
        <div style={grid}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="schema-days" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
              Opening days
            </label>
            <select id="schema-days" value={form.dayPreset} onChange={set("dayPreset")} style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid rgba(0, 48, 96, 0.2)" }}>
              {DAY_PRESETS.map((preset, i) => (
                <option key={preset.label} value={i}>{preset.label}</option>
              ))}
            </select>
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="schema-opens" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Opens</label>
            <input id="schema-opens" type="time" value={form.opens} onChange={set("opens")} />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label htmlFor="schema-closes" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>Closes</label>
            <input id="schema-closes" type="time" value={form.closes} onChange={set("closes")} />
          </div>
        </div>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="schema-sameas" style={{ display: "block", marginBottom: "8px", fontWeight: "600", fontSize: "0.9rem" }}>
            Social / profile URLs (one per line, optional)
          </label>
          <textarea
            id="schema-sameas"
            rows={3}
            placeholder={"https://www.facebook.com/yourpage\nhttps://www.instagram.com/yourpage"}
            value={form.sameAs}
            onChange={set("sameAs")}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      {warnings.length > 0 && (
        <div style={{ marginTop: "24px", background: "var(--light)", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "12px", padding: "18px 22px" }}>
          <strong>Check before you publish:</strong>
          <ul style={{ paddingLeft: "20px", margin: "10px 0 0", color: "var(--text-muted)", lineHeight: "1.7", display: "flex", flexDirection: "column", gap: "6px" }}>
            {warnings.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ marginTop: "28px" }}>
        <h3 style={{ marginBottom: "10px" }}>Your LocalBusiness schema (JSON-LD)</h3>
        <pre
          style={{
            background: "var(--light)", padding: "20px", borderRadius: "12px", whiteSpace: "pre-wrap",
            wordBreak: "break-word", fontFamily: "monospace", fontSize: "0.85rem",
            border: "1px solid rgba(0, 48, 96, 0.12)", marginBottom: "14px", lineHeight: "1.6",
          }}
        >
          {code}
        </pre>
        <CopyButton text={code} label="Copy schema code" className="btn btn-primary" />
      </div>
    </div>
  );
}
