import type { Metadata } from "next";
import { allLegalPages } from "../../../legal";
import { LegalDocument, legalMetadata, resolve, type Params } from "../document";

// 한국어 명시 주소(…/ko): 대표 주소는 브라우저 언어에 따라 영어로 보내질 수 있어, 언어 단추로 고른 한국어는 여기로
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allLegalPages().filter(({ lang }) => lang === "ko");
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { app, doc } = resolve(await params);
  return legalMetadata(app, doc, "ko");
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const { app, doc } = resolve(await params);
  return <LegalDocument app={app} doc={doc} lang="ko" />;
}
