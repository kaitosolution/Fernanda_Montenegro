import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.brand}, ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: "72px",
          background: "#171717",
          color: "#ffffff",
          border: "1px solid #D6A55F",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, color: "#D6A55F", fontSize: 18, letterSpacing: 8 }}>
          <div style={{ width: 64, height: 1, background: "#D6A55F" }} />
          ODONTOLOGIA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, letterSpacing: -2, lineHeight: 1 }}>Fernanda</div>
          <div style={{ fontSize: 96, letterSpacing: -2, lineHeight: 1, color: "#D6A55F" }}>Montenegro</div>
        </div>
        <div style={{ fontSize: 24, color: "rgba(255,255,255,0.7)" }}>A beleza de um sorriso começa no cuidado.</div>
      </div>
    ),
    size,
  );
}
