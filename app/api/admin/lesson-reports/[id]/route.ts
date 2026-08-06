import { NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { apiFailure, audit } from "@/lib/admin-api";
import { lessonReportUpdateSchema } from "@/lib/admin-validation";
import { db } from "@/lib/db";
import { assertSameOrigin } from "@/lib/request-security";

export async function PUT(request:NextRequest,{params}:{params:Promise<{id:string}>}) {
  try {
    assertSameOrigin(request);
    const admin=await requireAdminApi();
    const id=Number((await params).id);
    if(!Number.isInteger(id)||id<1) throw new Response("잘못된 제보 번호입니다.",{status:400});
    const input=lessonReportUpdateSchema.parse(await request.json());
    await db().execute(
      `UPDATE lesson_reports SET status=?,admin_note=?,resolved_at=IF(? IN ('resolved','rejected'),NOW(3),NULL) WHERE id=?`,
      [input.status,input.adminNote,input.status,id],
    );
    await audit(request,admin,"update","lesson_report",id,{status:input.status});
    return Response.json({ok:true});
  } catch(error) { return apiFailure(error); }
}
