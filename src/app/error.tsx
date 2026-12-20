"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home, ShieldAlert } from "lucide-react";

export default function ErrorBoundary({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    // Log reference digest only in development; avoid exposing stack internals to visitors.
    if (process.env.NODE_ENV === "development") {
      console.error("Route error boundary caught:", error.message, error.digest);
    }
  }, [error]);

  return (
    <main
      role="alert"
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
      <div
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(194,124,124,0.12)",
          border: "1px solid rgba(194,124,124,0.28)",
          color: "#b85656",
        }}
      >
        <ShieldAlert size={26} aria-hidden="true" />
      </div>

      <span
        style={{
          fontSize: "11px",
          fontFamily: "var(--font-dm-mono), monospace",
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "#6a6560",
        }}
      >
        Graceful Recovery
      </span>

      <h1
        style={{
          fontSize: "clamp(2rem, 6vw, 3.2rem)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          margin: 0,
          fontFamily: "var(--font-playfair), Georgia, serif",
        }}
      >
        Something went <span style={{ color: "#b8956a" }}>wrong</span>
      </h1>

      <p style={{ fontSize: "15px", color: "#5a5550", maxWidth: "460px", lineHeight: 1.7, margin: 0 }}>
        An unexpected error interrupted this view. Details are kept private for your security. You can safely retry or return home.
      </p>

      {error.digest && (
        <p
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-dm-mono), monospace",
            color: "#75706a",
            background: "rgba(255,255,255,0.65)",
            border: "1px solid rgba(224,216,208,0.6)",
            borderRadius: "8px",
            padding: "6px 12px",
            margin: 0,
          }}
        >
          Ref: {error.digest}
        </p>
      )}

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", marginTop: "8px" }}>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            padding: "13px 26px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, #b8956a, #c27c7c)",
            color: "#fff",
            border: "none",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <RotateCcw size={15} aria-hidden="true" />
          Try again
        </button>

        <Link
          href="/"
          style={{
            padding: "13px 26px",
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
          <Home size={15} aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </main>
  );
}
