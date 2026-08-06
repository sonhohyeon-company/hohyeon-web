import { ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";
import type { Article } from "@/lib/articles";
import { MarkdownContent } from "@/components/markdown-content";
import { isoDate } from "@/lib/site";

export function ArticleDetail({
  article,
}: {
  article: Article;
}) {
  return (
    <main id="article-main" className="article-detail" tabIndex={-1}>
      <Link className="back-link" href="/notes" aria-label="개발 노트 목록으로 돌아가기">
        <ArrowLeft aria-hidden="true" size={16} />
        목록으로
      </Link>
      <article>
        <div className="article-detail-meta">
          <span>{article.category}</span>
          <time dateTime={isoDate(article.date)}>{article.date}</time>
          <span>
            <Clock aria-hidden="true" size={14} />
            {article.minutes}분
          </span>
        </div>
        <h1>{article.title}</h1>
        <p className="article-lead">{article.summary}</p>
        {article.tags.length > 0 && <ul className="article-tags" aria-label="글 태그">{article.tags.map((tag) => <li key={tag}>#{tag}</li>)}</ul>}
        <MarkdownContent className="article-body article-markdown" content={article.markdown}/>
      </article>
    </main>
  );
}
