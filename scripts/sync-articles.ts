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
    await connection.beginTransaction();
    await connection.execute("DELETE FROM blog_articles");

    for (const [index, article] of noteArticles.entries()) {
      await connection.execute(
        `INSERT INTO blog_articles
         (kind, slug, title, summary, category, tags, markdown_body, reading_minutes,
          is_featured, is_published, published_at)
         VALUES ('notes', ?, ?, ?, ?, ?, ?, ?, ?, TRUE, STR_TO_DATE(?, '%Y.%m.%d'))`,
        [article.code, article.title, article.summary, article.category, JSON.stringify(article.tags),
         toMarkdown(article), article.minutes, index === 0, article.date],
      );
    }

    await connection.commit();
    console.log(`기존 글을 통합 개발 노트 ${noteArticles.length}편으로 교체했습니다.`);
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
