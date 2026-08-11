import { unstable_cache } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { parseStringArray } from "@/lib/database-values";

export type ArticleKind = "notes";

export type ArticleSummary = {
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
  isFeatured: boolean;
  isPublished: boolean;
  version: number;
};

export type Article = ArticleSummary & {
  markdown: string;
};

export type ArticleCategoryCount = {
  category: string;
  count: number;
};

type ArticleSummaryRow = RowDataPacket & {
  id: number;
  kind: ArticleKind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: unknown;
  reading_minutes: number;
  is_featured: number;
  is_published: number;
  published_at: Date | string | null;
  created_at: Date | string;
  updated_at: Date | string;
  version: number;
};

type ArticleRow = ArticleSummaryRow & {
  markdown_body: string;
};

type CountRow = RowDataPacket & { count: number | string };
type CategoryCountRow = CountRow & { category: string };

const SUMMARY_COLUMNS = `id, kind, slug, title, summary, category, tags, reading_minutes,
  is_featured, is_published, published_at, created_at, updated_at, version`;
const PUBLIC_ORDER = "is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC";

function formatDate(value: Date | string | null) {
  const date = value instanceof Date ? value : new Date(value ?? Date.now());
  if (Number.isNaN(date.getTime())) return String(value ?? "").slice(0, 10).replaceAll("-", ".");
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(date).replaceAll("-", ".");
}

function mapArticleSummary(row: ArticleSummaryRow): ArticleSummary {
  return {
    id: Number(row.id),
    kind: row.kind,
    code: row.slug,
    title: row.title,
    summary: row.summary,
    category: row.category,
    tags: parseStringArray(row.tags),
    minutes: Number(row.reading_minutes),
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    date: formatDate(row.published_at ?? row.created_at),
    updatedDate: formatDate(row.updated_at),
    version: Number(row.version),
  };
}

function mapArticle(row: ArticleRow): Article {
  return { ...mapArticleSummary(row), markdown: row.markdown_body };
}

async function queryAdminArticles() {
  const [rows] = await db().query<ArticleRow[]>(
    `SELECT ${SUMMARY_COLUMNS}, markdown_body
     FROM blog_articles
     ORDER BY is_featured DESC, COALESCE(published_at, created_at) DESC, id DESC`,
  );
  return rows.map(mapArticle);
}

const cachedPublishedArticleCategories = unstable_cache(
  async (kind: ArticleKind) => {
    const [rows] = await db().query<CategoryCountRow[]>(
      `SELECT category, COUNT(*) AS count
       FROM blog_articles
       WHERE kind = ? AND is_published = TRUE
       GROUP BY category
       ORDER BY MIN(COALESCE(published_at, created_at)) ASC, category ASC`,
      [kind],
    );
    return rows.map((row) => ({ category: row.category, count: Number(row.count) }));
  },
  ["published-blog-article-categories-v2"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

const cachedPublishedArticlePage = unstable_cache(
  async (kind: ArticleKind, category: string, page: number, pageSize: number) => {
    const safePage = Math.max(1, Math.trunc(page));
    const safePageSize = Math.min(100, Math.max(1, Math.trunc(pageSize)));
    const offset = (safePage - 1) * safePageSize;
    const categoryClause = category ? " AND category = ?" : "";
    const values = category ? [kind, category] : [kind];
    const [countRows, rows] = await Promise.all([
      db().query<CountRow[]>(
        `SELECT COUNT(*) AS count
         FROM blog_articles
         WHERE kind = ? AND is_published = TRUE${categoryClause}`,
        values,
      ).then(([result]) => result),
      db().query<ArticleSummaryRow[]>(
        `SELECT ${SUMMARY_COLUMNS}
         FROM blog_articles
         WHERE kind = ? AND is_published = TRUE${categoryClause}
         ORDER BY ${PUBLIC_ORDER}
         LIMIT ${safePageSize} OFFSET ${offset}`,
        values,
      ).then(([result]) => result),
    ]);
    return { articles: rows.map(mapArticleSummary), total: Number(countRows[0]?.count ?? 0) };
  },
  ["published-blog-article-page-v2"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

const cachedRecentPublishedArticles = unstable_cache(
  async (kind: ArticleKind, limit: number) => {
    const safeLimit = Math.min(20, Math.max(1, Math.trunc(limit)));
    const [rows] = await db().query<ArticleSummaryRow[]>(
      `SELECT ${SUMMARY_COLUMNS}
       FROM blog_articles
       WHERE kind = ? AND is_published = TRUE
       ORDER BY ${PUBLIC_ORDER}
       LIMIT ${safeLimit}`,
      [kind],
    );
    return rows.map(mapArticleSummary);
  },
  ["recent-published-blog-articles-v2"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

const cachedPublishedArticleIndex = unstable_cache(
  async (kind: ArticleKind) => {
    const [rows] = await db().query<ArticleSummaryRow[]>(
      `SELECT ${SUMMARY_COLUMNS}
       FROM blog_articles
       WHERE kind = ? AND is_published = TRUE
       ORDER BY ${PUBLIC_ORDER}`,
      [kind],
    );
    return rows.map(mapArticleSummary);
  },
  ["published-blog-article-index-v2"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

const cachedPublishedArticle = unstable_cache(
  async (kind: ArticleKind, slug: string) => {
    const [rows] = await db().query<ArticleRow[]>(
      `SELECT ${SUMMARY_COLUMNS}, markdown_body
       FROM blog_articles
       WHERE kind = ? AND slug = ? AND is_published = TRUE
       LIMIT 1`,
      [kind, slug],
    );
    return rows[0] ? mapArticle(rows[0]) : undefined;
  },
  ["published-blog-article-detail-v2"],
  { revalidate: 3600, tags: ["blog-articles"] },
);

export function getPublishedArticleCategories(kind: ArticleKind) {
  return cachedPublishedArticleCategories(kind);
}

export function getPublishedArticlePage(kind: ArticleKind, category: string | undefined, page: number, pageSize: number) {
  return cachedPublishedArticlePage(kind, category ?? "", page, pageSize);
}

export function getRecentPublishedArticles(kind: ArticleKind, limit: number) {
  return cachedRecentPublishedArticles(kind, limit);
}

export function getPublishedArticleIndex(kind: ArticleKind) {
  return cachedPublishedArticleIndex(kind);
}

export function getPublishedArticle(kind: ArticleKind, slug: string) {
  return cachedPublishedArticle(kind, slug);
}

export function getAdminArticles() {
  return queryAdminArticles();
}
