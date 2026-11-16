import { products } from "../_data/products";
import { career, mailto, person, site } from "../_data/site";
import { shortDate, studio } from "../_data/studio";

export const dynamic = "force-static";

// /llms.txt (llmstxt.org): a plain summary for AI assistants and answer engines,
// written from the same data as the home page so the two never disagree.
export function GET() {
  const lines = [
    `# ${person.name} (${person.nameEn}) · ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${person.name}은 ${person.role}예요. ${person.intro} ${person.since}년부터 웹과 앱을 만들어 왔고, 지금 서비스 셋을 직접 운영해요.`,
    "",
    "## 만든 것",
    "",
    ...products.flatMap((product) => [
      `### [${product.name}](${product.url})`,
      "",
      `${product.summary}.`,
      ...("playUrl" in product ? [`Google Play: ${product.playUrl}`] : []),
      ...("appStoreUrl" in product ? [`App Store: ${product.appStoreUrl}`] : []),
      ...("series" in product ? product.series.map((space) => `- [${space.name}](https://${space.host}): ${space.detail}`) : []),
      ...product.specs.map(([label, value]) => `- ${label}: ${value}`),
      "",
    ]),
    `## 작업 일지 (${studio.period}, ${studio.asOf} 기준)`,
    "",
    ...studio.takes.map((take) => `- ${take.name}: ${take.figure}${take.unit === "출시" ? " 출시" : take.unit} (${take.range})`),
    ...studio.notes.map((note) => `- ${note.title}: ${note.figure}. ${note.text} (${note.tag})`),
    "",
    ...studio.changelog.map((entry) => `- ${shortDate(entry.date)} ${entry.name} ${entry.where}: ${entry.text}`),
    "",
    "## 기술",
    "",
    person.skills.join(", "),
    "",
    "## 경력",
    "",
    ...career.map((item) => `- ${item.period} ${item.company}: ${item.work}`),
    "",
    "## 연락",
    "",
    `- 메일: ${site.email} (외주·협업 의뢰, 채용 제안)`,
    `- 프로젝트 의뢰: ${mailto("[의뢰] ")}`,
    `- 채용 제안: ${mailto("[채용 제안] ")}`,
    `- Instagram: ${site.instagram}`,
    `- 웹사이트: ${site.url}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
