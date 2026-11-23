import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export const alt = "I build things. 손호현이 만든 랜픽, 올인원 커뮤니티, 머꼬. hohyeon.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUri = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(process.cwd(), file))).toString("base64")}`;

// The home page's first screen as a card: the wall of blocks spelling I build things. on the blue
// plate, then the three apps. (Flat blocks with a solid edge: the card is drawn without WebGL.)
const TONES: Record<string, [string, string]> = { k: ["#141414", "#f4f5f7"], n: ["#041e3f", "#f5c344"], y: ["#ffd23f", "#1b1a17"], r: ["#e0352a", "#ffffff"] };
const WALL = [{ text: "I build", tones: "k nyrkn" }, { text: "things.", tones: "ryknry" }];

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "app/fonts/pretendard-social.woff"));
  const apps = [
    { name: "랜픽", src: await dataUri("public/images/ranpick-icon.svg", "image/svg+xml") },
    { name: "올인원 커뮤니티", src: await dataUri("app/community-icon.png", "image/png") },
    { name: "머꼬", src: await dataUri("public/images/meokko-home-icon.svg", "image/svg+xml") },
  ];
  const B = 118;
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: "100%", height: "100%", padding: "48px 64px 52px", background: "linear-gradient(#4069f3, #2a5cf0 42%)", color: "#fff", fontFamily: "Pretendard", fontWeight: 700,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 48, height: 48, borderRadius: 12, background: "#fff", color: "#141414", fontSize: 34, paddingBottom: 4 }}>h</div>
        <span>hohyeon.dev</span>
        <span style={{ marginLeft: "auto", fontSize: 26 }}>손호현 · 웹·앱 개발자</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {WALL.map((line, row) => (
          <div key={line.text} style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
            {[...line.text].map((letter, i) => {
              if (letter === " ") return <div key={i} style={{ display: "flex", width: B / 2 - 6 }} />;
              if (letter === ".") return <div key={i} style={{ display: "flex", width: B * 0.42, height: B * 0.42, borderRadius: B, background: "#ff6b5e", boxShadow: "0 7px 0 rgba(0,0,0,0.3)" }} />;
              const [bg, ink] = TONES[line.tones[i]];
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: B, height: B, borderRadius: B * 0.17, background: bg, color: ink, fontSize: B * 0.74, lineHeight: 1, boxShadow: row ? "0 9px 0 rgba(0,0,0,0.38)" : "none" }}>{letter}</div>
              );
            })}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 34, fontSize: 30 }}>
        {apps.map((app) => (
          <div key={app.name} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={app.src} width={58} height={58} alt="" style={{ borderRadius: 14 }} />
            <span>{app.name}</span>
          </div>
        ))}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Pretendard", data: font, weight: 700, style: "normal" }] },
  );
}
