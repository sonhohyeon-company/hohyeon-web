import { unstable_cache } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { parseStringArray } from "@/lib/database-values";

export type ArticleKind = "notes";

export type Article = {
  id: number;
  kind: ArticleKind;
  category: string;
  title: string;
  summary: string;
  date: string;
  updatedDate: string;
  minutes: number;
  code: string;
  tags: string[];
  markdown: string;
  isFeatured: boolean;
  isPublished: boolean;
  version: number;
};

type ArticleRow = RowDataPacket & {
  id: number;
  kind: ArticleKind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: unknown;
  markdown_body: string;
  reading_minutes: number;
  is_featured: number;
  is_published: number;
  published_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
  version: number;
};

function formatDate(value: Date | string | null) {
  const date = value instanceof Date ? value : new Date(value ?? Date.now());
  if (Number.isNaN(date.getTime())) return String(value ?? "").slice(0, 10).replaceAll("-", ".");
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(date).replaceAll("-", ".");
}

function mapArticle(row: ArticleRow): Article {
  return {
    id: Number(row.id),
    kind: row.kind,
    code: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    tags: parseStringArray(row.tags),
    markdown: row.markdown_body,
    minutes: Number(row.reading_minutes),
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    date: formatDate(row.published_at ?? row.created_at),
    updatedDate: formatDate(row.updated_at),
    version: Number(row.version),
  };
}

async function queryArticles(kind?: ArticleKind, includeDrafts = false) {
  const clauses: string[] = [];
  const values: unknown[] = [];
  if (kind) { clauses.push("kind = ?"); values.push(kind); }
  if (!includeDrafts) clauses.push("is_published = TRUE");
  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const [rows] = await db().query<ArticleRow[]>(
    `SELECT id, kind, slug, title, summary, category, tags, markdown_body, reading_minutes,
            is_featured, is_published, published_at, created_at, updated_at, version
     FROM blog_articles ${where}
     ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC`,
    values,
  );
  return rows.map(mapArticle);
}

const cachedPublishedArticles = unstable_cache(
  async (kind: ArticleKind) => queryArticles(kind, false),
  ["published-blog-articles-v1"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

export function getPublishedArticles(kind: ArticleKind) {
  return cachedPublishedArticles(kind);
}

export async function getPublishedArticle(kind: ArticleKind, slug: string) {
  const articles = await getPublishedArticles(kind);
  return articles.find((article) => article.code === slug);
}

export function getAdminArticles() {
  return queryArticles(undefined, true);
}
