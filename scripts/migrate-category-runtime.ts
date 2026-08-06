import path from "node:path";
import { config } from "dotenv";
import mysql, { type RowDataPacket } from "mysql2/promise";

async function main() {
  config({ path: path.resolve(process.cwd(), ".env.setup.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });

  const database = process.env.DATABASE_NAME;
  const user = process.env.DATABASE_ADMIN_USER;
  const password = process.env.DATABASE_ADMIN_PASSWORD;
  if (!database || !user || !password) throw new Error("DB 관리자 환경변수를 확인해주세요.");

  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST ?? "127.0.0.1",
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database,
    user,
    password,
  });
  try {
    const [columns] = await connection.query<(RowDataPacket & { count: number })[]>(
      `SELECT COUNT(*) count FROM information_schema.columns
       WHERE table_schema = ? AND table_name = 'learning_categories' AND column_name = 'runtime_type'`,
      [database],
    );
    if (Number(columns[0]?.count ?? 0) === 0) {
      await connection.query("ALTER TABLE learning_categories ADD COLUMN runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web' AFTER color");
      await connection.query(`UPDATE learning_categories SET runtime_type = CASE
        WHEN LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js') THEN 'static'
        WHEN LOWER(slug) = 'python' OR LOWER(name) IN ('python','파이썬') THEN 'python'
        WHEN LOWER(slug) = 'java' OR LOWER(name) IN ('java','자바') THEN 'java'
        WHEN LOWER(slug) IN ('sql','sqlite') OR LOWER(name) IN ('sql','sqlite','데이터베이스') THEN 'sql'
        WHEN LOWER(slug) IN ('html','css','javascript','js','web') THEN 'web'
        ELSE 'none' END`);
      console.log("카테고리 실습 유형 컬럼과 기존 설정을 추가했습니다.");
    } else {
      await connection.query("ALTER TABLE learning_categories MODIFY runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web'");
      await connection.query("UPDATE learning_categories SET runtime_type = 'static' WHERE LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js')");
      await connection.query("UPDATE learning_categories SET runtime_type = 'sql' WHERE LOWER(slug) IN ('sql','sqlite') OR LOWER(name) IN ('sql','sqlite','데이터베이스')");
      console.log("카테고리 실습 유형에 정적 프레임워크와 SQL을 반영했습니다.");
    }
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
