import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Hub mark: an ink tile with "h", the same shape as the product icons it sits beside.
export async function createBrandIcon(side: number) {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%",
      alignItems: "center", justifyContent: "center", paddingBottom: side * 0.06,
      color: "#eceef1", background: "#14161a",
      fontSize: Math.round(side * 0.72), fontWeight: 700, fontFamily: "Pretendard",
    }}>h</div>,
    { width: side, height: side, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
