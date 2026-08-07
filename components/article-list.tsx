import { ArrowRight, Clock, Hash } from "lucide-react";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export function ArticleList({ title, description, articles, section }: { title: string; description: string; articles: Article[]; section: "troubleshooting" | "notes" }) {
  if (section === "troubleshooting") {
    const [featured] = articles;
    const categories = [...new Set(articles.map((article) => article.category))];
    return <main className="notes-page">
      <section className="notes-heading"><div><span>ERROR PLAYBOOK</span><h1>{title}</h1><p>{description}</p></div><div className="notes-count"><b>{String(articles.length).padStart(2, "0")}</b><span>개의 해결 기록</span></div></section>
      {featured ? <section className="featured-note">
        <div className="featured-label">최근 해결</div>
        <div className="featured-content"><div className="note-meta"><span>{featured.category}</span><span>{featured.date}</span><span><Clock size={14}/>{featured.minutes}분</span></div><h2>{featured.title}</h2><p>{featured.summary}</p><Link href={`/${section}/${featured.code}`}>해결 과정 보기 <ArrowRight size={17}/></Link></div>
        <div className="featured-code" aria-hidden="true"><span>checklist.sh</span><code><i>read</i> error<br/><i>trace</i> cause<br/><i>fix</i> safely</code></div>
      </section> : <div className="article-public-empty">아직 공개된 오류 해결 글이 없습니다.</div>}
      <section className="notes-browser">
        <aside><b><Hash size={16}/>분류</b><Link className="active" href="/troubleshooting">전체 글 <span>{articles.length}</span></Link>{categories.map((category) => <Link href="/troubleshooting" key={category}>{category}<span>{articles.filter((article) => article.category === category).length}</span></Link>)}</aside>
        <div className="notes-list"><div className="notes-list-title"><h2>해결 기록</h2><span>문제별 정리</span></div>{articles.map((article) => <Link className="note-row" href={`/${section}/${article.code}`} key={article.code}><div className="note-date"><b>{article.date.slice(5,7)}.{article.date.slice(8,10)}</b><span>{article.date.slice(0,4)}</span></div><div><div className="note-meta"><span>{article.category}</span><span><Clock size={14}/>{article.minutes}분</span></div><h3>{article.title}</h3><p>{article.summary}</p></div><ArrowRight className="note-arrow" size={19}/></Link>)}</div>
      </section>
    </main>;
  }

  return <>
    <SiteIntro title={title} description={description}/>
    <div className="article-layout">
      <aside className="article-filter" aria-label="글 분류">
        <b>분류</b><button className="active">전체 글</button><button>JavaScript</button><button>Java</button><button>Python</button><button>서버·배포</button>
      </aside>
      <main className="article-list">
        {articles.map((article) => <article className="article-row" key={article.title}>
          <div className="article-meta"><span>{article.category}</span><span>{article.date}</span><span><Clock size={14}/>{article.minutes}분</span></div>
          <h2><Link href={`/${section}/${article.code}`}>{article.title}</Link></h2>
          <p>{article.summary}</p>
          <Link className="read-link" href={`/${section}/${article.code}`}>읽어보기 <ArrowRight size={15}/></Link>
        </article>)}
      </main>
    </div>
  </>;
}

function SiteIntro({ title, description }: { title: string; description: string }) {
  return <div className="page-intro"><span>HOHYEON.DEV</span><h1>{title}</h1><p>{description}</p></div>;
}
