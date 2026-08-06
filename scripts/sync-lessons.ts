import { createHash } from "node:crypto";
import { config } from "dotenv";
import mysql, { type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { lessons, movedHtmlLessonTitles } from "../data/lessons";
import { inferLessonRuntime } from "../lib/lesson-runtime";

function required(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`${name} 환경변수가 필요합니다.`);
  return value;
}

function seededSlug(track: string, group: string, title: string) {
  const hash = createHash("sha256").update(`${track}/${group}/${title}`).digest("hex").slice(0, 12);
  return `seed-${hash}`;
}

function trackColor(track: string) {
  return ({ CSS: "#2874bd", JAVASCRIPT: "#d2a817", PYTHON: "#3776ab", SQL: "#336791", REACT: "#149eca", VUE: "#42b883", NEXTJS: "#111111", NUXTJS: "#00a155", NESTJS: "#e0234e" } as Record<string, string>)[track] ?? "#e45b3e";
}

const previousTitleByCurrent = new Map<string, string>([
  ["JAVA/switch 문과 fall-through", "switch 표현식"],
  ["JAVA/불변 값 객체와 enum", "record와 enum"],
  ["JAVA/Thread와 join", "가상 스레드"],
  ["JAVA/패키지와 빌드 생명주기", "패키지와 빌드 도구"],
  ["PYTHON/CLI 인수와 핵심 로직 분리", "패키징·설정·CLI 경계"],
  ["JAVA/트랜잭션 경계와 롤백", "JDBC와 트랜잭션 경계"],
  ["JAVA/단위 테스트와 경계값", "빌드·테스트·품질 게이트"],
  ["SQL/사용자 입력을 데이터로 처리하기", "SQL 인젝션과 파라미터 바인딩"],
  ["SQL/동시성 안전한 조건부 UPDATE", "동시성·잠금·격리 수준"],
]);

