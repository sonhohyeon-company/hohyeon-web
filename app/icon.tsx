import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        color: "#f5f7fb",
        background: "#284ddd",
        fontSize: 44,
        fontWeight: 600,
        fontFamily: "Pretendard",
      }}
    >
      h
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 600, style: "normal" }] },
  );
}
