import path from "node:path";
import { config } from "dotenv";
import mysql from "mysql2/promise";
import { noteArticles, type Article } from "../data/articles";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

function toMarkdown(article: Article) {
  return article.body.join("\n\n");
}

async function main() {
  config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env"), quiet: true });

  const connection = await mysql.createConnection({
    host: required("DATABASE_HOST"),
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: required("DATABASE_NAME"),
    user: required("DATABASE_USER"),
    password: required("DATABASE_PASSWORD"),
  });

  try {
    const slugs = noteArticles.map((article) => article.code);
    const placeholders = slugs.map(() => "?").join(", ");
    const [rows] = await connection.query<mysql.RowDataPacket[]>(
      `SELECT COUNT(*) AS count FROM blog_articles WHERE kind = 'notes' AND slug IN (${placeholders})`,
      slugs,
    );
    const targetCount = Number(rows[0]?.count ?? 0);

    if (!process.argv.includes("--apply")) {
      console.log(`갱신 대상은 ${targetCount}편입니다. 실제 반영하려면 --apply 옵션을 추가하세요.`);
      return;
    }

    await connection.beginTransaction();
    let updatedCount = 0;
    for (const article of noteArticles) {
      const [result] = await connection.execute<mysql.ResultSetHeader>(
        `UPDATE blog_articles
         SET title = ?, summary = ?, category = ?, tags = ?, markdown_body = ?, reading_minutes = ?,
             updated_at = CURRENT_TIMESTAMP, version = version + 1
         WHERE kind = 'notes' AND slug = ?`,
        [article.title, article.summary, article.category, JSON.stringify(article.tags),
         toMarkdown(article), article.minutes, article.code],
      );
      updatedCount += result.affectedRows;
    }
    await connection.commit();
    console.log(`생성된 개발 노트 ${updatedCount}편을 부드러운 표준어 문체로 갱신했습니다.`);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
