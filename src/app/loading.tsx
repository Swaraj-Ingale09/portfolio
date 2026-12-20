export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        background: "#faf7f2",
        color: "#5a5550",
        fontFamily: "var(--font-mono), monospace",
      }}
    >
      <div
        style={{
          width: "36px",
          height: "36px",
          borderRadius: "50%",
          border: "2px solid rgba(184,149,106,0.2)",
          borderTopColor: "#b8956a",
          animation: "spin-loader 0.9s linear infinite",
        }}
      />
      <span style={{ fontSize: "11px", letterSpacing: "0.24em", textTransform: "uppercase" }}>
        Loading
      </span>
      <style>{`
        @keyframes spin-loader {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
