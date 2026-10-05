import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parse } from "parse5";

// Legal pages are served to the apps' web views; run against the built site like site.test.mjs.
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const pages = [
  ["all-in-one-community", "terms", "서비스 이용약관"],
  ["all-in-one-community", "privacy", "개인정보 처리방침"],
];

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

for (const [app, doc, title] of pages) {
  test(`/legal/${app}/${doc} is a complete static document`, async () => {
    const response = await fetch(`${base}/legal/${app}/${doc}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    const nodes = nodesOf(html);
    const headings = nodes.filter((node) => node.tagName === "h1");
    assert.equal(headings.length, 1);
    assert.equal(text(headings[0]).trim(), title);
    assert.ok(nodes.filter((node) => node.tagName === "h2").length >= 10, "Articles are rendered as headings");
    assert.ok(!html.includes("# "), "Source markers must not leak into the page");
    assert.match(html, new RegExp(`<link rel="canonical" href="https://hohyeon.dev/legal/${app}/${doc}"`));
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.ok(html.includes("sonhohyeon.company@gmail.com"), "The document names its contact");
    assert.ok(!nodes.some((node) => node.tagName === "script"), "Legal pages ship no JavaScript");
    const other = doc === "terms" ? "privacy" : "terms";
    assert.ok(nodes.some((node) => node.tagName === "a" && attr(node, "href") === `/legal/${app}/${other}`));
  });
}

test("unknown legal pages are not generated", async () => {
  const response = await fetch(`${base}/legal/all-in-one-community/cookies`);
  assert.equal(response.status, 404);
});

test("the sitemap lists every legal page", async () => {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  for (const [app, doc] of pages) assert.ok(sitemap.includes(`https://hohyeon.dev/legal/${app}/${doc}`));
});

test("legal pages preload their own compact font without growing the home font", async () => {
  const prepare = await readFile(new URL("../scripts/prepare-font.mjs", import.meta.url), "utf8");
  assert.match(prepare, /pretendard-legal\.woff2/);
  const html = await (await fetch(`${base}/legal/all-in-one-community/privacy`)).text();
  const fonts = nodesOf(html).filter((node) => node.tagName === "link" && attr(node, "as") === "font");
  assert.ok(fonts.some((node) => attr(node, "href").includes("pretendard_legal")), "The legal subset is preloaded");
  for (const node of fonts) {
    const asset = await fetch(new URL(attr(node, "href"), base));
    assert.equal(asset.status, 200);
    assert.ok((await asset.arrayBuffer()).byteLength < 75000, "Every font on a legal page stays within the site budget");
  }
});
