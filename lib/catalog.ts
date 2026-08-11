import { createHash } from "node:crypto";
import { unstable_cache } from "next/cache";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import type { Lesson } from "@/data/lessons";
import { formatCss, formatFrameworkCode, formatHtml, formatJavaScript } from "@/lib/code-format";
import { isFrameworkTrack } from "@/lib/framework-tracks";
import type { LessonRuntime } from "@/lib/lesson-runtime";
import { parseStringArray } from "@/lib/database-values";

export type PublicCategory = { id: number; slug: string; name: string; color: string; runtimeType: LessonRuntime };
export type PublicCategoryLessons = { category: PublicCategory; lessons: Lesson[]; revision: string };

export type AdminLesson = Lesson & {
  databaseId: number;
  sectionId: number;
  slug: string;
  sortOrder: number;
  isPublished: boolean;
  version: number;
};

export type AdminSection = { id: number; name: string; sortOrder: number; lessons: AdminLesson[] };
export type AdminCategory = PublicCategory & { sortOrder: number; isPublished: boolean; sections: AdminSection[] };

type CatalogRow = RowDataPacket & {
  category_id: number;
  category_slug: string;
  category_name: string;
  category_color: string;
  category_runtime: LessonRuntime;
  category_order: number;
  category_published: number;
  section_id: number | null;
  section_name: string | null;
  section_order: number | null;
  lesson_id: number | null;
  lesson_slug: string | null;
  lesson_title: string | null;
  description: string | null;
  explanation: string | null;
  details: unknown;
  mistake: string | null;
  practice: string | null;
  points: unknown;
  html_code: string | null;
  css_code: string | null;
  javascript_code: string | null;
  lesson_order: number | null;
  lesson_published: number | null;
  version: number | null;
};

async function queryCatalog(includeDrafts: boolean, categorySlug?: string): Promise<AdminCategory[]> {
  const lessonJoin = includeDrafts
    ? "LEFT JOIN lessons l ON l.section_id = s.id"
    : "LEFT JOIN lessons l ON l.section_id = s.id AND l.is_published = TRUE";
  const conditions = [
    ...(!includeDrafts ? ["c.is_published = TRUE"] : []),
    ...(categorySlug ? ["c.slug = ?"] : []),
  ];
  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const [rows] = await db().query<CatalogRow[]>(
    `SELECT
       c.id category_id, c.slug category_slug, c.name category_name, c.color category_color, c.runtime_type category_runtime,
       c.sort_order category_order, c.is_published category_published,
       s.id section_id, s.name section_name, s.sort_order section_order,
       l.id lesson_id, l.slug lesson_slug, l.title lesson_title, l.description, l.explanation,
       l.details, l.mistake, l.practice, l.points, l.html_code, l.css_code, l.javascript_code,
       l.sort_order lesson_order, l.is_published lesson_published, l.version
     FROM learning_categories c
     LEFT JOIN lesson_sections s ON s.category_id = c.id
     ${lessonJoin}
     ${where}
     ORDER BY c.sort_order, c.id, s.sort_order, s.id, l.sort_order, l.id`,
    categorySlug ? [categorySlug] : [],
  );

  const categories = new Map<number, AdminCategory>();
  const sections = new Map<number, AdminSection>();
  for (const row of rows) {
    let category = categories.get(row.category_id);
    if (!category) {
      category = {
        id: row.category_id,
        slug: row.category_slug,
        name: row.category_name,
        color: row.category_color,
        runtimeType: row.category_runtime,
        sortOrder: row.category_order,
        isPublished: Boolean(row.category_published),
        sections: [],
      };
      categories.set(row.category_id, category);
    }
    if (!row.section_id || !row.section_name) continue;
    let section = sections.get(row.section_id);
    if (!section) {
      section = { id: row.section_id, name: row.section_name, sortOrder: row.section_order ?? 0, lessons: [] };
      sections.set(row.section_id, section);
      category.sections.push(section);
    }
    if (!row.lesson_id || !row.lesson_title || !row.lesson_slug) continue;
    section.lessons.push({
      databaseId: row.lesson_id,
      sectionId: row.section_id,
      id: `${row.category_slug}-${row.lesson_slug}`,
      slug: row.lesson_slug,
      track: row.category_name,
      group: row.section_name,
      title: row.lesson_title,
      description: row.description ?? "",
      explanation: row.explanation ?? "",
      details: parseStringArray(row.details),
      mistake: row.mistake ?? "",
      practice: row.practice ?? "",
      points: parseStringArray(row.points),
      html: formatHtml(row.html_code ?? ""),
      css: formatCss(row.css_code ?? ""),
      javascript: isFrameworkTrack(row.category_name)
        ? formatFrameworkCode(row.category_name, row.javascript_code ?? "")
        : row.category_runtime === "web"
          ? formatJavaScript(row.javascript_code ?? "")
          : (row.javascript_code ?? "").replace(/\r\n?/g, "\n").trim(),
      sortOrder: row.lesson_order ?? 0,
      isPublished: Boolean(row.lesson_published),
      version: row.version ?? 1,
    });
  }
  return [...categories.values()];
}

async function queryPublishedCategories(): Promise<PublicCategory[]> {
  const [rows] = await db().query<(RowDataPacket & {
    id: number;
    slug: string;
    name: string;
    color: string;
    runtime_type: LessonRuntime;
  })[]>(
    `SELECT id, slug, name, color, runtime_type
     FROM learning_categories
     WHERE is_published = TRUE
     ORDER BY sort_order, id`,
  );
  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    color: row.color,
    runtimeType: row.runtime_type,
  }));
}

const cachedPublishedCategories = unstable_cache(
  queryPublishedCategories,
  ["published-learning-categories-v1"],
  { revalidate: 3600, tags: ["learning-catalog"] },
);

const cachedPublishedCategoryLessons = unstable_cache(
  async (slug: string): Promise<PublicCategoryLessons | null> => {
    const [category] = await queryCatalog(false, slug);
    if (!category) return null;
    const publicCategory = (({ id, slug: categorySlug, name, color, runtimeType }) => ({
      id, slug: categorySlug, name, color, runtimeType,
    }))(category);
    const lessons = category.sections.flatMap((section) => section.lessons);
    return {
      category: publicCategory,
      lessons,
      revision: createHash("sha256").update(JSON.stringify({ category: publicCategory, lessons })).digest("base64url").slice(0, 16),
    };
  },
  ["published-learning-category-lessons-v1"],
  { revalidate: 3600, tags: ["learning-catalog"] },
);

export async function getPublishedCategories() {
  return process.env.NODE_ENV === "development" ? queryPublishedCategories() : cachedPublishedCategories();
}

export async function getPublishedCategoryLessons(slug: string) {
  if (process.env.NODE_ENV === "development") {
    const [category] = await queryCatalog(false, slug);
    if (!category) return null;
    const publicCategory = (({ id, slug: categorySlug, name, color, runtimeType }) => ({
      id, slug: categorySlug, name, color, runtimeType,
    }))(category);
    const lessons = category.sections.flatMap((section) => section.lessons);
    return {
      category: publicCategory,
      lessons,
      revision: createHash("sha256").update(JSON.stringify({ category: publicCategory, lessons })).digest("base64url").slice(0, 16),
    };
  }
  return cachedPublishedCategoryLessons(slug);
}

export async function getAdminCatalog() {
  return queryCatalog(true);
}
