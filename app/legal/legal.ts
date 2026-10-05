import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * 앱마다 이용약관·개인정보 처리방침을 /legal/<앱>/<문서>로 제공. 본문은 content/legal/<앱>/<문서>.txt.
 * 앱을 더 내면 여기 한 줄과 content 폴더 하나를 추가. 앱 안에서는 이 주소를 웹뷰로 띄움
 */
export const legalApps = {
  "all-in-one-community": {
    name: "올인원 커뮤니티",
    description: "여러 커뮤니티의 글을 한곳에서 읽는 안드로이드 앱",
  },
} as const;

export const legalDocs = {
  terms: "서비스 이용약관",
  privacy: "개인정보 처리방침",
} as const;

export type LegalApp = keyof typeof legalApps;
export type LegalDocKind = keyof typeof legalDocs;

/**
 * 본문 형식(앱과 같음): "# 제목", "@ 시행일", "## 조항", "### 소제목", "- 항목", 그 밖은 문단.
 * 이어지는 "- " 줄은 목록 하나로 묶음
 */
export type LegalBlock =
  | { kind: "title" | "meta" | "heading" | "subheading" | "paragraph"; text: string }
  | { kind: "list"; items: string[] };

export function parseLegal(text: string): LegalBlock[] {
  const blocks: LegalBlock[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("- ")) {
      const last = blocks.at(-1);
      if (last?.kind === "list") last.items.push(line.slice(2));
      else blocks.push({ kind: "list", items: [line.slice(2)] });
      continue;
    }
    const prefixes: [string, Exclude<LegalBlock["kind"], "list">][] = [
      ["### ", "subheading"],
      ["## ", "heading"],
      ["# ", "title"],
      ["@ ", "meta"],
    ];
    const match = prefixes.find(([prefix]) => line.startsWith(prefix));
    if (match) blocks.push({ kind: match[1], text: line.slice(match[0].length) });
    else blocks.push({ kind: "paragraph", text: line });
  }
  return blocks;
}

export async function loadLegal(app: LegalApp, doc: LegalDocKind): Promise<LegalBlock[]> {
  const filename = path.join(process.cwd(), "content/legal", app, `${doc}.txt`);
  return parseLegal(await readFile(filename, "utf8"));
}

export function legalPath(app: LegalApp, doc: LegalDocKind) {
  return `/legal/${app}/${doc}`;
}

export function allLegalPages() {
  return (Object.keys(legalApps) as LegalApp[]).flatMap((app) =>
    (Object.keys(legalDocs) as LegalDocKind[]).map((doc) => ({ app, doc })),
  );
}
