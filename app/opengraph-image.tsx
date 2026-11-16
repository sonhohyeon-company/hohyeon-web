import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt = "I build things. 손호현이 만든 랜픽, 올인원 커뮤니티, 머꼬. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUri = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), file))).toString("base64")}`;

// The home page's first screen: the line with a coral full stop, then the product shelf.
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  const shelf = [
    { name: "랜픽", src: await dataUri("public/images/ranpick-icon.svg", "image/svg+xml"), bg: "#041e3f", ink: "#ffffff" },
    { name: "올인원 커뮤니티", src: await dataUri("app/community-icon.png", "image/png"), bg: "#1a1b1e", ink: "#ffffff" },
    { name: "머꼬", src: await dataUri("public/images/meokko-home-icon.svg", "image/svg+xml"), bg: "#fbfaf5", ink: "#1b1a17" },
  ];
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "56px 64px", background: "#000", color: "#f5f5f7", fontFamily: "Pretendard", fontWeight: 700,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 12, background: "#f5f5f7", color: "#000", fontSize: 34, paddingBottom: 4 }}>h</div>
        <span>hohyeon</span><span style={{ color: "#a1a1a6", marginLeft: -16 }}>.dev</span>
        <span style={{ marginLeft: "auto", color: "#a1a1a6", fontSize: 26 }}>Hohyeon | Builder</span>
      </div>
      <div style={{ display: "flex", fontSize: 148, letterSpacing: -9, lineHeight: 1 }}>
        <span>I build things</span><span style={{ color: "#ff6b5e" }}>.</span>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {shelf.map((item) => (
          <div key={item.name} style={{ display: "flex", flex: 1, alignItems: "center", gap: 18, padding: "22px 24px", borderRadius: 26, background: item.bg, color: item.ink, fontSize: 30 }}>
            <img src={item.src} width={64} height={64} alt="" style={{ borderRadius: 15 }} />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
