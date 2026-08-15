import { ArrowRight, BookOpen, FileText, Heart, Sparkles, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { IntentPrefetchLink } from "@/components/intent-prefetch-link";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { getRecentPublishedArticles } from "@/lib/articles";
import { absoluteUrl, pageMetadata, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({ description: SITE_DESCRIPTION, path: "/" });

const paths = [
  { href: "/learn", icon: BookOpen, title: "직접 실행하며 배우기", text: "설명을 읽고 코드를 바꾼 뒤 결과를 바로 확인합니다.", action: "강좌 시작" },
  { href: "/notes", icon: FileText, title: "개발 노트", text: "막혔던 문제를 어떻게 풀었는지, 현장에서 배운 이야기를 편하게 나눕니다.", action: "노트 읽기" },
];

async function HomeLatest() {
  const recent = await getRecentPublishedArticles("notes", 2);
  return <section className="home-latest" aria-labelledby="latest-title">
    <div className="latest-heading"><div><span>새로 도착했어요</span><h2 id="latest-title">최근 학습 기록</h2></div><Link href="/notes" prefetch={true}>전체 개발 노트 <ArrowRight size={16}/></Link></div>
    <div className="latest-grid">
      {recent.map((article) => <IntentPrefetchLink href={`/notes/${article.code}`} key={article.id}><span className="latest-icon"><FileText size={19}/></span><small>개발 노트 · {article.category}</small><h3>{article.title}</h3><p>{article.summary}</p></IntentPrefetchLink>)}
      <Link href="/learn" prefetch={true}><span className="latest-icon"><Terminal size={19}/></span><small>실습 강좌 · HTML</small><h3>첫 번째 웹 페이지 만들기</h3><p>코드를 직접 수정하고 결과를 확인하는 첫 번째 강좌입니다.</p></Link>
    </div>
  </section>;
}

function HomeLatestLoading() {
  return <section className="home-latest home-latest-loading" aria-busy="true" aria-live="polite">
    <span className="sr-only">최근 학습 기록을 불러오는 중입니다.</span>
    <div className="latest-heading" aria-hidden="true"><div><i className="loading-block"/><i className="loading-block"/></div></div>
    <div className="latest-grid" aria-hidden="true">{Array.from({ length: 3 }, (_, index) => <div key={index}><i className="loading-block"/><i className="loading-block"/><i className="loading-block"/></div>)}</div>
  </section>;
}

export default function Home() {
  return <div className="public-shell">
    <StructuredData data={{ "@context": "https://schema.org", "@type": "WebPage", name: `${SITE_NAME} 개발 학습`, url: absoluteUrl("/"), description: SITE_DESCRIPTION, inLanguage: "ko-KR", isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") } }}/>
    <a className="skip-link" href="#home-main">본문으로 건너뛰기</a>
    <SiteHeader active="home"/>
    <main id="home-main" tabIndex={-1}>
      <section className="home-hero">
        <Image src="/mascot-study-hero.webp" alt="노트북 옆에서 두 앞발을 들고 반갑게 인사하는 흰색 고양이 캐릭터" fill priority unoptimized sizes="100vw"/>
        <div className="home-hero-overlay"/>
        <div className="home-hero-copy"><span><Sparkles aria-hidden="true" size={15}/>고양이와 차근차근 시작해요</span><h1>오늘도 한 걸음,<br/>코드랑 친해져요</h1><p>기초 문법부터 실제 문제 해결까지,<br className="desktop-break"/> 직접 바꾸고 실행하며 내 속도로 배워보세요.</p><div className="hero-actions"><Link className="primary-link" href="/learn" prefetch={true}>첫 강좌 시작하기 <ArrowRight size={18}/></Link><Link className="secondary-link" href="/notes" prefetch={true}>개발 노트 구경하기</Link></div></div>
      </section>
      <section className="path-section" aria-labelledby="path-title">
        <div className="section-heading"><span>어디서 시작할까요?</span><h2 id="path-title">오늘 필요한 만큼 골라보세요</h2></div>
        <div className="path-grid">{paths.map(({ href, icon: Icon, title, text, action }) => <Link className="path-item" href={href} prefetch={true} key={href}><Icon aria-hidden="true" size={24}/><h3>{title}</h3><p>{text}</p><span>{action} <ArrowRight aria-hidden="true" size={16}/></span></Link>)}</div>
      </section>
      <section className="mascot-section" aria-labelledby="mascot-title">
        <div className="mascot-copy"><span><Heart aria-hidden="true" size={15}/>오늘의 공부 친구</span><h2 id="mascot-title">어떤 자세여도 괜찮아요</h2><p>앉아서 천천히 읽어도, 엎드려 쉬었다 다시 와도 괜찮습니다. 하나를 제대로 이해했다면 오늘 공부는 충분해요.</p><ul aria-label="학습 방법"><li>짧게 읽기</li><li>직접 실행하기</li><li>편하게 다시 보기</li></ul></div>
        <div className="mascot-art"><Image src="/mascot-poses.webp" alt="앉기, 생각하기, 엎드리기, 걷기, 만세 포즈를 한 흰색 고양이 캐릭터 다섯 마리" width={1536} height={1536} unoptimized sizes="(max-width: 1199px) 100vw, 560px"/><span aria-hidden="true">오늘도 잘하고 있어요</span></div>
      </section>
      <Suspense fallback={<HomeLatestLoading/>}><HomeLatest/></Suspense>
    </main>
    <footer className="site-footer"><strong>hohyeon.dev</strong><span>고양이와 함께, 배우고 해결한 내용을 기록합니다.</span></footer>
  </div>;
}
