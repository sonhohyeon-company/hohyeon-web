"use client";

import { FormEvent, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Bold, Code2, Eye, FilePlus2, Heading2, Italic, Link2, List, Quote, Save, Search, Star, Trash2 } from "lucide-react";
import type { Article, ArticleKind } from "@/lib/articles";
import { MarkdownContent } from "@/components/markdown-content";
import { AdminToast } from "@/components/admin-toast";

type Draft = {
  kind: ArticleKind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string;
  markdown: string;
  minutes: number;
  isFeatured: boolean;
  isPublished: boolean;
};

const emptyDraft = (kind: ArticleKind): Draft => ({
  kind, slug: "", title: "", summary: "", category: "", tags: "", markdown: "# 새 글\n\n본문을 작성하세요.",
  minutes: 5, isFeatured: false, isPublished: false,
});

function articleDraft(article: Article): Draft {
  return { ...article, slug: article.code, tags: article.tags.join(", ") };
}

async function articleApi(url: string, method: string, body?: unknown) {
  const response = await fetch(url, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? "요청을 처리하지 못했습니다.");
  return result;
}

export function AdminArticleStudio({ initialArticles }: { initialArticles: Article[] }) {
  const [articles, setArticles] = useState(initialArticles.filter((item) => item.kind === "notes"));
  const [selectedId, setSelectedId] = useState<number | "new">(initialArticles.find((item) => item.kind === "notes")?.id ?? "new");
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const selected = articles.find((article) => article.id === selectedId);
  const filtered = useMemo(() => articles.filter((article) => [article.title, article.category, ...article.tags].join(" ").toLocaleLowerCase("ko").includes(query.trim().toLocaleLowerCase("ko"))), [articles, query]);

  async function refresh(nextId?: number | "new") {
    const result = await articleApi("/api/admin/articles", "GET");
    setArticles(result.articles.filter((item: Article) => item.kind === "notes"));
    if (nextId !== undefined) setSelectedId(nextId);
  }

  async function run(work: () => Promise<void>, success: string) {
    setBusy(true); setMessage(""); setError("");
    try { await work(); setMessage(success); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "요청을 처리하지 못했습니다."); }
    finally { setBusy(false); }
  }

  return <div className="article-admin-workspace">
    <aside className="article-admin-browser">
      <div className="article-admin-browser-head"><div><small>POSTS</small><h1>개발 노트</h1></div><button onClick={() => setSelectedId("new")} title="새 글" aria-label="새 글"><FilePlus2 size={18}/></button></div>
      <div className="article-single-kind"><span>개발 노트</span><b>{articles.length}</b></div>
      <div className="article-admin-search"><Search size={15}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="제목, 분류, 태그 검색"/></div>
      <div className="article-admin-items">
        {filtered.map((article) => <button className={selectedId === article.id ? "active" : ""} key={article.id} onClick={() => setSelectedId(article.id)}>
          <div><span className={article.isPublished ? "published" : "draft"}>{article.isPublished ? "공개" : "임시"}</span>{article.isFeatured && <Star size={12} fill="currentColor"/>}</div>
          <b>{article.title}</b><p>{article.summary}</p><small>{article.category} · {article.date}</small>
        </button>)}
        {filtered.length === 0 && <div className="article-admin-empty">{query ? "검색 결과가 없습니다." : "첫 글을 작성해 보세요."}</div>}
      </div>
      <button className="article-new-button" onClick={() => setSelectedId("new")}><FilePlus2 size={15}/>새 개발 노트</button>
    </aside>
    <main id="admin-main" className="article-admin-editor" tabIndex={-1}>
      {error && <AdminToast key={`error-${error}`} message={error} type="error" onDismiss={() => setError("")}/>} {message && <AdminToast key={`success-${message}`} message={message} type="success" onDismiss={() => setMessage("")}/>} 
      <ArticleEditor
        key={selected?.id ?? "new-notes"}
        article={selected}
        busy={busy}
        onSave={(draft) => run(async () => {
          const input = { ...draft, tags: draft.tags.split(",").map((tag) => tag.trim()).filter(Boolean) };
          if (selected) {
            await articleApi(`/api/admin/articles/${selected.id}`, "PUT", { ...input, version: selected.version });
            await refresh(selected.id);
          } else {
            const result = await articleApi("/api/admin/articles", "POST", input);
            await refresh(result.id);
          }
        }, draft.isPublished ? "저장하고 공개 화면을 갱신했습니다." : "임시 글을 저장했습니다.")}
        onDelete={selected ? () => {
          if (!confirm("이 글을 삭제할까요? 삭제한 글은 복구할 수 없습니다.")) return;
          void run(async () => { await articleApi(`/api/admin/articles/${selected.id}`, "DELETE"); await refresh("new"); }, "글을 삭제했습니다.");
        } : undefined}
      />
    </main>
  </div>;
}

