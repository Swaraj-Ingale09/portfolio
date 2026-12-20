import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name} — Backend Engineer (Python, Django, DRF)`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const projects = ["ResumeForge", "AcademiaAI", "SYNAPSE-ONE", "NexusIDE"];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf7f2",
          color: "#1a1816",
          position: "relative",
        }}
      >
        {/* Top brand gradient bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background: "linear-gradient(90deg, #b8956a, #c27c7c, #7d8c6e)",
          }}
        />

        <div
          style={{
            fontSize: 24,
            letterSpacing: 10,
            color: "#75706a",
            textTransform: "uppercase",
            marginBottom: 28,
          }}
        >
          Portfolio
        </div>

        <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>
          Swaraj Ingale
        </div>

        <div
          style={{
            fontSize: 34,
            color: "#8a6540",
            fontWeight: 600,
            marginTop: 18,
          }}
        >
          Backend Engineer — Python · Django · DRF
        </div>

        <div style={{ display: "flex", gap: 18, marginTop: 52 }}>
          {projects.map((p) => (
            <div
              key={p}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 30px",
                borderRadius: 999,
                border: "2px solid rgba(184,149,106,0.3)",
                background: "rgba(255,255,255,0.75)",
                fontSize: 30,
                color: "#4a4540",
                fontWeight: 600,
              }}
            >
              {p}
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            fontSize: 26,
            color: "#6a6560",
          }}
        >
          {`${SITE.url.replace(/^https?:\/\//, "")}  ·  github.com/Swaraj-Ingale09  ·  linkedin.com/in/swaraj-ingale`}
        </div>
      </div>
    ),
    { ...size }
  );
}
