import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { LearningStudio } from "@/components/learning-studio";
import { getPublishedCategories } from "@/lib/catalog";
import { absoluteUrl, pageMetadata, SITE_NAME } from "@/lib/site";
import { createHash } from "node:crypto";

export const dynamic = "force-dynamic";
const description = "HTML, CSS, JavaScript, Python, Java와 SQL을 설명과 예제로 배우고 브라우저에서 직접 실행해보는 개발 강좌입니다.";
export const metadata = pageMetadata({ title: "배우기", description, path: "/learn" });

export default async function LearnPage() {
  const categories = await getPublishedCategories();
  if (categories.length === 0) return <div className="public-shell"><a className="skip-link" href="#empty-learn-main">본문으로 건너뛰기</a><SiteHeader active="learn"/><main id="empty-learn-main" className="empty-learning-catalog" tabIndex={-1}><h1>등록된 공개 강좌가 없습니다.</h1><p>관리자 화면에서 카테고리와 강좌를 공개해주세요.</p></main></div>;
  const revision = createHash("sha256").update(JSON.stringify(categories)).digest("base64url").slice(0, 16);
  return <>
    <StructuredData data={{
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: `${SITE_NAME} 개발 강좌`,
      url: absoluteUrl("/learn"),
      description,
      inLanguage: "ko-KR",
      educationalLevel: "초급부터 신입 개발자 실무 수준",
      teaches: categories.map((category) => category.name),
      isAccessibleForFree: true,
    }}/>
    <LearningStudio key={revision} categories={categories}/>
  </>;
}
