import Link from "next/link";
import ToolShell from "../_components/ToolShell";
import ReviewLinkTool from "./ReviewLinkTool";

export const metadata = {
  title: "Free Google Review Link Generator | Ahmad Local SEO Expert",
  description: "Create a direct Google review link for your business in seconds. Free, no sign-up — paste your Place ID, copy the link and share it anywhere.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/tools/google-review-link-generator" },
};

export default function GoogleReviewLinkGeneratorPage() {
  return (
    <ToolShell
      slug="google-review-link-generator"
      name="Google Review Link Generator"
      h1="Google Review Link Generator"
      intro="Create a direct link that opens the Google review form for your business, so customers can leave a review in a few taps instead of searching for you first. Free, no sign-up — paste your Place ID and copy your link."
      howTo={[
        {
          title: "Find your Place ID",
          text: (
            <>
              Open Google&apos;s{" "}
              <a href="https://developers.google.com/maps/documentation/places/web-service/place-id" target="_blank" rel="noopener noreferrer">
                Place ID finder
              </a>
              , search for your business name and location, and copy the Place ID shown for your listing (a long code
              starting with letters like “ChIJ…”). Alternatively, in your Google Business Profile dashboard, use
              “Ask for reviews” to get Google&apos;s own short link.
            </>
          ),
        },
        {
          title: "Paste it above",
          text: "Paste the Place ID into the tool. Your direct review link and ready-made request messages are created instantly in your browser.",
        },
        {
          title: "Share it everywhere",
          text: "Test the link, then add it to WhatsApp messages, emails, invoices, your website and social profiles — anywhere a happy customer will see it right after your service.",
        },
      ]}
      does={[
        "Builds Google's direct writereview link from your Place ID",
        "Gives you copy-ready WhatsApp, SMS, email and invoice request messages",
        "Runs entirely in your browser — your Place ID is not uploaded or stored",
      ]}
      doesnt={[
        "Search for your business by name — that needs Google's Places API, so you paste the Place ID yourself",
        "Generate a QR code yet — paste the link into any QR maker to print it",
        "Guarantee reviews or ratings — customers still choose what to write",
      ]}
      faqs={[
        ["How do I get a link for customers to leave a Google review?", "You need your business's Google Place ID. Find it with Google's Place ID finder, paste it into the tool above, and copy the link it creates. Anyone opening that link goes straight to the review form for your business."],
        ["Where do I find my Place ID?", "Open Google's Place ID finder (linked in step 1 above), type your business name and town, and select your listing. The Place ID is the long code shown for it, usually starting with “ChIJ”. Make sure you pick the correct location if your business has more than one."],
        ["Is it against Google rules to ask for reviews?", "No — asking customers for reviews is allowed. What Google prohibits is offering incentives (discounts, gifts, money) in exchange for reviews, asking only happy customers while blocking unhappy ones (“review gating”), and writing or buying fake reviews. Ask every customer the same way and let them write honestly."],
        ["Why does the link open the wrong business?", "The Place ID belongs to a different listing. Re-check the Place ID finder and select your exact business and location, then generate the link again. Always test the link before sharing it."],
        ["Can I use this link on printed material?", "Yes. The link itself is long, so for print, paste it into any QR code maker and print the QR code on cards, receipts, menus or your counter. QR generation is not built into this tool yet."],
      ]}
      faqLead="How the review link works, where to find your Place ID, and how to ask for reviews within Google's rules."
      related={[
        { href: "/tools/google-review-calculator", label: "Google Review Calculator", desc: "Work out how many 5-star reviews you need to reach your target rating." },
        { href: "/tools/google-business-profile-audit", label: "GBP Audit Self-Check", desc: "Score your Google Business Profile against 15 checks and get a fix list." },
        { href: "/services/google-business-profile", label: "Google Business Profile Optimization", desc: "We optimize your profile, posts and review system for you." },
        { href: "/tools", label: "All Free Local SEO Tools", desc: "Browse every free tool — generators, checklists and calculators." },
      ]}
    >
      <ReviewLinkTool />
      <div style={{ marginTop: "36px", background: "var(--light)", border: "1px solid rgba(0, 48, 96, 0.12)", borderRadius: "16px", padding: "28px" }}>
        <h2 style={{ fontSize: "1.4rem", marginBottom: "14px" }}>Google Review Policy — Do and Don&apos;t</h2>
        <ul style={{ paddingLeft: "22px", color: "var(--text-muted)", lineHeight: "1.75", display: "flex", flexDirection: "column", gap: "8px", margin: 0 }}>
          <li><strong>Do</strong> ask every customer, at the same point in your service, with the same link.</li>
          <li><strong>Do</strong> reply to reviews — positive and negative — politely and specifically.</li>
          <li><strong>Don&apos;t</strong> offer discounts, gifts or payment in exchange for a review.</li>
          <li><strong>Don&apos;t</strong> filter customers first (“only review us if you were happy”) — that is review gating and breaks Google&apos;s rules.</li>
          <li><strong>Don&apos;t</strong> write reviews for your own business or buy reviews; Google can remove them and penalize the profile.</li>
        </ul>
        <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginTop: "16px" }}>
          A review system is included in our Standard package — see{" "}
          <Link href="/packages">local SEO packages from $149/month</Link>, or read our{" "}
          <Link href="/blog/google-business-profile-optimization">Google Business Profile optimization guide</Link>.
        </p>
      </div>
    </ToolShell>
  );
}
