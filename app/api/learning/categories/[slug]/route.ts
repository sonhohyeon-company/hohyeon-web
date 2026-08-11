import { getPublishedCategoryLessons } from "@/lib/catalog";

const categorySlugPattern = /^[a-z0-9가-힣]+(?:-[a-z0-9가-힣]+)*$/;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!categorySlugPattern.test(slug)) {
    return Response.json({ message: "올바른 강좌 주소가 아닙니다." }, { status: 400 });
  }

  const result = await getPublishedCategoryLessons(slug);
  if (!result) {
    return Response.json({ message: "공개된 강좌를 찾지 못했습니다." }, { status: 404 });
  }

  return Response.json(result, {
    headers: { "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=60" },
  });
}
