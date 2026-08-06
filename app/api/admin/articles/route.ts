import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { articleCreateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, insertedId } from "@/lib/admin-api";
import { getAdminArticles } from "@/lib/articles";
import { transaction } from "@/lib/db";

export async function GET() {
  try {
    await requireAdminApi();
    return Response.json({ articles: await getAdminArticles() });
  } catch (error) { return apiFailure(error); }
}

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const input = articleCreateSchema.parse(await request.json());
    const id = await transaction(async (connection) => {
      if (input.isFeatured) await connection.execute("UPDATE blog_articles SET is_featured = FALSE WHERE kind = ?", [input.kind]);
      const [result] = await connection.execute<ResultSetHeader>(
        `INSERT INTO blog_articles
         (kind, slug, title, summary, category, tags, markdown_body, reading_minutes,
          is_featured, is_published, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, IF(?, UTC_TIMESTAMP(3), NULL))`,
        [input.kind, input.slug, input.title, input.summary, input.category, JSON.stringify(input.tags),
         input.markdown, input.minutes, input.isFeatured, input.isPublished, input.isPublished],
      );
      return insertedId(result);
    });
    await audit(request, admin, "create", "article", id, { title: input.title, kind: input.kind }, "articles");
    return Response.json({ id }, { status: 201 });
  } catch (error) { return apiFailure(error); }
}
