import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { NotesIndex } from "@/components/notes-index";
import { ScrollTopButton } from "@/components/scroll-top-button";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { getPublishedArticleCategories, getPublishedArticlePage } from "@/lib/articles";
import { absoluteUrl, pageMetadata, SITE_NAME } from "@/lib/site";

export const dynamic = "force-dynamic";
const PAGE_SIZE = 20;
const description = "웹 개발, Docker, 인프라, Java, Python과 JavaScript 문제를 분석하고 해결한 과정과 설계 판단을 기록한 실무 개발 노트입니다.";

type NotesPageProps = { searchParams: Promise<Record<string, string | string[] | undefined>> };

function single(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function pageNumber(value: string | undefined) {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 1;
}

export async function generateMetadata({ searchParams }: NotesPageProps): Promise<Metadata> {
  const query = await searchParams;
  const category = single(query.category)?.trim();
  const page = pageNumber(single(query.page));
  const suffix = category ? `${category} 개발 노트` : page > 1 ? `개발 노트 ${page}페이지` : "개발 노트";
  const path = !category && page > 1 ? `/notes?page=${page}` : "/notes";
  return pageMetadata({ title: suffix, description, path, noIndex: Boolean(category) });
}

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const query = await searchParams;
  const requestedCategory = single(query.category)?.trim();
  const requestedPage = pageNumber(single(query.page));
  const [categories, articles] = await Promise.all([
    getPublishedArticleCategories("notes"),
    getPublishedArticlePage("notes", requestedCategory, requestedPage, PAGE_SIZE),
  ]);
  const categoryNames = categories.map(({ category }) => category);
  if (requestedCategory && !categoryNames.includes(requestedCategory)) redirect("/notes");
  const activeCategory = requestedCategory || undefined;
  const total = activeCategory
    ? categories.find(({ category }) => category === activeCategory)?.count ?? 0
    : categories.reduce((sum, { count }) => sum + count, 0);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const rawPage = single(query.page);
  if (rawPage && (!/^\d+$/.test(rawPage) || requestedPage > totalPages)) {
    const search = new URLSearchParams();
    if (activeCategory) search.set("category", activeCategory);
    if (totalPages > 1) search.set("page", String(totalPages));
    redirect(search.size ? `/notes?${search}` : "/notes");
  }
  const page = requestedPage;
  return <div className="public-shell">
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: activeCategory ? `${activeCategory} 개발 노트` : `${SITE_NAME} 개발 노트`,
      url: absoluteUrl(page > 1 ? `/notes?page=${page}` : "/notes"),
      description,
      inLanguage: "ko-KR",
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: articles.length,
        itemListElement: articles.map((article, index) => ({ "@type": "ListItem", position: (page - 1) * PAGE_SIZE + index + 1, url: absoluteUrl(`/notes/${article.code}`), name: article.title })),
      },
    }}/>
    <a className="skip-link" href="#notes-main">본문으로 건너뛰기</a>
    <SiteHeader active="notes"/>
    <NotesIndex categories={categories} articles={articles} totalArticles={total} activeCategory={activeCategory} page={page} totalPages={totalPages}/>
    <ScrollTopButton/>
  </div>;
}
