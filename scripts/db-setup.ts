import { readFile } from "node:fs/promises";
import path from "node:path";
import { config } from "dotenv";
import mysql, { type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { lessons } from "../data/lessons";
import { noteArticles, type Article } from "../data/articles";
import { inferLessonRuntime } from "../lib/lesson-runtime";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

function identifier(value: string, name: string) {
  if (!/^[a-zA-Z0-9_]+$/.test(value)) throw new Error(`${name}에는 영문, 숫자, 밑줄만 사용할 수 있습니다.`);
  return `\`${value}\``;
}

function trackColor(track: string) {
  return ({ CSS: "#2874bd", JAVASCRIPT: "#d2a817", PYTHON: "#3776ab", SQL: "#336791", REACT: "#149eca", VUE: "#42b883", NEXTJS: "#111111", NUXTJS: "#00a155", NESTJS: "#e0234e" } as Record<string, string>)[track] ?? "#e45b3e";
}

async function main() {
  config({ path: path.resolve(process.cwd(), ".env.setup.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env.local"), quiet: true });
  config({ path: path.resolve(process.cwd(), ".env"), quiet: true });

  const host = required("DATABASE_HOST");
  const port = Number(process.env.DATABASE_PORT ?? 3306);
  const databaseName = required("DATABASE_NAME");
  const appUser = required("DATABASE_USER");
  const appPassword = required("DATABASE_PASSWORD");
  const adminUser = required("DATABASE_ADMIN_USER");
  const adminPassword = required("DATABASE_ADMIN_PASSWORD");

  identifier(appUser, "DATABASE_USER");
  const database = identifier(databaseName, "DATABASE_NAME");
  const admin = await mysql.createConnection({ host, port, user: adminUser, password: adminPassword, multipleStatements: true });

  try {
    await admin.query(`CREATE DATABASE IF NOT EXISTS ${database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    const account = `${admin.escape(appUser)}@'%'`;
    await admin.query(`CREATE USER IF NOT EXISTS ${account} IDENTIFIED BY ${admin.escape(appPassword)}`);
    await admin.query(`ALTER USER ${account} IDENTIFIED BY ${admin.escape(appPassword)}`);
    await admin.query(`GRANT SELECT, INSERT, UPDATE, DELETE ON ${database}.* TO ${account}`);
    await admin.query("FLUSH PRIVILEGES");
    await admin.changeUser({ database: databaseName });
    const schema = await readFile(path.resolve(process.cwd(), "database/schema.sql"), "utf8");
    await admin.query(schema);
    const [runtimeColumns] = await admin.query<(RowDataPacket & { count: number })[]>(
      `SELECT COUNT(*) count FROM information_schema.columns
       WHERE table_schema = ? AND table_name = 'learning_categories' AND column_name = 'runtime_type'`,
      [databaseName],
    );
    if (Number(runtimeColumns[0]?.count ?? 0) === 0) {
      await admin.query("ALTER TABLE learning_categories ADD COLUMN runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web' AFTER color");
      await admin.query(`UPDATE learning_categories SET runtime_type = CASE
        WHEN LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js') THEN 'static'
        WHEN LOWER(slug) = 'python' OR LOWER(name) IN ('python','파이썬') THEN 'python'
        WHEN LOWER(slug) = 'java' OR LOWER(name) IN ('java','자바') THEN 'java'
        WHEN LOWER(slug) IN ('sql','sqlite') OR LOWER(name) IN ('sql','sqlite','데이터베이스') THEN 'sql'
        WHEN LOWER(slug) IN ('html','css','javascript','js','web') THEN 'web'
        ELSE 'none' END`);
    }
    await admin.query("ALTER TABLE learning_categories MODIFY runtime_type ENUM('web','static','python','java','sql','none') NOT NULL DEFAULT 'web'");
    await admin.query("UPDATE learning_categories SET runtime_type = 'static' WHERE LOWER(slug) IN ('react','vue','nextjs','nuxtjs','nestjs') OR LOWER(name) IN ('react','vue','nextjs','next.js','nuxtjs','nuxt.js','nestjs','nest.js')");
  } finally {
    await admin.end();
  }

  const connection = await mysql.createConnection({ host, port, database: databaseName, user: appUser, password: appPassword });
  try {
    const [countRows] = await connection.query<(RowDataPacket & { count: number })[]>("SELECT COUNT(*) count FROM lessons");
    if (Number(countRows[0]?.count ?? 0) > 0) {
      console.log("기존 강좌가 있어 초기 데이터 입력을 건너뜁니다.");
    } else {
      await connection.beginTransaction();
      try {
        const tracks = [...new Set(lessons.map((lesson) => lesson.track))];
        let lessonNumber = 0;
        for (const [trackIndex, track] of tracks.entries()) {
          const [categoryResult] = await connection.execute<ResultSetHeader>(
            "INSERT INTO learning_categories (slug, name, color, runtime_type, sort_order, is_published) VALUES (?, ?, ?, ?, ?, TRUE)",
            [track.toLowerCase(), track, trackColor(track), inferLessonRuntime(track), trackIndex],
          );
          const trackLessons = lessons.filter((lesson) => lesson.track === track);
          const groups = [...new Set(trackLessons.map((lesson) => lesson.group))];
          for (const [groupIndex, group] of groups.entries()) {
            const [sectionResult] = await connection.execute<ResultSetHeader>(
              "INSERT INTO lesson_sections (category_id, name, sort_order) VALUES (?, ?, ?)",
              [categoryResult.insertId, group, groupIndex],
            );
            const groupLessons = trackLessons.filter((lesson) => lesson.group === group);
            for (const [index, lesson] of groupLessons.entries()) {
              lessonNumber += 1;
              await connection.execute(
                `INSERT INTO lessons
                 (section_id, slug, title, description, explanation, details, mistake, practice, points,
                  html_code, css_code, javascript_code, sort_order, is_published)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
                [sectionResult.insertId, `lesson-${lessonNumber}`, lesson.title, lesson.description, lesson.explanation,
                 JSON.stringify(lesson.details), lesson.mistake, lesson.practice, JSON.stringify(lesson.points),
                 lesson.html, lesson.css, lesson.javascript, index],
              );
            }
          }
        }
        await connection.commit();
        console.log(`${lessons.length}개 강좌를 MariaDB에 입력했습니다.`);
      } catch (error) {
        await connection.rollback();
        throw error;
      }
    }

    const [articleRows] = await connection.query<(RowDataPacket & { count: number })[]>("SELECT COUNT(*) count FROM blog_articles");
    if (Number(articleRows[0]?.count ?? 0) === 0) {
      const toMarkdown = (article: Article) => article.body.join("\n\n");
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
      console.log("개발 노트 초기 데이터를 MariaDB에 입력했습니다.");
    } else {
      console.log("기존 블로그 글이 있어 초기 데이터 입력을 건너뜁니다.");
    }
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
