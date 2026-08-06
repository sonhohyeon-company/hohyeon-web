import { requireAdmin } from "@/lib/auth";
import { getAdminCatalog } from "@/lib/catalog";
import { getAdminArticles } from "@/lib/articles";
import { AdminDashboard } from "@/components/admin-dashboard";
import { getAdminLessonReports } from "@/lib/lesson-reports";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [admin, categories, articles, reports] = await Promise.all([requireAdmin(), getAdminCatalog(), getAdminArticles(), getAdminLessonReports()]);
  return <AdminDashboard adminEmail={admin.email} initialCategories={categories} initialArticles={articles} initialReports={reports}/>;
}
