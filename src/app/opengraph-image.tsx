import { ImageResponse } from "next/og";

export const alt = "Cinmach Productions — Strategy . Storytelling . Production . Growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72 }}>
          <div style={{ fontSize: 22, letterSpacing: 5, color: "#6b6b6b" }}>STRATEGY . STORYTELLING . PRODUCTION . GROWTH</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, color: "#000" }}>
            <span>Where ideas, strategy</span>
            <span>and execution create</span>
            <span style={{ display: "flex" }}><span style={{ color: "#c80406" }}>real</span>&nbsp;brands.</span>
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#000" }}>Cinmach Productions · Bahrain</div>
        </div>
        <div style={{ width: 300, display: "flex", flexDirection: "column" }}>
          <div style={{ flex: 3, background: "#c80406" }} />
          <div style={{ flex: 2, display: "flex" }}>
            <div style={{ flex: 1, background: "#640107" }} />
            <div style={{ flex: 1, background: "#0a0a0a" }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
