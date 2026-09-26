import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        color: "#f7f7f2",
        background: "#496244",
        fontSize: 44,
        fontWeight: 700,
        fontFamily: "Arial, sans-serif",
      }}
    >
      h
    </div>,
    size,
  );
}
