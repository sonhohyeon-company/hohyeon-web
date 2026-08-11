import type { MetadataRoute } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { absoluteUrl, isoDate } from "@/lib/site";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getPublishedArticleIndex("notes");
  const fixed: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/learn"), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/notes"), changeFrequency: "daily", priority: 0.9 },
  ];
  return [
    ...fixed,
    ...articles.map((article) => ({
      url: absoluteUrl(`/notes/${article.code}`),
      lastModified: isoDate(article.updatedDate),
      changeFrequency: "monthly" as const,
      priority: article.isFeatured ? 0.9 : 0.7,
    })),
  ];
}
