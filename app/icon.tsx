import { ImageResponse } from "next/og"

export const runtime = "edge"

export const size = { width: 64, height: 64 }
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0d1210",
          color: "#f3efe4",
          borderRadius: 16,
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        US<span style={{ color: "#2fd08a" }}>.</span>
      </div>
    ),
    size,
  )
}