export async function syncLessons() {
  config({ path: ".env.local", quiet: true });
  config({ path: ".env", quiet: true });

  const connection = await mysql.createConnection({
    host: required("DATABASE_HOST"),
    port: Number(process.env.DATABASE_PORT ?? 3306),
    database: required("DATABASE_NAME"),
    user: required("DATABASE_USER"),
    password: required("DATABASE_PASSWORD"),
  });

  let inserted = 0;
  let updated = 0;
  await connection.beginTransaction();
  try {
    const tracks = [...new Set(lessons.map((lesson) => lesson.track))];
    for (const [trackOrder, track] of tracks.entries()) {
      const slug = track.toLowerCase();
      const [categoryRows] = await connection.execute<(RowDataPacket & { id: number })[]>(
        "SELECT id FROM learning_categories WHERE slug = ? LIMIT 1",
        [slug],
      );
      let categoryId = categoryRows[0]?.id;
      if (!categoryId) {
        const [result] = await connection.execute<ResultSetHeader>(
          "INSERT INTO learning_categories (slug, name, color, runtime_type, sort_order, is_published) VALUES (?, ?, ?, ?, ?, TRUE)",
          [slug, track, trackColor(track), inferLessonRuntime(track), trackOrder],
        );
        categoryId = result.insertId;
      } else {
        await connection.execute("UPDATE learning_categories SET runtime_type = ? WHERE id = ?", [inferLessonRuntime(track), categoryId]);
      }

      const trackLessons = lessons.filter((lesson) => lesson.track === track);
      const groups = [...new Set(trackLessons.map((lesson) => lesson.group))];
      for (const [groupOrder, group] of groups.entries()) {
        const [sectionRows] = await connection.execute<(RowDataPacket & { id: number })[]>(
          "SELECT id FROM lesson_sections WHERE category_id = ? AND name = ? LIMIT 1",
          [categoryId, group],
        );
        let sectionId = sectionRows[0]?.id;
        if (!sectionId) {
          const [result] = await connection.execute<ResultSetHeader>(
            "INSERT INTO lesson_sections (category_id, name, sort_order) VALUES (?, ?, ?)",
            [categoryId, group, groupOrder],
          );
          sectionId = result.insertId;
        } else {
          await connection.execute("UPDATE lesson_sections SET sort_order = ? WHERE id = ?", [groupOrder, sectionId]);
        }

        const groupLessons = trackLessons.filter((lesson) => lesson.group === group);
        for (const [lessonOrder, lesson] of groupLessons.entries()) {
          const values = [lesson.description, lesson.explanation, JSON.stringify(lesson.details), lesson.mistake,
            lesson.practice, JSON.stringify(lesson.points), lesson.html, lesson.css, lesson.javascript, lessonOrder];
          const [lessonRows] = await connection.execute<(RowDataPacket & { id: number })[]>(
            "SELECT id FROM lessons WHERE section_id = ? AND title = ? LIMIT 1",
            [sectionId, lesson.title],
          );
          let lessonId = lessonRows[0]?.id;
          const previousTitle = previousTitleByCurrent.get(`${track}/${lesson.title}`);
          let renamedLesson = false;
          if (!lessonId && previousTitle) {
            const [previousRows] = await connection.execute<(RowDataPacket & { id: number })[]>(
              "SELECT id FROM lessons WHERE section_id = ? AND title = ? LIMIT 1",
              [sectionId, previousTitle],
            );
            lessonId = previousRows[0]?.id;
            renamedLesson = Boolean(lessonId);
          }
          let movedFromHtml = false;
          if (!lessonId && track === "JAVASCRIPT" && movedHtmlLessonTitles.includes(lesson.title as typeof movedHtmlLessonTitles[number])) {
            const [oldRows] = await connection.execute<(RowDataPacket & { id: number })[]>(
              `SELECT l.id FROM lessons l
               JOIN lesson_sections s ON s.id = l.section_id
               JOIN learning_categories c ON c.id = s.category_id
               WHERE c.slug = 'html' AND l.title = ? LIMIT 1`,
              [lesson.title],
            );
            lessonId = oldRows[0]?.id;
            movedFromHtml = Boolean(lessonId);
          }
          if (lessonId) {
            if (movedFromHtml) {
              await connection.execute(
                `UPDATE lessons SET section_id = ?, slug = ?, title = ?, description = ?, explanation = ?, details = ?, mistake = ?,
                 practice = ?, points = ?, html_code = ?, css_code = ?, javascript_code = ?, sort_order = ?,
                 version = version + 1 WHERE id = ?`,
                [sectionId, seededSlug(track, group, lesson.title), lesson.title, ...values, lessonId],
              );
            } else if (renamedLesson) {
              await connection.execute(
                `UPDATE lessons SET slug = ?, title = ?, description = ?, explanation = ?, details = ?, mistake = ?,
                 practice = ?, points = ?, html_code = ?, css_code = ?, javascript_code = ?, sort_order = ?,
                 version = version + 1 WHERE id = ?`,
                [seededSlug(track, group, lesson.title), lesson.title, ...values, lessonId],
              );
            } else {
              await connection.execute(
                `UPDATE lessons SET description = ?, explanation = ?, details = ?, mistake = ?, practice = ?, points = ?,
                 html_code = ?, css_code = ?, javascript_code = ?, sort_order = ?, version = version + 1 WHERE id = ?`,
                [...values, lessonId],
              );
            }
            updated += 1;
          } else {
            await connection.execute(
              `INSERT INTO lessons
               (section_id, slug, title, description, explanation, details, mistake, practice, points,
                html_code, css_code, javascript_code, sort_order, is_published)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
              [sectionId, seededSlug(track, group, lesson.title), lesson.title, ...values],
            );
            inserted += 1;
          }
        }
      }
    }
    await connection.commit();
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }

  console.log(`강좌 동기화 완료: ${updated}개 수정, ${inserted}개 추가, 총 ${lessons.length}개`);
}

if (process.argv[1]?.endsWith("scripts/sync-lessons.ts")) {
  syncLessons().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
