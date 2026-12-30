import Link from "next/link";
import ToolShell from "../_components/ToolShell";
import AuditChecklistTool from "./AuditChecklistTool";

export const metadata = {
  title: "Free Google Business Profile Audit Checklist & Score | Ahmad Local SEO Expert",
  description: "Check your Google Business Profile in 2 minutes: answer 15 quick questions, get a self-check score and a prioritized fix list. Free, no Google login needed.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/tools/google-business-profile-audit" },
};

export default function GoogleBusinessProfileAuditPage() {
  return (
    <ToolShell
      slug="google-business-profile-audit"
      name="Google Business Profile Audit"
      h1="Google Business Profile Audit"
      intro="Audit your Google Business Profile in about two minutes: answer 15 yes/no checks about your profile and get an instant self-check score with a prioritized fix list. Free, no Google login and no sign-up — this is a self-check based on your answers, not a scan of your live profile."
      howTo={[
        {
          title: "Open your profile",
          text: "Search your business name on Google or open your Google Business Profile dashboard, so you can check each item against the real profile instead of guessing.",
        },
        {
          title: "Answer the 15 checks",
          text: "Tick only what is genuinely done. The score is simply the share of checks you tick, so honest answers give you a useful fix list.",
        },
        {
          title: "Fix in order",
          text: "Work through the prioritized fix list — verification, category and contact details first — or hand the whole list to us with a free audit.",
        },
      ]}
      does={[
        "Scores your profile completeness from your own answers to 15 checks",
        "Turns every unticked item into a prioritized, plain-English fix",
        "Runs entirely in your browser — no Google login, nothing uploaded",
      ]}
      doesnt={[
        "Scan your live Google profile, rankings or competitors — that needs live data, which our free manual audit checks instead",
        "Give you Google's own score — Google does not publish one; this percentage is our self-check, based only on your answers",
        "Fix anything automatically — it tells you what to fix, in what order",
      ]}
      faqs={[
        ["How do I audit my Google Business Profile?", "Check the basics in order: verified ownership, correct primary category, accurate name, address and phone, working website link, opening hours, services, description, attributes, photos, recent posts, review replies and a review system. The 15-question self-check above walks you through each one."],
        ["What does a GBP audit check?", "A full audit checks everything in this checklist plus what a checklist cannot see: your actual Google Maps rankings, competitor profiles, citation consistency across directories, review rating and recency versus competitors, and your website's local SEO. That live-data part is what our free local SEO audit covers."],
        ["Why is my profile not ranking on Maps?", "Common causes are an unverified or duplicate profile, a wrong primary category, inconsistent name/address/phone across the web, few or stale reviews, no recent photos or posts, and strong nearby competitors. Tick the checklist honestly first — the unticked items are usually the answer."],
        ["Is this score from Google?", "No. Google does not publish a profile score. The percentage here is a self-check: the share of the 15 checks you ticked, based only on your answers. We label it that way deliberately instead of pretending to scan your live profile."],
        ["Do I need to log in to Google to use this?", "No. The checklist runs in your browser and never asks for your Google login. Never enter your Google password into any third-party audit tool."],
      ]}
      faqLead="What a GBP audit checks, why profiles fail to rank on Maps, and exactly what this self-check score means."
      related={[
        { href: "/services/google-business-profile", label: "Google Business Profile Optimization", desc: "We fix and manage your profile, posts and reviews for you." },
        { href: "/tools/google-review-link-generator", label: "Google Review Link Generator", desc: "Fix the review-system check with a direct review link." },
        { href: "/blog/improve-google-maps-ranking", label: "Improve Google Maps Ranking", desc: "Our guide to the factors that move Maps rankings." },
        { href: "/tools", label: "All Free Local SEO Tools", desc: "Browse every free tool — generators, checklists and calculators." },
      ]}
    >
      <AuditChecklistTool />
      <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginTop: "28px" }}>
        Want the live-data version — actual Maps rankings, competitors and citations checked by a person?{" "}
        <Link href="/seo-audit">Get the free local SEO audit</Link>, read our{" "}
        <Link href="/blog/google-business-profile-optimization">GBP optimization guide</Link>, or see{" "}
        <Link href="/packages">packages from $149/month</Link> if you would rather hand the fixes to us.
      </p>
    </ToolShell>
  );
}
