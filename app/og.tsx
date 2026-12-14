import { ImageResponse } from "next/og";
import { site } from "./content";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The shared social card: small label on top, the page's own title, a footer line. */
export function card({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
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
        <div style={{ display: "flex", fontSize: 30, color: "#6d6a63" }}>{eyebrow}</div>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 70 ? 56 : 66,
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
            maxWidth: 1000,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#9c4221" }}>{footer}</div>
      </div>
    ),
    size,
  );
}

export const byline = `${site.name} · ${site.url.replace("https://www.", "")}`;
