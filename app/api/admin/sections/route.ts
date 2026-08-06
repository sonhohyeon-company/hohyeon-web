import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { sectionCreateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, insertedId } from "@/lib/admin-api";
import { db } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const input = sectionCreateSchema.parse(await request.json());
    const [result] = await db().execute<ResultSetHeader>(
      "INSERT INTO lesson_sections (category_id, name, sort_order) VALUES (?, ?, ?)",
      [input.categoryId, input.name, input.sortOrder],
    );
    const id = insertedId(result);
    await audit(request, admin, "create", "section", id, { name: input.name, categoryId: input.categoryId });
    return Response.json({ id }, { status: 201 });
  } catch (error) { return apiFailure(error); }
}
