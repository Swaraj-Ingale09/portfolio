import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        background: "#faf7f2",
        color: "#1a1816",
        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
        padding: "24px",
        textAlign: "center",
      }}
    >
      <span
        style={{
          fontSize: "11px",
          fontFamily: "var(--font-dm-mono), monospace",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#6a6560",
        }}
      >
        Error 404
      </span>
      <h1
        style={{
          fontSize: "clamp(3rem, 12vw, 6rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          margin: 0,
          fontFamily: "var(--font-playfair), Georgia, serif",
        }}
      >
        Page not <span style={{ color: "#b8956a" }}>found</span>
      </h1>
      <p style={{ fontSize: "15px", color: "#5a5550", maxWidth: "420px", lineHeight: 1.7, margin: 0 }}>
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "12px" }}>
        <Link
          href="/"
          style={{
            padding: "14px 32px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #b8956a, #c27c7c)",
            color: "#fff",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          ← Back to home
        </Link>
        <Link
          href="/standards"
          style={{
            padding: "14px 28px",
            borderRadius: "14px",
            background: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(184,149,106,0.3)",
            color: "#1a1816",
            fontSize: "14px",
            fontWeight: 600,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          Engineering standards
        </Link>
      </div>
    </main>
  );
}
