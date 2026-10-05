import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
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

test("the compiled design contract is the first body child", async () => {
  const body = nodes.find((node) => node.tagName === "body");
  const contract = (
    await readFile(new URL("../docs/design-contract.txt", import.meta.url), "utf8")
  ).trim();
  assert.equal(body.childNodes[0].nodeName, "#comment");
  assert.equal(body.childNodes[0].data.trim(), `DESIGN_CONTRACT\n${contract}`);
});

test("each verified project has a unique shareable target with its own heading", () => {
  for (const id of ["meokko", "all-in-one-community", "reply-lotto"]) {
    const targets = nodes.filter((node) => attr(node, "id") === id);
    assert.equal(targets.length, 1, `Expected one deep-link target for ${id}`);
    assert.equal(targets[0].tagName, "article");
    const headingId = attr(targets[0], "aria-labelledby");
    assert.ok(headingId, `Missing accessible heading for ${id}`);
    assert.ok(nodes.some((node) => attr(node, "id") === headingId));
  }
});

test("Instagram identity is linked and career details start collapsed", () => {
  const profileLinks = nodes.filter(
    (node) => node.tagName === "a" &&
      attr(node, "href") === "https://www.instagram.com/hohyeon.dev/",
  );
  assert.ok(profileLinks.some((node) => (attr(node, "rel") || "").split(/\s+/).includes("me")));
  const career = nodes.find(
    (node) => node.tagName === "details" && attr(node, "id") === "experience",
  );
  assert.ok(career, "Career remains available as a native disclosure");
  assert.equal(attr(career, "open"), undefined);
  assert.ok(career.childNodes.some((node) => node.tagName === "summary"));
});

test("gallery enhancement waits for dev hydration and appears once in the static export", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.ok(!page.includes("/slideshow.js"), "Native gallery must not mutate Next hydration markup");
  assert.match(layout, /import Script from "next\/script"/);
  assert.match(layout, /<Script\s+src="\/slideshow\.js"\s+strategy="afterInteractive"/);
  const galleries = nodes.filter((node) => attr(node, "data-slideshow") !== undefined);
  const nativeScripts = nodes.filter(
    (node) => node.tagName === "script" && attr(node, "src") === "/slideshow.js",
  );
  assert.ok(galleries.length > 0);
  assert.equal(nativeScripts.length, 1);
  assert.notEqual(attr(nativeScripts[0], "defer"), undefined);
});

test("native gallery honors reduced motion and allows explicit playback", async () => {
  const script = await fetch(`${base}/slideshow.js`);
  assert.equal(script.status, 200);
  const source = await script.text();
  assert.ok(Buffer.byteLength(source) < 10000, "Native gallery and viewer exceed their 10 KB budget");
  // Controlled browser primitives make preferences and timers deterministic
  // while executing the actual JavaScript served by the built site.
  function element(selectors = {}) {
    const attributes = new Map();
    const listeners = new Map();
    return {
      style: {}, dataset: {}, textContent: "",
      querySelector: (selector) => selectors[selector],
      setAttribute: (name, value) => attributes.set(name, value),
      getAttribute: (name) => attributes.get(name),
      addEventListener(name, callback) {
        listeners.set(name, [...(listeners.get(name) || []), callback]);
      },
      dispatch(name, event = {}) {
        for (const callback of listeners.get(name) || []) callback(event);
      },
    };
  }
  const count = element();
  const play = element();
  const next = element();
  const slides = [element({ img: {} }), element({ img: {} })];
  const gallery = element({
    ".slideshow-track": element(),
    ".slideshow-viewport": element(),
    ".slide-count": count,
    ".slide-state": element(),
    ".slideshow-controls": element(),
    "[data-play]": play,
    "[data-previous]": element(),
    "[data-next]": next,
  });
  gallery.setAttribute("aria-label", "Gallery 실제 화면");
  gallery.querySelectorAll = () => slides;
  const motion = element();
  motion.matches = true;
  let advance = null;
  runInNewContext(source, {
    document: { querySelectorAll: () => [gallery], addEventListener() {}, hidden: false },
    matchMedia: () => motion,
    IntersectionObserver: class {
      constructor(callback) { this.callback = callback; }
      observe() { this.callback([{ isIntersecting: true, intersectionRatio: 1 }]); }
    },
    setInterval(callback) { advance = callback; return 1; },
    clearInterval() { advance = null; },
    queueMicrotask,
  });
  assert.equal(advance, null, "Reduced motion must not schedule automatic changes");
  assert.equal(play.getAttribute("aria-pressed"), "true");
  next.dispatch("click");
  assert.equal(count.textContent, "02 / 02", "Manual navigation remains available");
  assert.equal(advance, null);
  play.dispatch("click");
  assert.equal(typeof advance, "function", "Explicit playback can opt into motion");
  advance();
  assert.equal(count.textContent, "01 / 02");
  play.dispatch("click");
  motion.matches = false;
  motion.dispatch("change", { matches: false });
  assert.equal(advance, null, "User pause survives preference changes");
  play.dispatch("click");
  motion.matches = true;
  motion.dispatch("change", { matches: true });
  assert.equal(advance, null, "Enabling reduced motion pauses existing playback");
  assert.equal(gallery.dataset.playing, "false");
  const viewport = gallery.querySelector(".slideshow-viewport");
  const position = count.textContent;
  viewport.dispatch("touchstart", { touches: [{ clientX: 200, clientY: 200 }] });
  viewport.dispatch("touchend", { changedTouches: [{ clientX: 120, clientY: 40 }] });
  assert.equal(count.textContent, position, "Vertical scrolling must not change slides");
  viewport.dispatch("touchstart", { touches: [{ clientX: 200, clientY: 200 }] });
  viewport.dispatch("touchend", { changedTouches: [{ clientX: 100, clientY: 190 }] });
  assert.notEqual(count.textContent, position, "Horizontal swipes change slides");
  let clickPrevented = false;
  viewport.dispatch("click", { preventDefault() { clickPrevented = true; } });
  assert.equal(clickPrevented, true, "Swiping must not accidentally open the image");
  const afterSwipe = count.textContent;
  viewport.dispatch("touchstart", { touches: [{ clientX: 200, clientY: 200 }] });
  viewport.dispatch("touchcancel");
  viewport.dispatch("touchend", { changedTouches: [{ clientX: 100, clientY: 200 }] });
  assert.equal(count.textContent, afterSwipe, "Cancelled touches cannot advance");
});

