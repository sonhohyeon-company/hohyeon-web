import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";

export function isLocalRequest(request: NextRequest) {
  return ["localhost", "127.0.0.1", "::1"].includes(request.nextUrl.hostname);
}

export function isSecureRequest(request: NextRequest) {
  const forwardedProtocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  return forwardedProtocol ? forwardedProtocol === "https" : request.nextUrl.protocol === "https:";
}

export function assertSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const expected = process.env.NODE_ENV === "production" && !isLocalRequest(request)
    ? process.env.APP_ORIGIN?.replace(/\/$/, "") ?? request.nextUrl.origin
    : request.nextUrl.origin;
  if (!origin || origin !== expected) {
    throw new Response("허용되지 않은 요청 출처입니다.", { status: 403 });
  }
}

export function requestIpHash(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  const pepper = process.env.AUTH_SECRET ?? "local-only";
  return createHash("sha256").update(`${pepper}:${ip}`).digest("hex");
}
