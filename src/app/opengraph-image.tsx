import { ImageResponse } from "next/og";

export const alt = "ClearMTD — independent UK MTD software finder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f4f0e8",
          color: "#1b242c",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#0e4f46" }}>
          CLEARMTD
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, maxWidth: 900 }}>
          Independent UK guide to MTD software
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#0e4f46" }}>
          HMRC status and pricing verified Nov 2026
        </div>
      </div>
    ),
    { ...size },
  );
}
