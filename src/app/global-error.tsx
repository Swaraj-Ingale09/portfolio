"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          background: "#faf7f2",
          color: "#1a1816",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "2rem", fontWeight: 700, margin: 0 }}>
          Unable to load page
        </h1>
        <p style={{ fontSize: "15px", color: "#5a5550", maxWidth: "420px", lineHeight: 1.6, margin: 0 }}>
          A critical error occurred. Please retry below.
        </p>
        {error.digest && (
          <code style={{ fontSize: "12px", color: "#6a6560" }}>Ref: {error.digest}</code>
        )}
        <button
          type="button"
          onClick={() => retry()}
          style={{
            marginTop: "8px",
            padding: "12px 28px",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #b8956a, #c27c7c)",
            color: "#fff",
            border: "none",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reload application
        </button>
      </body>
    </html>
  );
}
