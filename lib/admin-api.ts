import type { ResultSetHeader } from "mysql2";
import type { NextRequest } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { db } from "@/lib/db";
import type { AdminIdentity } from "@/lib/auth";
import { requestIpHash } from "@/lib/request-security";

export async function audit(
  request: NextRequest,
  admin: AdminIdentity,
  action: string,
  entityType: string,
  entityId: number | null,
  metadata: Record<string, unknown> = {},
  scope: "learning" | "articles" = "learning",
) {
  await db().execute(
    "INSERT INTO admin_audit_logs (admin_id, action, entity_type, entity_id, metadata, ip_hash) VALUES (?, ?, ?, ?, ?, ?)",
    [admin.id, action, entityType, entityId, JSON.stringify(metadata), requestIpHash(request)],
  );
  if (scope === "articles") {
    revalidateTag("blog-articles", { expire: 0 });
    revalidatePath("/");
    revalidatePath("/notes");
    revalidatePath("/notes/[slug]", "page");
  } else {
    revalidateTag("learning-catalog", { expire: 0 });
    revalidatePath("/learn");
  }
}

export function apiFailure(error: unknown) {
  if (error instanceof Response) return error;
  if (typeof error === "object" && error && "issues" in error) {
    const issues = (error as { issues?: Array<{ message?: string }> }).issues;
    return Response.json({ error: issues?.[0]?.message ?? "입력값을 확인해주세요." }, { status: 400 });
  }
  const databaseError = error as { code?: string };
  if (databaseError.code === "ER_DUP_ENTRY") return Response.json({ error: "같은 이름이나 주소가 이미 존재합니다." }, { status: 409 });
  if (databaseError.code === "ER_ROW_IS_REFERENCED_2") return Response.json({ error: "연결된 데이터가 있어 삭제할 수 없습니다." }, { status: 409 });
  console.error(error);
  return Response.json({ error: "요청을 처리하지 못했습니다." }, { status: 500 });
}

export function insertedId(result: ResultSetHeader) {
  return Number(result.insertId);
}

export function positiveId(value: string) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new Response("잘못된 식별자입니다.", { status: 400 });
  return id;
}
