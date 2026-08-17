import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", color: "white", background: "#161c18", borderRadius: 10, fontSize: 42, fontWeight: 900, fontFamily: "Arial, sans-serif" }}>h</div>,
    size,
  );
}
