import Link from "next/link";

export default function Logo({ variant = "header", onClick }) {
  const isFooter = variant === "footer";
  return (
    <Link
      href="/"
      onClick={onClick}
      style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", userSelect: "none", lineHeight: 0 }}
      aria-label="Ahmad Local SEO Expert - Home"
    >
      <img
        src="/logo.svg"
        alt="Ahmad Local SEO Expert"
        width={640}
        height={598}
        style={
          isFooter
            ? { width: "150px", height: "auto", display: "block", imageRendering: "auto" }
            : { height: "60px", width: "auto", display: "block", imageRendering: "auto" }
        }
      />
    </Link>
  );
}
