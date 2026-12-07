import { ImageResponse } from "next/og";
import { headline, site } from "./content";

// Required by output: "export"; this route is prerendered at build time.
export const dynamic = "force-static";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}: ${headline}`;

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
          background: "#fbfaf7",
          color: "#1a1917",
          padding: "80px 88px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#6d6a63" }}>
          {site.name}, software engineer
        </div>
        <div style={{ display: "flex", fontSize: 66, lineHeight: 1.05, letterSpacing: "-0.035em", maxWidth: 1000 }}>
          {headline}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9c4221" }}>
          Profound CMS · Cardboard.Trading · PyxTrace · UniRGB · IEEE Access
        </div>
      </div>
    ),
    size,
  );
}
