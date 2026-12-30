import Link from "next/link";
import ToolShell from "../_components/ToolShell";
import SchemaTool from "./SchemaTool";

export const metadata = {
  title: "Free Local Business Schema Generator (JSON-LD) | Ahmad Local SEO Expert",
  description: "Generate LocalBusiness schema markup for your website free — fill in your business details, copy the JSON-LD. No sign-up, nothing uploaded.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/tools/local-business-schema-generator" },
};

export default function LocalBusinessSchemaGeneratorPage() {
  return (
    <ToolShell
      slug="local-business-schema-generator"
      name="Local Business Schema Generator"
      h1="Local Business Schema Generator"
      intro="Generate LocalBusiness schema markup (JSON-LD) for your website: fill in your real business details, copy the code, and paste it into your site so search engines can read your name, address, phone and hours accurately. Free, no sign-up, nothing uploaded."
      howTo={[
        {
          title: "Enter your real details",
          text: "Use exactly the same business name, address and phone number as your Google Business Profile — consistency is the point of local schema. Skip the address if you are a service-area business that hides it.",
        },
        {
          title: "Copy the JSON-LD code",
          text: "The code updates as you type. Fix any warnings shown, then copy the full block including the script tags.",
        },
        {
          title: "Paste and test it",
          text: (
            <>
              Paste the code into the head or body of your homepage (in WordPress, use a header/footer code plugin or
              your SEO plugin&apos;s schema settings), then test the page with Google&apos;s{" "}
              <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer">
                Rich Results Test
              </a>{" "}
              to confirm Google can read it without errors.
            </>
          ),
        },
      ]}
      does={[
        "Builds valid LocalBusiness JSON-LD from the details you enter",
        "Warns you about missing name, phone or address fields before you publish",
        "Runs entirely in your browser — your business details are not uploaded or stored",
      ]}
      doesnt={[
        "Add star ratings or reviews — this tool has no rating fields, because schema must state facts, not invent a rating",
        "Guarantee better rankings — schema helps search engines understand your business; it is not a ranking promise",
        "Install the code on your website for you — you paste it, or ask us to handle it",
      ]}
      faqs={[
        ["What is LocalBusiness schema?", "It is structured data (JSON-LD code) added to your website that tells search engines your business name, address, phone number, opening hours and profiles in a format they can read exactly, instead of guessing from page text."],
        ["Where do I paste schema on my website?", "In the head or body of your homepage. On a custom site, paste the copied block into your homepage template. On WordPress, use a header/footer insertion plugin or the custom schema field in your SEO plugin. One LocalBusiness block on the homepage is enough for a single-location business."],
        ["Does schema help local rankings?", "It helps search engines understand and verify your business facts, which supports your local presence, but no honest provider can guarantee a ranking improvement from schema alone. Treat it as correct labelling, not a shortcut."],
        ["Why is there no rating or review field?", "Because adding a self-declared star rating to your own schema is against Google's structured data guidelines and can earn a manual action. Real reviews belong on your Google Business Profile — use our review link generator to collect them properly."],
        ["What if my business has no public address?", "Leave the address fields blank and keep name, phone, website and opening hours. Service-area businesses should not publish a home address in schema just to fill the form."],
      ]}
      faqLead="What LocalBusiness schema is, where to paste it, and what it can and cannot do for rankings."
      related={[
        { href: "/tools/google-business-profile-audit", label: "GBP Audit Self-Check", desc: "Check your Google Business Profile against 15 points and get a fix list." },
        { href: "/tools/google-review-link-generator", label: "Google Review Link Generator", desc: "Create the direct link customers use to review your business." },
        { href: "/services/technical-seo", label: "Technical SEO Services", desc: "Schema, crawlability and site health handled for you." },
        { href: "/tools", label: "All Free Local SEO Tools", desc: "Browse every free tool — generators, checklists and calculators." },
      ]}
    >
      <SchemaTool />
      <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginTop: "28px" }}>
        Schema markup setup is included in our Premium package — see{" "}
        <Link href="/packages">local SEO packages from $149/month</Link>. Not sure whether your current schema is
        correct? A <Link href="/seo-audit">free local SEO audit</Link> checks it as part of the technical review, and
        our <Link href="/services/local-seo">local SEO services</Link> page explains how schema fits into the wider
        work.
      </p>
    </ToolShell>
  );
}
