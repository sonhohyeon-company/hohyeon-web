import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "../../../site";
import {
  legalApps,
  legalDocs,
  legalLabels,
  legalLangNames,
  legalLangs,
  legalPath,
  loadLegal,
  type LegalApp,
  type LegalDocKind,
  type LegalLang,
} from "../../legal";

export type Params = { app: string; doc: string };

export function resolve(params: Params) {
  const app = params.app as LegalApp;
  const doc = params.doc as LegalDocKind;
  if (!(app in legalApps) || !(doc in legalDocs)) notFound();
  return { app, doc };
}

export function legalMetadata(app: LegalApp, doc: LegalDocKind, lang: LegalLang): Metadata {
  const title = `${legalDocs[doc][lang]} · ${legalApps[app].name[lang]}`;
  const description = `${legalApps[app].name[lang]} ${legalDocs[doc][lang]}. ${legalApps[app].description[lang]}.`;
  const url = legalPath(app, doc, lang);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { ko: legalPath(app, doc, "ko"), en: legalPath(app, doc, "en") } },
    openGraph: { title, description, url, type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export async function LegalDocument({ app, doc, lang }: { app: LegalApp; doc: LegalDocKind; lang: LegalLang }) {
  const blocks = await loadLegal(app, doc, lang);
  const labels = legalLabels[lang];
  const other = (Object.keys(legalDocs) as LegalDocKind[]).filter((kind) => kind !== doc);
  return (
    <main className="shell legal" id="main" lang={lang}>
      <header className="legal-header">
        <a className="legal-brand" href="/">
          hohyeon<span>.dev</span>
        </a>
        <nav className="legal-lang" aria-label={labels.language}>
          {legalLangs.map((code) => (
            <a
              key={code}
              href={legalPath(app, doc, code, true)}
              hrefLang={code}
              lang={code}
              aria-current={code === lang ? "page" : undefined}
            >
              {legalLangNames[code]}
            </a>
          ))}
        </nav>
      </header>
      <article className="legal-document" aria-labelledby="legal-title">
        <p className="legal-app">{legalApps[app].name[lang]}</p>
        {blocks.map((block, index) => {
          switch (block.kind) {
            case "title":
              return (
                <h1 id="legal-title" key={index}>
                  {block.text}
                </h1>
              );
            case "meta":
              return (
                <p className="legal-meta" key={index}>
                  {block.text}
                </p>
              );
            case "heading":
              return <h2 key={index}>{block.text}</h2>;
            case "subheading":
              return <h3 key={index}>{block.text}</h3>;
            case "list":
              return (
                <ul key={index}>
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              );
            default:
              return <p key={index}>{block.text}</p>;
          }
        })}
      </article>
      <footer className="legal-footer">
        <nav aria-label={labels.otherDocs}>
          {other.map((kind) => (
            <a className="text-link" href={legalPath(app, kind, lang, true)} key={kind}>
              {legalDocs[kind][lang]} <span aria-hidden="true" className="arrow" />
            </a>
          ))}
        </nav>
        <p>
          {labels.contact} <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </footer>
    </main>
  );
}
