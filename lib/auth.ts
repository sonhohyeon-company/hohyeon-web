import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import type { RowDataPacket } from "mysql2";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { isLocalRequest, isSecureRequest } from "@/lib/request-security";

const ADMIN_TOKEN_TTL_SECONDS = 30 * 60;
const ISSUER = process.env.AUTH_ISSUER ?? "hohyeon.dev";
const AUDIENCE = process.env.AUTH_AUDIENCE ?? "hohyeon.dev-admin";

export type AdminIdentity = { id: number; email: string; tokenVersion: number };

type AdminRow = RowDataPacket & {
  id: number;
  email: string;
  password_hash: string;
  token_version: number;
  failed_attempts: number;
  locked_until: Date | null;
};

function tokenSecret() {
  const value = process.env.AUTH_SECRET;
  if (!value || Buffer.byteLength(value, "utf8") < 32) throw new Error("AUTH_SECRET은 32바이트 이상의 임의 문자열이어야 합니다.");
  return new TextEncoder().encode(value);
}

function isLocalHost(host: string | null) {
  const value = host?.toLowerCase() ?? "";
  return value === "localhost" || value.startsWith("localhost:")
    || value === "127.0.0.1" || value.startsWith("127.0.0.1:")
    || value === "[::1]" || value.startsWith("[::1]:");
}

function cookieName(secure: boolean, local: boolean) {
  return process.env.NODE_ENV === "production" && secure && !local ? "__Host-admin_token" : "admin_token";
}

export async function authenticate(emailInput: string, password: string) {
  const email = emailInput.trim().toLowerCase();
  const [rows] = await db().execute<AdminRow[]>(
    "SELECT id, email, password_hash, token_version, failed_attempts, locked_until FROM admins WHERE email = ? LIMIT 1",
    [email],
  );
  const admin = rows[0];
  const dummyHash = "scrypt$131072$8$1$MDAwMDAwMDAwMDAwMDAwMA$Wm9uZUJpWjFuSmVTYll4WEV0cERBZkdySXpyc3ZlZFZUcHNra0Z4Wldtc0UxN0R0Rm5GM0FjMldQcFNMeHZ5NTNreWFZVDFTM1hxdmpKdXB6M1JBTQ";
  const valid = await verifyPassword(password, admin?.password_hash ?? dummyHash);

  if (admin?.locked_until && admin.locked_until.getTime() > Date.now()) {
    return { ok: false as const, reason: "locked" as const };
  }

  if (!admin || !valid) {
    if (admin) {
      await db().execute(
        `UPDATE admins
         SET failed_attempts = failed_attempts + 1,
             locked_until = CASE WHEN failed_attempts + 1 >= 5 THEN DATE_ADD(UTC_TIMESTAMP(3), INTERVAL 15 MINUTE) ELSE NULL END
         WHERE id = ?`,
        [admin.id],
      );
    }
    return { ok: false as const, reason: "invalid" as const };
  }

  await db().execute(
    "UPDATE admins SET failed_attempts = 0, locked_until = NULL, last_login_at = UTC_TIMESTAMP(3) WHERE id = ?",
    [admin.id],
  );
  return { ok: true as const, admin: { id: admin.id, email: admin.email, tokenVersion: admin.token_version } };
}

export async function isLoginIpBlocked(ipHash: string) {
  const [rows] = await db().execute<(RowDataPacket & { blocked: number })[]>(
    "SELECT (blocked_until IS NOT NULL AND blocked_until > UTC_TIMESTAMP(3)) blocked FROM admin_login_attempts WHERE ip_hash = ? LIMIT 1",
    [ipHash],
  );
  return Boolean(rows[0]?.blocked);
}

export async function recordLoginIpFailure(ipHash: string) {
  await db().execute(
    `INSERT INTO admin_login_attempts (ip_hash, attempts, window_started_at) VALUES (?, 1, UTC_TIMESTAMP(3))
     ON DUPLICATE KEY UPDATE
       attempts = IF(window_started_at < DATE_SUB(UTC_TIMESTAMP(3), INTERVAL 15 MINUTE), 1, attempts + 1),
       window_started_at = IF(window_started_at < DATE_SUB(UTC_TIMESTAMP(3), INTERVAL 15 MINUTE), UTC_TIMESTAMP(3), window_started_at),
       blocked_until = IF(attempts >= 20, DATE_ADD(UTC_TIMESTAMP(3), INTERVAL 15 MINUTE), blocked_until)`,
    [ipHash],
  );
}

export async function clearLoginIpFailures(ipHash: string) {
  await db().execute("DELETE FROM admin_login_attempts WHERE ip_hash = ?", [ipHash]);
}

export async function issueAdminToken(admin: AdminIdentity, request: NextRequest) {
  const token = await new SignJWT({ email: admin.email, tokenVersion: admin.tokenVersion, role: "admin" })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(String(admin.id))
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setJti(crypto.randomUUID())
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_TOKEN_TTL_SECONDS}s`)
    .sign(tokenSecret());

  const secure = isSecureRequest(request);
  const local = isLocalRequest(request);
  const store = await cookies();
  store.set(cookieName(secure, local), token, {
    httpOnly: true,
    secure,
    sameSite: "strict",
    path: "/",
    maxAge: ADMIN_TOKEN_TTL_SECONDS,
  });
}

export async function clearAdminToken(request: NextRequest) {
  const secure = isSecureRequest(request);
  const local = isLocalRequest(request);
  const store = await cookies();
  store.set(cookieName(secure, local), "", {
    httpOnly: true,
    secure,
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdmin(): Promise<AdminIdentity | null> {
  try {
    const host = (await headers()).get("host");
    const local = isLocalHost(host);
    const token = (await cookies()).get(cookieName(process.env.NODE_ENV === "production", local))?.value;
    if (!token) return null;
    const { payload } = await jwtVerify(token, tokenSecret(), {
      issuer: ISSUER, audience: AUDIENCE, algorithms: ["HS256"], clockTolerance: 5,
    });
    if (payload.role !== "admin" || !payload.sub || typeof payload.email !== "string" || typeof payload.tokenVersion !== "number") return null;

    const [rows] = await db().execute<(RowDataPacket & { id: number; email: string; token_version: number })[]>(
      "SELECT id, email, token_version FROM admins WHERE id = ? LIMIT 1",
      [Number(payload.sub)],
    );
    const admin = rows[0];
    if (!admin || admin.token_version !== payload.tokenVersion) return null;
    return { id: admin.id, email: admin.email, tokenVersion: admin.token_version };
  } catch {
    return null;
  }
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function requireAdminApi() {
  const admin = await getAdmin();
  if (!admin) throw new Response("인증이 필요합니다.", { status: 401 });
  return admin;
}
