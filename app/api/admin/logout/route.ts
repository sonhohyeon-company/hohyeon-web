import { NextRequest } from "next/server";
import { clearAdminToken } from "@/lib/auth";
import { assertSameOrigin } from "@/lib/request-security";

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    await clearAdminToken(request);
    return Response.json({ ok: true });
  } catch (error) {
    return error instanceof Response ? error : Response.json({ error: "로그아웃하지 못했습니다." }, { status: 500 });
  }
}
