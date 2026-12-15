import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parse } from "parse5";

// Legal pages are served to the apps' web views; run against the built site like site.test.mjs.
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
// [app, doc, lang, title, articles]: Korean at /legal/<app>/<doc> (canonical) and /legal/<app>/<doc>/ko, English at /legal/<app>/<doc>/en.
// articles is the least number of headings the document must render (10 unless given).
const pages = [
  ["all-in-one-community", "terms", "ko", "서비스 이용약관"],
  ["all-in-one-community", "privacy", "ko", "개인정보 처리방침"],
  ["all-in-one-community", "terms", "en", "Terms of Service"],
  ["all-in-one-community", "privacy", "en", "Privacy Policy"],
  ["showpair", "terms", "ko", "이용약관", 9],
  ["showpair", "privacy", "ko", "개인정보 처리방침", 9],
  ["showpair", "terms", "en", "Terms of Use", 9],
  ["showpair", "privacy", "en", "Privacy Policy", 9],
];
const pathOf = (app, doc, lang, explicit = false) => `/legal/${app}/${doc}${lang === "ko" && !explicit ? "" : `/${lang}`}`;
const korean = { "Accept-Language": "ko-KR,ko;q=0.9,en-US;q=0.8" };
const english = { "Accept-Language": "en-US,en;q=0.9,ko;q=0.8" };

function nodesOf(html) {
  const nodes = [];
  (function visit(node) {
    nodes.push(node);
    for (const child of node.childNodes || []) visit(child);
  })(parse(html));
  return nodes;
}
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const text = (node) =>
  (node.childNodes || []).map((child) => (child.nodeName === "#text" ? child.value : text(child))).join("");

for (const [app, doc, lang, title, articles = 10] of pages) {
  const path = pathOf(app, doc, lang);
  test(`${path} is a complete static document`, async () => {
    const response = await fetch(`${base}${path}`, { headers: korean });
    assert.equal(response.status, 200);
    const html = await response.text();
    const nodes = nodesOf(html);
    const headings = nodes.filter((node) => node.tagName === "h1");
    assert.equal(headings.length, 1);
    assert.equal(text(headings[0]).trim(), title);
    assert.ok(nodes.filter((node) => node.tagName === "h2").length >= articles, "Articles are rendered as headings");
    assert.ok(!html.includes("# "), "Source markers must not leak into the page");
    assert.match(html, new RegExp(`<link rel="canonical" href="https://hohyeon.dev${path}"`));
    assert.match(html, new RegExp(`<main[^>]* lang="${lang}"`), "The document declares its language");
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.ok(html.includes("sonhohyeon.company@gmail.com"), "The document names its contact");
    assert.ok(!nodes.some((node) => node.tagName === "script"), "Legal pages ship no JavaScript");
    const other = doc === "terms" ? "privacy" : "terms";
    const links = nodes.filter((node) => node.tagName === "a").map((node) => attr(node, "href"));
    assert.ok(links.includes(pathOf(app, other, lang, true)), "Links to the other document in the same language");
    // 언어 단추: 두 언어 모두 명시 주소로, 지금 언어는 aria-current
    const picker = nodes.find((node) => node.tagName === "nav" && attr(node, "class") === "legal-lang");
    assert.ok(picker, "The header has a language picker");
    const choices = nodes.filter((node) => node.tagName === "a" && attr(node, "hreflang") && attr(node, "href").startsWith("/legal/"));
    assert.deepEqual(choices.map((node) => attr(node, "href")), [pathOf(app, doc, "ko", true), pathOf(app, doc, "en", true)]);
    assert.deepEqual(choices.map((node) => attr(node, "aria-current")), lang === "ko" ? ["page", undefined] : [undefined, "page"]);
    assert.deepEqual(choices.map((node) => text(node).trim()), ["한국어", "English"]);
  });
}

// 앱·문서마다: 언어 전환과 명시 주소는 문서 하나만 보면 다른 앱의 누락을 놓친다.
const documents = [...new Set(pages.map(([app, doc]) => `${app}/${doc}`))];

for (const document of documents) {
  test(`/legal/${document}/ko serves Korean regardless of the browser language`, async () => {
    const response = await fetch(`${base}/legal/${document}/ko`, { headers: english });
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /<main[^>]* lang="ko"/);
    assert.ok(html.includes(`<link rel="canonical" href="https://hohyeon.dev/legal/${document}"`), "Canonical stays on the default address");
  });

  test(`/legal/${document} follows the browser language`, async () => {
    const toEnglish = await fetch(`${base}/legal/${document}`, { headers: english, redirect: "manual" });
    assert.equal(toEnglish.status, 302);
    assert.equal(toEnglish.headers.get("location"), `/legal/${document}/en`);
    assert.match(toEnglish.headers.get("vary") || "", /Accept-Language/);
    const stays = await fetch(`${base}/legal/${document}`, { headers: korean, redirect: "manual" });
    assert.equal(stays.status, 200);
    const noPreference = await fetch(`${base}/legal/${document}`, { headers: { "Accept-Language": "" }, redirect: "manual" });
    assert.equal(noPreference.status, 200);
    const explicitEnglish = await fetch(`${base}/legal/${document}/en`, { headers: korean, redirect: "manual" });
    assert.equal(explicitEnglish.status, 200);
  });
}

test("unknown legal pages are not generated", async () => {
  const response = await fetch(`${base}/legal/all-in-one-community/cookies`);
  assert.equal(response.status, 404);
});

test("the sitemap lists every legal page", async () => {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  // 정확히 같은 주소로 비교: 한국어 주소는 영어 주소의 앞부분이라 포함 검사로는 누락을 못 잡는다.
  const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
  for (const [app, doc, lang] of pages) assert.ok(listed.has(`https://hohyeon.dev${pathOf(app, doc, lang)}`), pathOf(app, doc, lang));
});

test("legal pages preload their own compact font without growing the home font", async () => {
  const prepare = await readFile(new URL("../scripts/prepare-font.mjs", import.meta.url), "utf8");
  assert.match(prepare, /pretendard-legal\.woff2/);
  const html = await (await fetch(`${base}/legal/all-in-one-community/privacy`, { headers: korean })).text();
  const fonts = nodesOf(html).filter((node) => node.tagName === "link" && attr(node, "as") === "font");
  assert.ok(fonts.some((node) => attr(node, "href").includes("pretendard_legal")), "The legal subset is preloaded");
  for (const node of fonts) {
    const asset = await fetch(new URL(attr(node, "href"), base));
    assert.equal(asset.status, 200);
    // 80 KB: the legal subset grows by a few characters with each app's documents (the home font keeps its own 75 KB limit in site.test.mjs).
    assert.ok((await asset.arrayBuffer()).byteLength < 80000, "Every font on a legal page stays within the legal font budget");
  }
});
