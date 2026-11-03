import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt = "I build things. 손호현이 만든 랜픽, 올인원 커뮤니티, 머꼬. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUri = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), file))).toString("base64")}`;

// The home page's dark stage: product-colour glows, the shine headline and the three icons.
export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  const icons = [
    { name: "랜픽", src: await dataUri("public/images/ranpick-icon.svg", "image/svg+xml") },
    { name: "올인원 커뮤니티", src: await dataUri("app/community-icon.png", "image/png") },
    { name: "머꼬", src: await dataUri("public/images/meokko-icon.svg", "image/svg+xml") },
  ];
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "60px 72px", color: "#f5f5f7", fontFamily: "Pretendard", fontWeight: 700,
      background: "radial-gradient(circle at 20% 110%, rgba(255,214,107,0.45), transparent 45%), radial-gradient(circle at 55% 120%, rgba(255,107,138,0.4), transparent 45%), radial-gradient(circle at 90% 100%, rgba(143,208,255,0.42), transparent 45%), #000",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 12, background: "#f5f5f7", color: "#000", fontSize: 34, paddingBottom: 4 }}>h</div>
        <span>hohyeon</span><span style={{ color: "#a1a1a6", marginLeft: -16 }}>.dev</span>
        <span style={{ marginLeft: "auto", color: "#a1a1a6", fontSize: 26 }}>Hohyeon | Builder</span>
      </div>
      <div style={{ display: "flex", fontSize: 156, letterSpacing: -9, lineHeight: 1 }}>
        <span>I build&nbsp;</span>
        <span style={{ backgroundImage: "linear-gradient(90deg, #ffd66b, #ff8a5c 35%, #ff6b8a 65%, #8fd0ff)", backgroundClip: "text", color: "transparent" }}>things.</span>
      </div>
      <div style={{ display: "flex", gap: 20, fontSize: 30 }}>
        {icons.map((icon) => (
          <div key={icon.name} style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 26px 8px 8px", borderRadius: 999, border: "1.5px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.06)" }}>
            <img src={icon.src} width={60} height={60} alt="" style={{ borderRadius: 14 }} />
            <span>{icon.name}</span>
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
