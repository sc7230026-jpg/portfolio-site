import Link from "next/link";
import ToolShell from "../_components/ToolShell";
import ReviewCalculatorTool from "./ReviewCalculatorTool";

export const metadata = {
  title: "Google Review Calculator — Reviews Needed for Your Target Rating | Ahmad Local SEO Expert",
  description: "Calculate how many 5-star reviews you need to reach your target Google rating, and how much one 1-star review hurts. Free, no sign-up.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/tools/google-review-calculator" },
};

export default function GoogleReviewCalculatorPage() {
  return (
    <ToolShell
      slug="google-review-calculator"
      name="Google Review Calculator"
      h1="Google Review Calculator"
      intro="Work out how many new 5-star reviews you need to reach your target Google rating — and how much a single 1-star review would hurt. Free, no sign-up; the maths runs in your browser from the numbers you enter."
      howTo={[
        {
          title: "Enter your current numbers",
          text: "Copy your current average rating and total review count from your Google Business Profile.",
        },
        {
          title: "Set your target",
          text: "Choose the rating you want to reach and whether new reviews will be 5 stars or 4 stars. The result updates instantly.",
        },
        {
          title: "Collect the reviews",
          text: (
            <>
              Use our <Link href="/tools/google-review-link-generator">Google review link generator</Link> to ask every
              customer the same way, and track progress monthly against the target.
            </>
          ),
        },
      ]}
      does={[
        "Calculates exactly how many new reviews reach your target average",
        "Shows the impact of one 1-star review and the 5-star reviews needed to recover",
        "Runs entirely in your browser — your numbers are not uploaded or stored",
      ]}
      doesnt={[
        "Fetch your live rating or review count from Google — you enter them yourself",
        "Predict what customers will write — it assumes every new review is the star value you selected",
        "Change your rating — only real customer reviews do that",
      ]}
      faqs={[
        ["How many 5-star reviews do I need to reach 4.8?", "It depends on your current rating and review count: the more reviews you already have, the more new ones it takes to move the average. Enter your numbers above — for example, 4.3 from 40 reviews needs 100 new 5-star reviews to reach 4.8."],
        ["How much does one 1-star review hurt?", "Less as your review count grows. With 40 reviews at 4.3, one 1-star review drops the average to about 4.22, and it takes roughly 5 new 5-star reviews to recover. With only 5 reviews, the same 1-star review is far more damaging — which is why steady review volume protects you."],
        ["Can I ever get back to a perfect 5.0?", "Only if every review is 5 stars. Once a lower review exists, the average approaches 5.0 but never reaches it. Google rounds the displayed rating to one decimal, so an average of 4.95 or above displays as 5.0."],
        ["Why did my displayed rating not change after new reviews?", "Google shows ratings rounded to one decimal place. Your true average may have moved without crossing a rounding boundary yet — keep collecting reviews and it will show."],
      ]}
      faqLead="How review averages move, what a 1-star review costs, and how Google rounds your displayed rating."
      related={[
        { href: "/tools/google-review-link-generator", label: "Google Review Link Generator", desc: "Create the direct link and messages to collect those reviews." },
        { href: "/tools/google-business-profile-audit", label: "GBP Audit Self-Check", desc: "Score your whole profile against 15 checks, reviews included." },
        { href: "/services/google-business-profile", label: "Google Business Profile Optimization", desc: "Review system and profile management done for you." },
        { href: "/tools", label: "All Free Local SEO Tools", desc: "Browse every free tool — generators, checklists and calculators." },
      ]}
    >
      <ReviewCalculatorTool />
      <p style={{ color: "var(--text-muted)", lineHeight: "1.7", marginTop: "28px" }}>
        A review generation system is included in our Standard package — see{" "}
        <Link href="/packages">local SEO packages from $149/month</Link>, or start with a{" "}
        <Link href="/seo-audit">free local SEO audit</Link> to see how your rating and review count compare with the
        businesses ranking above you.
      </p>
    </ToolShell>
  );
}
