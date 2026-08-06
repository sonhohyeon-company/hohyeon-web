import { NextRequest } from "next/server";
import { z } from "zod";
import { authenticate, clearLoginIpFailures, isLoginIpBlocked, issueAdminToken, recordLoginIpFailure } from "@/lib/auth";
import { assertSameOrigin, requestIpHash } from "@/lib/request-security";

const schema = z.object({
  email: z.string().trim().email().max(190),
  password: z.string().min(12).max(128),
});

export async function POST(request: NextRequest) {
  try {
    assertSameOrigin(request);
    const input = schema.parse(await request.json());
    const ipHash = requestIpHash(request);
    if (await isLoginIpBlocked(ipHash)) {
      return Response.json({ error: "로그인 요청이 너무 많습니다. 15분 후 다시 시도해주세요." }, { status: 429, headers: { "cache-control": "no-store" } });
    }
    const result = await authenticate(input.email, input.password);
    if (!result.ok) {
      await recordLoginIpFailure(ipHash);
      const message = result.reason === "locked" ? "잠시 후 다시 시도해주세요." : "이메일 또는 비밀번호가 올바르지 않습니다.";
      return Response.json({ error: message }, { status: 401, headers: { "cache-control": "no-store" } });
    }
    await clearLoginIpFailures(ipHash);
    await issueAdminToken(result.admin, request);
    return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
  } catch (error) {
    if (error instanceof Response) return error;
    if (error instanceof z.ZodError) return Response.json({ error: "이메일과 비밀번호를 확인해주세요." }, { status: 400 });
    console.error(error);
    return Response.json({ error: "로그인 요청을 처리하지 못했습니다." }, { status: 500 });
  }
}
