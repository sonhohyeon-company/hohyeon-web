import { getAdminLessonReports } from "@/lib/lesson-reports";
import { requireAdminApi } from "@/lib/auth";
import { apiFailure } from "@/lib/admin-api";

export async function GET() {
  try { await requireAdminApi(); return Response.json({ reports:await getAdminLessonReports() }); }
  catch (error) { return apiFailure(error); }
}
