"use client";

export default function GridBg() {
  return (
    <>
      <div className="grid-bg" />
      {/* Ambient orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", left: "15%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(184,149,106,0.07) 0%, transparent 70%)", filter: "blur(60px)", animation: "orbFloat1 15s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "15%", right: "10%", width: "450px", height: "450px", borderRadius: "50%", background: "radial-gradient(circle, rgba(194,124,124,0.06) 0%, transparent 70%)", filter: "blur(60px)", animation: "orbFloat2 18s ease-in-out infinite" }} />
        <div style={{ position: "absolute", top: "55%", left: "55%", width: "350px", height: "350px", borderRadius: "50%", background: "radial-gradient(circle, rgba(125,140,110,0.05) 0%, transparent 70%)", filter: "blur(60px)", animation: "orbFloat3 20s ease-in-out infinite" }} />
      </div>
    </>
  );
}
