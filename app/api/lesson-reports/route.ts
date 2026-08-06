import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { NextRequest } from "next/server";
import { lessonReportCreateSchema } from "@/lib/admin-validation";
import { db } from "@/lib/db";
import { assertSameOrigin, requestIpHash } from "@/lib/request-security";

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const input = lessonReportCreateSchema.parse(await request.json());
    const ipHash = requestIpHash(request);
    const [lessonRows] = await db().execute<(RowDataPacket & { id:number })[]>(
      `SELECT l.id FROM lessons l JOIN lesson_sections s ON s.id=l.section_id
       JOIN learning_categories c ON c.id=s.category_id WHERE l.id=? AND l.is_published=TRUE AND c.is_published=TRUE LIMIT 1`,
      [input.lessonId],
    );
    if (!lessonRows[0]) return Response.json({ error:"존재하지 않는 공개 강좌입니다." }, { status:404 });
    const [rateRows] = await db().execute<(RowDataPacket & { count:number })[]>(
      "SELECT COUNT(*) count FROM lesson_reports WHERE ip_hash=? AND created_at >= DATE_SUB(NOW(3), INTERVAL 1 HOUR)",
      [ipHash],
    );
    if (Number(rateRows[0]?.count ?? 0) >= 5) return Response.json({ error:"제보는 한 시간에 5번까지 보낼 수 있습니다." }, { status:429 });
    const [result] = await db().execute<ResultSetHeader>(
      `INSERT INTO lesson_reports (lesson_id,kind,message,email,ip_hash,user_agent) VALUES (?,?,?,?,?,?)`,
      [input.lessonId,input.kind,input.message,input.email || null,ipHash,request.headers.get("user-agent")?.slice(0,500) ?? null],
    );
    return Response.json({ id:result.insertId }, { status:201 });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json({ error:"제보 내용을 확인해주세요." }, { status:400 });
  }
}
