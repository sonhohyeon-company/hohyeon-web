import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";

export type LessonReportStatus = "open" | "reviewing" | "resolved" | "rejected";
export type LessonReportKind = "incorrect" | "typo" | "outdated" | "example" | "other";
export type LessonReport = {
  id:number; lessonId:number; lessonTitle:string; categoryName:string; sectionName:string;
  kind:LessonReportKind; message:string; email:string; status:LessonReportStatus; adminNote:string;
  createdAt:string; updatedAt:string;
};

type ReportRow = RowDataPacket & {
  id:number; lesson_id:number; lesson_title:string; category_name:string; section_name:string;
  kind:LessonReportKind; message:string; email:string|null; status:LessonReportStatus; admin_note:string|null;
  created_at:Date; updated_at:Date;
};

export async function getAdminLessonReports(): Promise<LessonReport[]> {
  const [rows] = await db().query<ReportRow[]>(
    `SELECT r.id, r.lesson_id, l.title lesson_title, c.name category_name, s.name section_name,
       r.kind, r.message, r.email, r.status, r.admin_note, r.created_at, r.updated_at
     FROM lesson_reports r
     JOIN lessons l ON l.id = r.lesson_id
     JOIN lesson_sections s ON s.id = l.section_id
     JOIN learning_categories c ON c.id = s.category_id
     ORDER BY FIELD(r.status, 'open', 'reviewing', 'resolved', 'rejected'), r.created_at DESC, r.id DESC`,
  );
  return rows.map((row) => ({
    id:row.id, lessonId:row.lesson_id, lessonTitle:row.lesson_title, categoryName:row.category_name,
    sectionName:row.section_name, kind:row.kind, message:row.message, email:row.email ?? "", status:row.status,
    adminNote:row.admin_note ?? "", createdAt:row.created_at.toISOString(), updatedAt:row.updated_at.toISOString(),
  }));
}
