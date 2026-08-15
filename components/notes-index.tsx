import { ArrowLeft, ArrowRight, Cat, Clock, Hash } from "lucide-react";
import { IntentPrefetchLink } from "@/components/intent-prefetch-link";
import { NotesReturnRecorder } from "@/components/notes-return-navigation";
import type { ArticleCategoryCount, ArticleSummary } from "@/lib/articles";
import { isoDate } from "@/lib/site";

type NotesIndexProps = {
  categories: ArticleCategoryCount[];
  articles: ArticleSummary[];
  totalArticles: number;
  activeCategory?: string;
  page: number;
  totalPages: number;
};

function notesUrl(page: number, category?: string) {
  const search = new URLSearchParams();
  if (category) search.set("category", category);
  if (page > 1) search.set("page", String(page));
  const query = search.toString();
  return query ? `/notes?${query}` : "/notes";
}

function pageItems(page: number, totalPages: number) {
  const candidates = new Set([1, totalPages, page - 1, page, page + 1]);
  return [...candidates].filter((item) => item > 0 && item <= totalPages).sort((a, b) => a - b);
}

export function NotesIndex({ categories, articles, totalArticles, activeCategory, page, totalPages }: NotesIndexProps) {
  const featured = page === 1 ? articles[0] : undefined;
  const pages = pageItems(page, totalPages);

  return <main id="notes-main" className="notes-page" tabIndex={-1}>
    <NotesReturnRecorder/>
    <section className="notes-heading" aria-labelledby="notes-title"><div><span><Cat aria-hidden="true" size={16}/>고양이와 차곡차곡 모은 기록</span><h1 id="notes-title">개발 노트</h1><p>개발하다 막혔던 순간부터 해결하며 배운 내용까지, 차근차근 편안하게 풀어갑니다.</p></div><div className="notes-count" aria-label={`${totalArticles}개의 기록`}><b aria-hidden="true">{String(totalArticles).padStart(2,"0")}</b><span>개의 기록</span></div></section>
    {featured ? <article className="featured-note" aria-labelledby="featured-title">
      <div className="featured-label">오늘의 추천</div>
      <div className="featured-content"><div className="note-meta"><span>{featured.category}</span><time dateTime={isoDate(featured.date)}>{featured.date}</time><span><Clock aria-hidden="true" size={14}/>{featured.minutes}분</span></div><h2 id="featured-title">{featured.title}</h2><p>{featured.summary}</p><IntentPrefetchLink href={`/notes/${featured.code}`} data-note-detail-link>글 읽기 <ArrowRight aria-hidden="true" size={17}/></IntentPrefetchLink></div>
      <div className="featured-code" aria-hidden="true"><span>rendering.ts</span><code><i>export const</i> strategy = <b>&quot;static&quot;</b>;<br/><i>export const</i> reason = <b>&quot;fast&quot;</b>;</code></div>
    </article> : page === 1 && <div className="article-public-empty">아직 공개된 개발 노트가 없습니다.</div>}
    <section className="notes-browser" aria-label="개발 노트 목록">
      <nav className="notes-categories" aria-label="개발 노트 주제"><b><Hash aria-hidden="true" size={16}/>주제</b><IntentPrefetchLink className={!activeCategory ? "active" : undefined} aria-current={!activeCategory ? "page" : undefined} href="/notes">전체 기록 <span>{categories.reduce((sum, item) => sum + item.count, 0)}</span></IntentPrefetchLink>{categories.map(({ category, count }) => <IntentPrefetchLink className={activeCategory === category ? "active" : undefined} aria-current={activeCategory === category ? "page" : undefined} href={notesUrl(1, category)} key={category}>{category}<span>{count}</span></IntentPrefetchLink>)}</nav>
      <div className="notes-list"><div className="notes-list-title"><h2>{activeCategory ? `${activeCategory} 기록` : "최근 기록"}</h2><span>최신순</span></div>{articles.length > 0 ? <ol>{articles.map((article) => <li key={article.code}><IntentPrefetchLink className="note-row" href={`/notes/${article.code}`} data-note-detail-link><div className="note-date" aria-hidden="true"><b>{article.date.slice(5,7)}.{article.date.slice(8,10)}</b><span>{article.date.slice(0,4)}</span></div><div><div className="note-meta"><span>{article.category}</span><time className="sr-only" dateTime={isoDate(article.date)}>{article.date}</time><span><Clock aria-hidden="true" size={14}/>{article.minutes}분</span></div><h3>{article.title}</h3><p>{article.summary}</p></div><ArrowRight className="note-arrow" aria-hidden="true" size={19}/></IntentPrefetchLink></li>)}</ol> : <p className="article-public-empty">이 조건에 맞는 글이 없습니다.</p>}
        {totalPages > 1 && <nav className="notes-pagination" aria-label="개발 노트 페이지">
          {page > 1 ? <IntentPrefetchLink href={notesUrl(page - 1, activeCategory)} rel="prev" aria-label="이전 페이지"><ArrowLeft aria-hidden="true" size={17}/>이전</IntentPrefetchLink> : <span aria-hidden="true"/>}
          <div>{pages.map((item, index) => <span key={item}>{index > 0 && item - pages[index - 1] > 1 && <i aria-hidden="true">…</i>}<IntentPrefetchLink className={item === page ? "active" : undefined} aria-current={item === page ? "page" : undefined} href={notesUrl(item, activeCategory)} aria-label={`${item}페이지`}>{item}</IntentPrefetchLink></span>)}</div>
          {page < totalPages ? <IntentPrefetchLink href={notesUrl(page + 1, activeCategory)} rel="next" aria-label="다음 페이지">다음<ArrowRight aria-hidden="true" size={17}/></IntentPrefetchLink> : <span aria-hidden="true"/>}
        </nav>}
      </div>
    </section>
  </main>;
}
