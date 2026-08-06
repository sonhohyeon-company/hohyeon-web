import { ImageResponse } from "next/og";

export const alt = "hohyeon.dev - 직접 실행하며 배우는 개발";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "76px 82px", color: "#161c18", background: "#f6f8f6", borderTop: "18px solid #087a4b", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34, fontWeight: 800 }}>
        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 58, height: 58, color: "white", background: "#161c18", borderRadius: 8 }}>h</span>
        hohyeon.dev
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ color: "#087a4b", fontSize: 25, fontWeight: 800 }}>LEARN · SOLVE · RECORD</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 930, fontSize: 68, fontWeight: 850, lineHeight: 1.18 }}><span>Learn by running code.</span><span>Build skills that last.</span></div>
        <div style={{ color: "#536158", fontSize: 27 }}>Hands-on lessons · Practical engineering notes</div>
      </div>
    </div>,
    size,
  );
}
