import { products } from "../_data/products";
import { career, commissionMail, contact, hiringMail, person, principles, services, site } from "../_data/site";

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
      ...product.making.map((note) => `- 만든 이야기 · ${note.title}: ${note.text}`),
      "",
    ]),
    "## 일하는 방식",
    "",
    ...principles.map((item) => `- ${item.title}: ${item.text}`),
    "",
    "## 맡길 수 있는 일",
    "",
    ...services.items.map((item) => `- ${item.title}: ${item.text}`),
    `- 의뢰 메일에 적어 주면 좋은 것: ${contact.questions.join(", ")}`,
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
    `- 프로젝트 의뢰: ${commissionMail}`,
    `- 채용 제안: ${hiringMail}`,
    `- Instagram: ${site.instagram}`,
    `- 웹사이트: ${site.url}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
