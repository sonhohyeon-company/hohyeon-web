import { ArrowRight, BookOpen, FileText, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { getPublishedArticles } from "@/lib/articles";
import { absoluteUrl, pageMetadata, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

const paths = [
  { href: "/learn", icon: BookOpen, title: "직접 실행하며 배우기", text: "설명을 읽고 코드를 바꾼 뒤 결과를 바로 확인합니다.", action: "강좌 시작" },
  { href: "/notes", icon: FileText, title: "개발 노트", text: "막혔던 문제를 어떻게 풀었는지, 현장에서 배운 이야기를 편하게 나눕니다.", action: "노트 읽기" },
];

export default async function Home() {
  const notes = await getPublishedArticles("notes");
  const recent = notes.slice(0, 2);
  return <div className="public-shell">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", name: `${SITE_NAME} 개발 학습`, url: absoluteUrl("/"), description: SITE_DESCRIPTION, inLanguage: "ko-KR", isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") } }}/>
    <a className="skip-link" href="#home-main">본문으로 건너뛰기</a>
    <SiteHeader active="home"/>
    <main id="home-main" tabIndex={-1}>
      <section className="home-hero">
        <Image src="/study-workspace.png" alt="노트북과 개발 노트가 놓인 학습 공간" fill priority sizes="100vw"/>
        <div className="home-hero-overlay"/>
        <div className="home-hero-copy"><span>LEARN · SOLVE · RECORD</span><h1>코드를 직접<br/>실행하며 배웁니다</h1><p>기초 문법부터 실제 문제 해결까지,<br className="desktop-break"/> 읽는 데서 끝나지 않는 개발 학습 공간입니다.</p><div className="hero-actions"><Link className="primary-link" href="/learn">첫 강좌 시작하기 <ArrowRight size={18}/></Link><Link className="secondary-link" href="/notes">개발 노트 읽기</Link></div></div>
      </section>
      <section className="path-section" aria-labelledby="path-title">
        <div className="section-heading"><span>어디서 시작할까요?</span><h2 id="path-title">필요한 방식으로 살펴보세요</h2></div>
        <div className="path-grid">{paths.map(({ href, icon: Icon, title, text, action }) => <Link className="path-item" href={href} key={href}><Icon aria-hidden="true" size={24}/><h3>{title}</h3><p>{text}</p><span>{action} <ArrowRight aria-hidden="true" size={16}/></span></Link>)}</div>
      </section>
      <section className="home-latest" aria-labelledby="latest-title">
        <div className="latest-heading"><div><span>RECENTLY UPDATED</span><h2 id="latest-title">새로 올라온 내용</h2></div><Link href="/notes">전체 개발 노트 <ArrowRight size={16}/></Link></div>
        <div className="latest-grid">
          {recent.map((article) => <Link href={`/notes/${article.code}`} key={article.id}><span className="latest-icon"><FileText size={19}/></span><small>개발 노트 · {article.category}</small><h3>{article.title}</h3><p>{article.summary}</p></Link>)}
          <Link href="/learn"><span className="latest-icon"><Terminal size={19}/></span><small>실습 강좌 · HTML</small><h3>첫 번째 웹 페이지 만들기</h3><p>코드를 직접 수정하고 결과를 확인하는 첫 번째 강좌입니다.</p></Link>
        </div>
      </section>
    </main>
    <footer className="site-footer"><strong>hohyeon.dev</strong><span>배우고 해결한 내용을 기록합니다.</span></footer>
  </div>;
}
