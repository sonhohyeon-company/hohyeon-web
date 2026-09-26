import test from "node:test";
import assert from "node:assert/strict";
import { parse } from "parse5";

// Run against `npm run build && npm start`, never a mocked page.
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const response = await fetch(base);
const html = await response.text();
const document = parse(html);
const nodes = [];
function visit(node) {
  nodes.push(node);
  for (const child of node.childNodes || []) visit(child);
}
visit(document);
const attr = (node, name) =>
  node.attrs?.find((item) => item.name === name)?.value;

test("the initial HTML contains the identity, every project and navigation", () => {
  assert.equal(response.status, 200);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const text of [
    "I build things",
    "머꼬",
    "올인원 커뮤니티",
    "응답하라 로또",
    "그동안 일한 곳",
  ]) {
    assert.ok(html.includes(text), `Missing server-rendered content: ${text}`);
  }
  for (const id of ["main", "work", "about", "top"]) {
    assert.ok(html.includes(`id="${id}"`));
    assert.ok(html.includes(`href="#${id}"`));
  }
  assert.match(html, /<html lang="ko"/);
  assert.match(html, /<main[^>]*id="main"/);
  assert.match(html, /<nav aria-label="주요 메뉴"/);
  assert.match(html, /<footer/);
});

test("search and social metadata describe the builder and use production URLs", () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/hohyeon.dev"/);
  assert.match(html, /<meta name="description" content="손호현/);
  assert.match(html, /<meta name="robots" content="index, follow"/);
  for (const key of [
    "og:title",
    "og:description",
    "og:image",
    "og:image:alt",
    "twitter:card",
    "twitter:image",
  ]) {
    assert.ok(html.includes(`="${key}"`), `Missing metadata: ${key}`);
  }
  const json = html.match(
    /<script type="application\/ld\+json">(.*?)<\/script>/s,
  );
  assert.ok(json);
  const graph = JSON.parse(json[1])["@graph"];
  const person = graph.find((node) => node["@type"] === "Person");
  assert.equal(person.name, "손호현");
  assert.deepEqual(person.sameAs, ["https://www.instagram.com/hohyeon.dev/"]);
  const ids = new Set(graph.map((node) => node["@id"]));
  for (const node of graph) {
    for (const value of Object.values(node)) {
      if (value && typeof value === "object" && "@id" in value)
        assert.ok(ids.has(value["@id"]));
    }
  }
});

test("project links are actionable and legacy broken domain is absent", () => {
  for (const url of [
    "https://meokko.com",
    "https://dev.meokko.com/notes",
    "https://www.instagram.com/hohyeon.dev/",
  ]) {
    assert.ok(html.includes(`href="${url}"`));
  }
  assert.match(
    html,
    /href="https:\/\/play.google.com\/store\/apps\/details\?id=com.ic.allinonecommuity/,
  );
  assert.match(
    html,
    /href="https:\/\/play.google.com\/store\/apps\/details\?id=com.ranpicklotto/,
  );
  assert.ok(!html.includes("lean.hohyeon.dev"));
});

