import type { Metadata } from "next";
import { allLegalPages } from "../../../legal";
import { LegalDocument, legalMetadata, resolve, type Params } from "../document";

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allLegalPages().filter(({ lang }) => lang === "en");
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { app, doc } = resolve(await params);
  return legalMetadata(app, doc, "en");
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const { app, doc } = resolve(await params);
  return <LegalDocument app={app} doc={doc} lang="en" />;
}
