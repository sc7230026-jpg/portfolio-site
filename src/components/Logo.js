import Link from "next/link";

export default function Logo({ variant = "header", onClick }) {
  const isFooter = variant === "footer";
  return (
    <Link
      href="/"
      onClick={onClick}
      style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", userSelect: "none" }}
      aria-label="Ahmad Local SEO Expert - Home"
    >
      <span
        style={{
          display: "inline-flex",
          background: "#FFFFFF",
          borderRadius: isFooter ? "16px" : "0",
          padding: isFooter ? "14px 18px" : "0",
          boxShadow: isFooter ? "0 4px 18px rgba(0,0,0,0.25)" : "none",
          lineHeight: 0,
        }}
      >
        <img
          src="/logo.svg"
          alt="Ahmad Local SEO Expert"
          width={984}
          height={916}
          style={
            isFooter
              ? { width: "170px", height: "auto", display: "block", imageRendering: "auto" }
              : { height: "62px", width: "auto", display: "block", imageRendering: "auto" }
          }
        />
      </span>
    </Link>
  );
}