test("the first section offers all three direct project destinations", () => {
  const directory = nodes.find(
    (node) => node.tagName === "nav" && attr(node, "aria-label") === "프로젝트 바로가기",
  );
  assert.ok(directory);
  const destinations = directory.childNodes
    .filter((node) => node.tagName === "a")
    .map((node) => attr(node, "href"));
  assert.equal(destinations.length, 3);
  assert.ok(destinations.includes("https://meokko.com"));
  assert.ok(destinations.some((url) => url.includes("com.ic.allinonecommuity")));
  assert.ok(destinations.some((url) => url.includes("com.ranpicklotto")));
});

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
  for (const route of ["/opengraph-image", "/twitter-image", "/icon", "/apple-icon"]) {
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
  assert.ok((await script.arrayBuffer()).byteLength < 10000);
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
    Buffer.byteLength(html) < 64000, // 스크린샷 갤러리 두 개(올인원 커뮤니티·로또) 분량
    "Homepage HTML including CSS exceeds its 64 KB budget",
  );
});

test("community and lotto show their icons and actual screenshots", () => {
  const articles = nodes.filter((node) => node.tagName === "article");
  const community = articles.find(
    (node) => attr(node, "aria-labelledby") === "all-in-one-community-title",
  );
  const lotto = articles.find(
    (node) => attr(node, "aria-labelledby") === "reply-lotto-title",
  );
  assert.ok(attr(community, "class").includes("thing--screens"));
  assert.ok(attr(lotto, "class").includes("thing--screens"));
  const images = nodes.filter((node) => node.tagName === "img");
  assert.ok(
    images.some((node) => attr(node, "src").includes("community-icon")),
  );
  assert.equal(
    images.filter((node) => /community-\d{2}-600/.test(attr(node, "src"))).length,
    8,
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
  assert.equal(previews.length, 19); // 머꼬 3 + 올인원 커뮤니티 8 + 로또 8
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

test("search metadata identifies the maker and describes only verified projects", () => {
  assert.match(html, /<title>손호현 \| Hohyeon Builder/);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
  const websites = graph.filter((node) => node["@type"] === "WebSite");
  assert.equal(websites.length, 1);
  assert.equal(websites[0].name, "hohyeon.dev");
  assert.ok(websites[0].alternateName.includes("Hohyeon | Builder"));
  const list = graph.find((node) => node["@type"] === "ItemList");
  assert.equal(list.numberOfItems, 3);
  assert.deepEqual(list.itemListElement.map((item) => item.position), [1, 2, 3]);
  for (const item of list.itemListElement) {
    const work = graph.find((node) => node["@id"] === item.item["@id"]);
    assert.ok(work.name && work.description && work.url && work.image);
    assert.ok(work.url.startsWith("https://"));
    assert.ok(work.image.startsWith("https://hohyeon.dev/"));
    assert.equal(work.aggregateRating, undefined, "Never fabricate reviews for rich results");
    assert.equal(work.offers, undefined, "Never invent pricing");
  }
});

test("enhanced image viewer is a named native dialog with usable fallback links", () => {
  for (const link of nodes.filter((node) => node.tagName === "a")) {
    assert.ok(attr(link, "href"), "Every link has a real destination in initial HTML");
  }
  const dialog = nodes.find((node) => node.tagName === "dialog");
  assert.equal(attr(dialog, "aria-labelledby"), "viewer-title");
  assert.equal(attr(dialog, "open"), undefined);
  const expandLinks = nodes.filter((node) => node.tagName === "a" && attr(node, "data-gallery-open") !== undefined);
  assert.equal(expandLinks.length, 38); // 화면 19장 × (그림 + 크게 보기)
  for (const link of expandLinks) {
    assert.ok(attr(link, "href").endsWith(".webp"));
    assert.equal(attr(link, "target"), "_blank");
  }
});
