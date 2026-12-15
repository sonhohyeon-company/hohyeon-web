import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * 앱마다 이용약관·개인정보 처리방침을 /legal/<앱>/<문서>(한국어)와 /legal/<앱>/<문서>/en(영어)로 제공.
 * 본문은 content/legal/<앱>/<문서>.txt와 content/legal/<앱>/en/<문서>.txt.
 * 앱을 더 내면 여기 한 줄과 content 폴더 하나를 추가. 앱 안에서는 이 주소를 웹뷰로 띄움
 */
export const legalLangs = ["ko", "en"] as const;
export type LegalLang = (typeof legalLangs)[number];

export const legalApps = {
  "all-in-one-community": {
    docs: ["terms", "privacy"],
    name: { ko: "올인원 커뮤니티", en: "All-in-One Community" },
    description: {
      ko: "여러 커뮤니티의 글을 한곳에서 읽는 안드로이드·iOS 앱",
      en: "An Android and iOS app for reading posts from many online communities in one place",
    },
  },
  showpair: {
    docs: ["terms", "privacy"],
    name: { ko: "작업전후", en: "ShowPair" },
    description: {
      ko: "작업 전후 사진으로 현장 보고서를 만드는 앱",
      en: "An app for creating job reports with before-and-after photos",
    },
  },
} as const;

export const legalDocs = {
  terms: { ko: "서비스 이용약관", en: "Terms of Service" },
  privacy: { ko: "개인정보 처리방침", en: "Privacy Policy" },
} as const;

/** 문서 둘레의 짧은 글자(같은 앱의 다른 문서, 문의, 언어 고르기) */
export const legalLabels = {
  ko: { otherDocs: "같은 앱의 다른 문서", contact: "문의", language: "언어" },
  en: { otherDocs: "Other documents for this app", contact: "Contact", language: "Language" },
} as const;

/** 언어 고르기 단추는 각 언어를 그 언어 이름으로 */
export const legalLangNames: Record<LegalLang, string> = { ko: "한국어", en: "English" };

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

export async function loadLegal(app: LegalApp, doc: LegalDocKind, lang: LegalLang): Promise<LegalBlock[]> {
  const filename = path.join(process.cwd(), "content/legal", app, lang === "ko" ? "" : lang, `${doc}.txt`);
  return parseLegal(await readFile(filename, "utf8"));
}

/**
 * 한국어는 /legal/<앱>/<문서>(대표 주소), 영어는 …/en.
 * 대표 주소는 브라우저 언어가 영어면 서버(nginx)가 /en으로 보내므로, 언어 단추의 한국어 링크는 [explicit]로 …/ko를 씀
 */
export function legalPath(app: LegalApp, doc: LegalDocKind, lang: LegalLang = "ko", explicit = false) {
  return `/legal/${app}/${doc}${lang === "ko" && !explicit ? "" : `/${lang}`}`;
}

export function allLegalPages() {
  return (Object.keys(legalApps) as LegalApp[]).flatMap((app) =>
    legalApps[app].docs.flatMap((doc) => legalLangs.map((lang) => ({ app, doc, lang }))),
  );
}
