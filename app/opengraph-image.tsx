import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "Hohyeon | Builder. I build things. Web, apps, and things I've made. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 76px",
        background: "#f8f7f4",
        color: "#252722",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
        }}
      >
        <span>Hohyeon | Builder</span>
        <span>@hohyeon.dev</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 100, letterSpacing: -6 }}>
          I build things<span style={{ color: "#305b37" }}>.</span>
        </div>
        <div style={{ fontSize: 28, marginTop: 24, color: "#62665e" }}>
          Web, apps, and things I’ve made.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #d8dcd2",
          paddingTop: 24,
          fontSize: 24,
        }}
      >
        hohyeon.dev
      </div>
    </div>,
    size,
  );
}
