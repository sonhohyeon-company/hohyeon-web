import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { lessonCreateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, insertedId } from "@/lib/admin-api";
import { db } from "@/lib/db";
import { validateLessonRuntimeCode } from "@/lib/lesson-code-validation";
import { isFrameworkTrack } from "@/lib/framework-tracks";
import { createFrameworkPreviewFragment } from "@/lib/framework-static-preview";

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const input = lessonCreateSchema.parse(await request.json());
    const section = await validateLessonRuntimeCode(input.sectionId, input.javascript);
    const previewHtml = isFrameworkTrack(section.categoryName)
      ? input.html.trim() || createFrameworkPreviewFragment(section.categoryName, input.javascript, input.title, input.description)
      : input.html;
    const [result] = await db().execute<ResultSetHeader>(
      `INSERT INTO lessons
       (section_id, slug, title, description, explanation, details, mistake, practice, points,
        html_code, css_code, javascript_code, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [input.sectionId, input.slug, input.title, input.description, input.explanation, JSON.stringify(input.details),
       input.mistake, input.practice, JSON.stringify(input.points), previewHtml, input.css, input.javascript,
       input.sortOrder, input.isPublished],
    );
    const id = insertedId(result);
    await audit(request, admin, "create", "lesson", id, { title: input.title, sectionId: input.sectionId });
    return Response.json({ id }, { status: 201 });
  } catch (error) { return apiFailure(error); }
}
