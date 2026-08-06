import { z } from "zod";

const slug = z.string().trim().min(1).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "영문 소문자, 숫자, 하이픈만 사용할 수 있습니다.");

export const categoryCreateSchema = z.object({
  name: z.string().trim().min(1).max(100),
  slug: slug.max(80),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  runtimeType: z.enum(["web", "static", "python", "java", "sql", "none"]),
  sortOrder: z.number().int().min(-10000).max(10000),
  isPublished: z.boolean(),
});
export const categoryUpdateSchema = categoryCreateSchema;

export const sectionCreateSchema = z.object({
  categoryId: z.number().int().positive(),
  name: z.string().trim().min(1).max(120),
  sortOrder: z.number().int().min(-10000).max(10000),
});
export const sectionUpdateSchema = sectionCreateSchema;

const stringList = z.array(z.string().trim().min(1).max(1000)).max(20);
const runtimeCode = z.string().max(200_000);

export const lessonCreateSchema = z.object({
  sectionId: z.number().int().positive(),
  slug,
  title: z.string().trim().min(1).max(180),
  description: z.string().trim().min(1).max(3000),
  explanation: z.string().trim().min(1).max(50_000),
  details: stringList,
  mistake: z.string().trim().max(10_000),
  practice: z.string().trim().max(10_000),
  points: stringList,
  html: z.string().max(200_000),
  css: z.string().max(200_000),
  javascript: runtimeCode,
  sortOrder: z.number().int().min(-10000).max(10000),
  isPublished: z.boolean(),
});
export const lessonUpdateSchema = lessonCreateSchema.extend({ version: z.number().int().positive() });

export const lessonReportCreateSchema = z.object({
  lessonId: z.number().int().positive(),
  kind: z.enum(["incorrect", "typo", "outdated", "example", "other"]),
  message: z.string().trim().min(10).max(5000),
  email: z.union([z.literal(""), z.email().max(254)]).optional().default(""),
});

export const lessonReportUpdateSchema = z.object({
  status: z.enum(["open", "reviewing", "resolved", "rejected"]),
  adminNote: z.string().trim().max(10_000),
});

export const articleCreateSchema = z.object({
  kind: z.literal("notes"),
  slug,
  title: z.string().trim().min(1).max(220),
  summary: z.string().trim().min(1).max(3000),
  category: z.string().trim().min(1).max(100),
  tags: z.array(z.string().trim().min(1).max(40)).max(12),
  markdown: z.string().trim().min(1).max(500_000),
  minutes: z.number().int().min(1).max(120),
  isFeatured: z.boolean(),
  isPublished: z.boolean(),
});
export const articleUpdateSchema = articleCreateSchema.extend({ version: z.number().int().positive() });
