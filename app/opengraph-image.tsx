import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt = "I build things. 손호현이 만든 랜픽, 올인원 커뮤니티, 머꼬. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUri = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), file))).toString("base64")}`;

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
      width: "100%", height: "100%", padding: "60px 72px",
      background: "#eceef1", color: "#14161a", fontFamily: "Pretendard", fontWeight: 700,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 12, background: "#14161a", color: "#eceef1", fontSize: 34, paddingBottom: 4 }}>h</div>
        <span>hohyeon</span><span style={{ color: "#5a6069", marginLeft: -16 }}>.dev</span>
      </div>
      <div style={{ display: "flex", fontSize: 150, letterSpacing: -8, lineHeight: 1 }}>I build things.</div>
      <div style={{ display: "flex", gap: 40, fontSize: 34 }}>
        {icons.map((icon) => (
          <div key={icon.name} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={icon.src} width={72} height={72} alt="" style={{ borderRadius: 17 }} />
            <span>{icon.name}</span>
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
