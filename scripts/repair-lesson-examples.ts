import { config } from "dotenv";
import mysql, { type ResultSetHeader } from "mysql2/promise";
import { lessons } from "../data/lessons";

const targets = [
  ["HTML", "폼 속성"],
  ["HTML", "input 폼 속성"],
  ["HTML", "웹 API"],
  ["JAVASCRIPT", "데이터 타입"],
  ["JAVASCRIPT", "boolean"],
  ["JAVASCRIPT", "호이스팅"],
] as const;

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

async function main() {
  config({ path: ".env.local", quiet: true });
  config({ path: ".env", quiet: true });

  const connection = await mysql.createConnection({
    host: required("DATABASE_HOST"),
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: required("DATABASE_NAME"),
    user: required("DATABASE_USER"),
    password: required("DATABASE_PASSWORD"),
  });

  let repaired = 0;
  try {
    for (const [track, title] of targets) {
      const lesson = lessons.find((item) => item.track === track && item.title === title);
      if (!lesson) throw new Error(`${track} / ${title} 기본 강좌를 찾지 못했습니다.`);
      new Function(lesson.javascript);

      const [result] = await connection.execute<ResultSetHeader>(
        `UPDATE lessons l
         JOIN lesson_sections s ON s.id = l.section_id
         JOIN learning_categories c ON c.id = s.category_id
         SET l.javascript_code = ?, l.version = l.version + 1
         WHERE (c.slug = ? OR c.name = ?) AND l.title = ?`,
        [lesson.javascript, track.toLowerCase(), track, title],
      );
      repaired += result.affectedRows;
    }
  } finally {
    await connection.end();
  }

  console.log(`문법 오류가 있던 강좌 ${repaired}개를 교정했습니다.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
