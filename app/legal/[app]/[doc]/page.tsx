import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { site } from "../../../site";
import {
  allLegalPages,
  legalApps,
  legalDocs,
  legalPath,
  loadLegal,
  type LegalApp,
  type LegalDocKind,
} from "../../legal";

type Params = { app: string; doc: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allLegalPages();
}

function resolve(params: Params) {
  const app = params.app as LegalApp;
  const doc = params.doc as LegalDocKind;
  if (!(app in legalApps) || !(doc in legalDocs)) notFound();
  return { app, doc };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { app, doc } = resolve(await params);
  const title = `${legalDocs[doc]} · ${legalApps[app].name}`;
  const description = `${legalApps[app].name} ${legalDocs[doc]}. ${legalApps[app].description}.`;
  return {
    title,
    description,
    alternates: { canonical: legalPath(app, doc) },
    openGraph: { title, description, url: legalPath(app, doc), type: "article" },
    twitter: { card: "summary", title, description },
  };
}

export default async function LegalPage({ params }: { params: Promise<Params> }) {
  const { app, doc } = resolve(await params);
  const blocks = await loadLegal(app, doc);
  const other = (Object.keys(legalDocs) as LegalDocKind[]).filter((kind) => kind !== doc);
  return (
    <main className="shell legal" id="main">
      <header className="legal-header">
        <a className="legal-brand" href="/">
          hohyeon<span>.dev</span>
        </a>
        <p className="legal-app">{legalApps[app].name}</p>
      </header>
      <article className="legal-document" aria-labelledby="legal-title">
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
        <nav aria-label="같은 앱의 다른 문서">
          {other.map((kind) => (
            <a className="text-link" href={legalPath(app, kind)} key={kind}>
              {legalDocs[kind]} <span aria-hidden="true" className="arrow" />
            </a>
          ))}
        </nav>
        <p>
          문의 <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </footer>
    </main>
  );
}
