import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function createBrandIcon(side: number) {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  return new ImageResponse(
    <div style={{
      display: "flex", width: "100%", height: "100%",
      alignItems: "center", justifyContent: "center",
      color: "#f5f7fb", background: "#284ddd",
      fontSize: Math.round(side * 0.69), fontWeight: 600, fontFamily: "Pretendard",
    }}>h</div>,
    { width: side, height: side, fonts: [{ name: "Pretendard", data: font, weight: 600, style: "normal" }] },
  );
}
