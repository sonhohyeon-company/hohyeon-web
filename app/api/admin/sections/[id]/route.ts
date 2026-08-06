import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { sectionUpdateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, positiveId } from "@/lib/admin-api";
import { db } from "@/lib/db";

type Context = { params: Promise<{ id: string }> };

export async function PUT(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    const input = sectionUpdateSchema.parse(await request.json());
    await db().execute("UPDATE lesson_sections SET category_id = ?, name = ?, sort_order = ? WHERE id = ?", [input.categoryId, input.name, input.sortOrder, id]);
    await audit(request, admin, "update", "section", id, { name: input.name });
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}

export async function DELETE(request: NextRequest, { params }: Context) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const id = positiveId((await params).id);
    await db().execute("DELETE FROM lesson_sections WHERE id = ?", [id]);
    await audit(request, admin, "delete", "section", id);
    return Response.json({ ok: true });
  } catch (error) { return apiFailure(error); }
}
