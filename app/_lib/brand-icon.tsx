import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Hub mark: a light tile with "h" and a coral cursor, the same tile as the masthead.
export async function createBrandIcon(side: number) {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  return new ImageResponse(
    <div style={{
      display: "flex", position: "relative", width: "100%", height: "100%",
      alignItems: "center", justifyContent: "center", paddingBottom: side * 0.07,
      color: "#000", background: "#f5f5f7",
      fontSize: Math.round(side * 0.72), fontWeight: 700, fontFamily: "Pretendard",
    }}>
      h
      <div style={{ position: "absolute", right: side * 0.14, bottom: side * 0.18, width: side * 0.18, height: side * 0.07, borderRadius: side * 0.03, background: "#ff6b5e" }} />
    </div>,
    { width: side, height: side, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
