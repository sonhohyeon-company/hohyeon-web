import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { lessonUpdateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, positiveId } from "@/lib/admin-api";
import { db } from "@/lib/db";
import { validateLessonRuntimeCode } from "@/lib/lesson-code-validation";
import { isFrameworkTrack } from "@/lib/framework-tracks";
import { createFrameworkPreviewFragment } from "@/lib/framework-static-preview";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    const input = lessonUpdateSchema.parse(await request.json());
    const section = await validateLessonRuntimeCode(input.sectionId, input.javascript);
    const previewHtml = isFrameworkTrack(section.categoryName)
      ? input.html.trim() || createFrameworkPreviewFragment(section.categoryName, input.javascript, input.title, input.description)
      : input.html;
    const [result] = await db().execute<ResultSetHeader>(
      `UPDATE lessons SET
       section_id = ?, slug = ?, title = ?, description = ?, explanation = ?, details = ?, mistake = ?,
       practice = ?, points = ?, html_code = ?, css_code = ?, javascript_code = ?, sort_order = ?,
       is_published = ?, version = version + 1
       WHERE id = ? AND version = ?`,
      [input.sectionId, input.slug, input.title, input.description, input.explanation, JSON.stringify(input.details),
       input.mistake, input.practice, JSON.stringify(input.points), previewHtml, input.css, input.javascript,
       input.sortOrder, input.isPublished, id, input.version],
    );
    if (result.affectedRows !== 1) return Response.json({ error: "다른 관리자나 창에서 먼저 수정했습니다. 새로고침 후 다시 시도해주세요." }, { status: 409 });
    await audit(request, admin, "update", "lesson", id, { title: input.title, previousVersion: input.version });
    return Response.json({ ok: true, version: input.version + 1 });
  } catch (error) { return apiFailure(error); }
}

export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    await db().execute("DELETE FROM lessons WHERE id = ?", [id]);
    await audit(request, admin, "delete", "lesson", id);
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}
