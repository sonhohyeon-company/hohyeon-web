import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleDetail } from "@/components/article-detail";
import { ScrollTopButton } from "@/components/scroll-top-button";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { getPublishedArticle } from "@/lib/articles";
import { absoluteUrl, isoDate, pageMetadata, SHARE_IMAGE_PATH, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 3600;
type ArticlePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticle("notes", slug);
  if (!article) return pageMetadata({ title: "글을 찾을 수 없습니다", description: "요청한 개발 노트를 찾을 수 없습니다.", path: `/notes/${slug}`, noIndex: true });
  const base = pageMetadata({ title: article.title, description: article.summary, path: `/notes/${article.code}`, type: "article" });
  return {
    ...base,
    keywords: [article.category, ...article.tags],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: isoDate(article.date),
      modifiedTime: isoDate(article.updatedDate),
      authors: [SITE_NAME],
      tags: article.tags,
    },
  };
}

export default async function Page({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getPublishedArticle("notes", slug);
  if (!article) notFound();
  const url = absoluteUrl(`/notes/${article.code}`);
  return <div className="public-shell">
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: article.title,
      description: article.summary,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      datePublished: isoDate(article.date),
      dateModified: isoDate(article.updatedDate),
      inLanguage: "ko-KR",
      isAccessibleForFree: true,
      articleSection: article.category,
      keywords: article.tags.join(", "),
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: absoluteUrl("/icon") } },
      image: absoluteUrl(SHARE_IMAGE_PATH),
    }}/>
    <a className="skip-link" href="#article-main">본문으로 건너뛰기</a>
    <SiteHeader active="notes"/>
    <ArticleDetail article={article}/>
    <ScrollTopButton/>
  </div>;
}
