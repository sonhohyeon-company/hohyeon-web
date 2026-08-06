import type { ResultSetHeader } from "mysql2";
import { NextRequest } from "next/server";
import { getAdminCatalog } from "@/lib/catalog";
import { requireAdminApi } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";
import { categoryCreateSchema } from "@/lib/admin-validation";
import { apiFailure, audit, insertedId } from "@/lib/admin-api";
import { db } from "@/lib/db";

export async function GET() {
  try {
    await requireAdminApi();
    return Response.json({ categories: await getAdminCatalog() });
  } catch (error) {
    return apiFailure(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const admin = await requireAdminApi();
    const input = categoryCreateSchema.parse(await request.json());
    const [result] = await db().execute<ResultSetHeader>(
      "INSERT INTO learning_categories (slug, name, color, runtime_type, sort_order, is_published) VALUES (?, ?, ?, ?, ?, ?)",
      [input.slug, input.name, input.color, input.runtimeType, input.sortOrder, input.isPublished],
    );
    const id = insertedId(result);
    await audit(request, admin, "create", "category", id, { name: input.name, runtimeType: input.runtimeType });
    return Response.json({ id }, { status: 201 });
  } catch (error) {
    return apiFailure(error);
  }
}
