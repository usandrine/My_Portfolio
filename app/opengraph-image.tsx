import { ImageResponse } from "next/og"

export const runtime = "edge"

export const alt = "Umugwaneza Sandrine — Full-stack Software Engineer in Kigali, Rwanda"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Social-share card shown when the portfolio link is posted on LinkedIn, WhatsApp, X, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0d1210",
          color: "#f3efe4",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, letterSpacing: 4, opacity: 0.7 }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#2fd08a" }} />
          FULL-STACK SOFTWARE ENGINEER · KIGALI, RWANDA
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 120, fontWeight: 800, lineHeight: 0.95 }}>
          <span>UMUGWANEZA</span>
          <span style={{ display: "flex" }}>
            SANDRINE<span style={{ color: "#2fd08a" }}>.</span>
          </span>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 28, opacity: 0.8 }}>
          {["React", "Next.js", "TypeScript", "Node.js", "Spring Boot", "PostgreSQL"].map((t) => (
            <span key={t} style={{ border: "2px solid #2a3a33", borderRadius: 99, padding: "8px 22px" }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
