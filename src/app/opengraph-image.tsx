import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const dynamic = "force-static";

export const alt = `${site.designer}: portfolio. ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(180deg, #f4f4f4 0%, #e6e6e6 100%)", padding: 64, color: "#0b0b0c" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 64, height: 64, borderRadius: 20, background: "linear-gradient(135deg, #22a356, #0f6b31)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>
              {site.designer[0]}
            </div>
            <span style={{ fontWeight: 700 }}>{site.designer}</span>
          </div>
          <span style={{ color: "#5e5e62" }}>Portfolio 2026</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 150, fontWeight: 900, letterSpacing: -8, lineHeight: 0.9 }}>{site.designer.toUpperCase()}</span>
          <span style={{ fontSize: 40, color: "#15803d", marginTop: 16 }}>Graphic &amp; motion designer</span>
        </div>
      </div>
    ),
    size,
  );
}