test("robots and sitemap expose the canonical homepage", async () => {
  const robots = await fetch(`${base}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(
    await robots.text(),
    /Sitemap: https:\/\/hohyeon.dev\/sitemap.xml/,
  );
  const sitemap = await fetch(`${base}/sitemap.xml`);
  assert.equal(sitemap.status, 200);
  assert.match(await sitemap.text(), /<loc>https:\/\/hohyeon.dev<\/loc>/);
});

test("social previews and favicon return real images", async () => {
  for (const route of ["/opengraph-image", "/twitter-image", "/icon"]) {
    const image = await fetch(`${base}${route}`);
    assert.equal(image.status, 200, route);
    assert.match(image.headers.get("content-type"), /image\/png/);
    assert.ok((await image.arrayBuffer()).byteLength > 100);
  }
});

test("unknown routes return 404", async () => {
  const missing = await fetch(`${base}/not-a-real-project`);
  assert.equal(missing.status, 404);
});

test("static pages load only the native slideshow without framework hydration", async () => {
  const scripts = nodes.filter((node) => node.tagName === "script");
  assert.equal(scripts.length, 2);
  assert.equal(attr(scripts[0], "type"), "application/ld+json");
  assert.equal(attr(scripts[1], "src"), "/slideshow.js");
  const script = await fetch(`${base}/slideshow.js`);
  assert.equal(script.status, 200);
  assert.match(script.headers.get("content-type"), /javascript/);
  assert.ok((await script.arrayBuffer()).byteLength < 7000);
  assert.ok(!html.includes("self.__next_f"));
  assert.ok(
    !nodes.some(
      (node) =>
        node.tagName === "link" &&
        ["script", "modulepreload"].includes(
          attr(node, "as") || attr(node, "rel"),
        ),
    ),
  );
  assert.ok(
    Buffer.byteLength(html) < 60000,
    "Homepage HTML including CSS exceeds its 60 KB budget",
  );
});

test("community is icon-led and lotto shows its actual screenshots", () => {
  const articles = nodes.filter((node) => node.tagName === "article");
  const community = articles.find(
    (node) => attr(node, "aria-labelledby") === "all-in-one-community-title",
  );
  const lotto = articles.find(
    (node) => attr(node, "aria-labelledby") === "reply-lotto-title",
  );
  assert.ok(attr(community, "class").includes("thing--compact"));
  assert.ok(attr(lotto, "class").includes("thing--screens"));
  const images = nodes.filter((node) => node.tagName === "img");
  assert.ok(
    images.some((node) => attr(node, "src").includes("community-icon")),
  );
  assert.equal(
    images.filter((node) => /lotto-\d{2}-600/.test(attr(node, "src"))).length,
    8,
  );
  assert.ok(
    !images.some((node) => /lotto-(09|1[0-6])-/.test(attr(node, "src"))),
  );
});

test("learning and development notes show actual screens and every gallery opens a full image", async () => {
  for (const name of ["meokko-learn", "meokko-notes"]) {
    assert.ok(
      nodes.some(
        (node) => node.tagName === "img" && attr(node, "src").includes(name),
      ),
    );
  }
  assert.ok(html.includes('href="https://dev.meokko.com/learn"'));
  const previews = nodes.filter(
    (node) =>
      node.tagName === "a" &&
      /^(image-link|gallery-preview)$/.test(attr(node, "class")),
  );
  assert.equal(previews.length, 11);
  for (const preview of previews) {
    assert.equal(attr(preview, "target"), "_blank");
    const image = await fetch(new URL(attr(preview, "href"), base));
    assert.equal(image.status, 200);
    assert.match(image.headers.get("content-type"), /image\/webp/);
  }
});

test("precompressed HTML and cache validation reduce repeat transfer", async () => {
  const compressed = await fetch(base, {
    headers: { "Accept-Encoding": "gzip" },
  });
  assert.equal(compressed.headers.get("content-encoding"), "gzip");
  assert.match(compressed.headers.get("vary"), /Accept-Encoding/i);
  const identity = await fetch(base, {
    headers: { "Accept-Encoding": "identity" },
  });
  assert.equal(identity.headers.get("content-encoding"), null);
  assert.equal(await compressed.text(), await identity.text());
  const cached = await fetch(base, {
    headers: { "If-None-Match": response.headers.get("etag") },
  });
  assert.equal(cached.status, 304);
});

test("CSS is inlined and the compact local font has immutable caching", async () => {
  const links = nodes.filter((node) => node.tagName === "link");
  const css = links.find((node) => attr(node, "rel") === "stylesheet");
  const font = links.find((node) => attr(node, "as") === "font");
  assert.equal(css, undefined);
  assert.ok(nodes.some((node) => node.tagName === "style"));
  assert.ok(font);
  for (const node of [font]) {
    const href = attr(node, "href");
    assert.ok(href.startsWith("/_next/static/"));
    const asset = await fetch(new URL(href, base));
    assert.equal(asset.status, 200);
    assert.match(
      asset.headers.get("cache-control"),
      /max-age=31536000, immutable/,
    );
    if (node === font)
      assert.ok((await asset.arrayBuffer()).byteLength < 75000);
  }
});
