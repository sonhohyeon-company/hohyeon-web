import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { articleUpdateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, positiveId } from "@/lib/admin-api";
import { db, transaction } from "@/lib/db";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    const input = articleUpdateSchema.parse(await request.json());
    const changed = await transaction(async (connection) => {
      if (input.isFeatured) await connection.execute("UPDATE blog_articles SET is_featured = FALSE WHERE kind = ? AND id <> ?", [input.kind, id]);
      const [result] = await connection.execute<ResultSetHeader>(
        `UPDATE blog_articles SET kind = ?, slug = ?, title = ?, summary = ?, category = ?, tags = ?,
         markdown_body = ?, reading_minutes = ?, is_featured = ?, is_published = ?,
         published_at = CASE WHEN ? AND published_at IS NULL THEN UTC_TIMESTAMP(3) ELSE published_at END,
         version = version + 1
         WHERE id = ? AND version = ?`,
        [input.kind, input.slug, input.title, input.summary, input.category, JSON.stringify(input.tags),
         input.markdown, input.minutes, input.isFeatured, input.isPublished, input.isPublished, id, input.version],
      );
      return result.affectedRows;
    });
    if (changed !== 1) return Response.json({ error: "다른 창에서 먼저 수정했습니다. 새로고침 후 다시 시도해주세요." }, { status: 409 });
    await audit(request, admin, "update", "article", id, { title: input.title, kind: input.kind, previousVersion: input.version }, "articles");
    return Response.json({ ok: true, version: input.version + 1 });
  } catch (error) { return apiFailure(error); }
}

export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    await db().execute("DELETE FROM blog_articles WHERE id = ?", [id]);
    await audit(request, admin, "delete", "article", id, {}, "articles");
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}
