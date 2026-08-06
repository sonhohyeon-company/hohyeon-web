import path from "node:path";
import { config } from "dotenv";
import mysql from "mysql2/promise";
import { hashPassword } from "../lib/password";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

async function main() {
  config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env"), quiet: true });

  const email = required("ADMIN_EMAIL").toLowerCase();
  const password = required("ADMIN_PASSWORD");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 190) throw new Error("ADMIN_EMAIL 형식이 올바르지 않습니다.");
  if (password.length < 12 || password.length > 128) throw new Error("ADMIN_PASSWORD는 12자 이상, 128자 이하여야 합니다.");

  const connection = await mysql.createConnection({
    host: required("DATABASE_HOST"),
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: required("DATABASE_NAME"),
    user: required("DATABASE_USER"),
    password: required("DATABASE_PASSWORD"),
  });

  try {
    const passwordHash = await hashPassword(password);
    await connection.execute(
      `INSERT INTO admins (email, password_hash)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), token_version = token_version + 1,
         failed_attempts = 0, locked_until = NULL`,
      [email, passwordHash],
    );
    console.log(`${email} 관리자 계정을 생성하거나 비밀번호를 갱신했습니다.`);
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
