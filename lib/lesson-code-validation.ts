import { parse } from "@babel/parser";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import type { LessonRuntime } from "@/lib/lesson-runtime";
import { isFrameworkTrack } from "@/lib/framework-tracks";

type SectionRuntimeRow = RowDataPacket & { runtime_type: LessonRuntime; category_name: string };

export async function validateLessonRuntimeCode(sectionId: number, source: string) {
  const [rows] = await db().execute<SectionRuntimeRow[]>(
    `SELECT c.runtime_type, c.name category_name
     FROM lesson_sections s
     JOIN learning_categories c ON c.id = s.category_id
     WHERE s.id = ?`,
    [sectionId],
  );
  const runtimeType = rows[0]?.runtime_type;
  if (!runtimeType) throw new Response("존재하지 않는 섹션입니다.", { status: 400 });
  const result = { runtimeType, categoryName: rows[0].category_name };
  if (isFrameworkTrack(rows[0].category_name)) return result;
  if (runtimeType !== "web" || !source.trim()) return result;

  try {
    parse(source, { sourceType: "script" });
  } catch (error) {
    const syntaxError = error as Error & { loc?: { line: number; column: number } };
    const location = syntaxError.loc ? ` (${syntaxError.loc.line}행 ${syntaxError.loc.column + 1}열)` : "";
    throw { issues: [{ message: `JavaScript 문법 오류${location}: ${syntaxError.message}` }] };
  }
  return result;
}
