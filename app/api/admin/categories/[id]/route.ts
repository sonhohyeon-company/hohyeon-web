import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { categoryUpdateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, positiveId } from "@/lib/admin-api";
import { db } from "@/lib/db";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    const input = categoryUpdateSchema.parse(await request.json());
    await db().execute(
      "UPDATE learning_categories SET slug = ?, name = ?, color = ?, runtime_type = ?, sort_order = ?, is_published = ? WHERE id = ?",
      [input.slug, input.name, input.color, input.runtimeType, input.sortOrder, input.isPublished, id],
    );
    await audit(request, admin, "update", "category", id, { name: input.name, runtimeType: input.runtimeType });
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}

export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    await db().execute("DELETE FROM learning_categories WHERE id = ?", [id]);
    await audit(request, admin, "delete", "category", id);
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}
