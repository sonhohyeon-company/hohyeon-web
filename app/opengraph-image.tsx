import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt =
  "Hohyeon | Builder. I build things. Web, apps, and things I've made. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 76px",
        background: "#f5f7fb",
        color: "#18202f",
        fontFamily: "Pretendard",
        fontWeight: 600,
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
        <div style={{ display: "flex", fontSize: 96, letterSpacing: -3 }}>
          I build things<span style={{ color: "#284ddd" }}>.</span>
        </div>
        <div style={{ fontSize: 28, marginTop: 24, color: "#586477" }}>
          웹과 앱, 그리고 만들어 보고 싶은 것들.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #d8dfe9",
          paddingTop: 24,
          fontSize: 24,
        }}
      >
        hohyeon.dev
      </div>
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 600, style: "normal" }] },
  );
}