function ArticleEditor({ article, busy, onSave, onDelete }: { article?: Article; busy: boolean; onSave: (draft: Draft) => void; onDelete?: () => void }) {
  const [draft, setDraft] = useState<Draft>(() => article ? articleDraft(article) : emptyDraft("notes"));
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const articleUrl = `/${draft.kind}/${draft.slug}`;

  function update<K extends keyof Draft>(key: K, value: Draft[K]) { setDraft((current) => ({ ...current, [key]: value })); }
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); onSave(draft); }
  function insert(before: string, after = "", placeholder = "텍스트") {
    const textarea = editorRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart; const end = textarea.selectionEnd;
    const selected = draft.markdown.slice(start, end) || placeholder;
    const markdown = `${draft.markdown.slice(0, start)}${before}${selected}${after}${draft.markdown.slice(end)}`;
    update("markdown", markdown);
    requestAnimationFrame(() => { textarea.focus(); textarea.setSelectionRange(start + before.length, start + before.length + selected.length); });
  }

  return <form className="article-editor-form" onSubmit={submit}>
    <header className="article-editor-header">
      <div><small>DEVELOPMENT NOTE</small><span>{article ? "글 편집" : "새 글 작성"}</span></div>
      <div>{article?.isPublished && <Link href={articleUrl} target="_blank"><Eye size={16}/>미리보기</Link>}{onDelete && <button type="button" className="article-delete" onClick={onDelete} disabled={busy}><Trash2 size={16}/></button>}<button className="article-publish" disabled={busy}><Save size={16}/>{draft.isPublished ? "저장·발행" : "임시 저장"}</button></div>
    </header>
    <div className="article-editor-title"><input value={draft.title} onChange={(event) => update("title", event.target.value)} placeholder="제목을 입력하세요" required maxLength={220}/><textarea value={draft.summary} onChange={(event) => update("summary", event.target.value)} placeholder="목록에 표시할 글 요약" rows={2} required maxLength={3000}/></div>
    <div className="article-editor-body">
      <section className="markdown-editor-pane">
        <div className="markdown-toolbar" aria-label="마크다운 도구">
          <button type="button" onClick={() => insert("## ", "", "제목")} title="제목"><Heading2 size={17}/></button>
          <button type="button" onClick={() => insert("**", "**", "굵게")} title="굵게"><Bold size={17}/></button>
          <button type="button" onClick={() => insert("_", "_", "기울임")} title="기울임"><Italic size={17}/></button>
          <button type="button" onClick={() => insert("> ", "", "인용문")} title="인용"><Quote size={17}/></button>
          <button type="button" onClick={() => insert("- ", "", "목록 항목")} title="목록"><List size={17}/></button>
          <button type="button" onClick={() => insert("[", "](https://)", "링크 이름")} title="링크"><Link2 size={17}/></button>
          <button type="button" onClick={() => insert("```\n", "\n```", "코드")} title="코드 블록"><Code2 size={17}/></button>
          <span>{draft.markdown.length.toLocaleString()}자</span>
        </div>
        <textarea ref={editorRef} className="markdown-source" value={draft.markdown} onChange={(event) => update("markdown", event.target.value)} spellCheck={false} required aria-label="마크다운 본문"/>
      </section>
      <section className="markdown-preview-pane"><div className="markdown-preview-label"><Eye size={14}/>미리보기</div><article><h1>{draft.title || "제목 미리보기"}</h1>{draft.summary && <p className="preview-summary">{draft.summary}</p>}<MarkdownContent className="article-markdown" content={draft.markdown}/></article></section>
      <aside className="article-settings">
        <h2>글 설정</h2>
        <label>주소 슬러그<input value={draft.slug} onChange={(event) => update("slug", event.target.value.toLowerCase())} placeholder="nextjs-cache-guide" pattern="[a-z0-9]+(-[a-z0-9]+)*" required/></label>
        <label>분류<input value={draft.category} onChange={(event) => update("category", event.target.value)} placeholder="Next.js" required maxLength={100}/></label>
        <label>태그<input value={draft.tags} onChange={(event) => update("tags", event.target.value)} placeholder="Next.js, 캐시, 운영"/><small>쉼표로 구분, 최대 12개</small></label>
        <label>읽기 시간<div className="article-minute-input"><input type="number" value={draft.minutes} onChange={(event) => update("minutes", Number(event.target.value))} min={1} max={120}/><span>분</span></div></label>
        <label className="article-setting-toggle"><span><b>대표 글</b><small>목록 상단에 강조합니다.</small></span><input type="checkbox" checked={draft.isFeatured} onChange={(event) => update("isFeatured", event.target.checked)}/></label>
        <label className="article-setting-toggle"><span><b>공개 상태</b><small>저장 즉시 사이트에 반영됩니다.</small></span><input type="checkbox" checked={draft.isPublished} onChange={(event) => update("isPublished", event.target.checked)}/></label>
      </aside>
    </div>
  </form>;
}
