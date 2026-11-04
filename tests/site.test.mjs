import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { parse } from "parse5";

// Run against `npm run build && npm start`, never a mocked page.
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const response = await fetch(base);
const html = await response.text();
const nodes = [];
(function visit(node) {
  nodes.push(node);
  for (const child of node.childNodes || []) visit(child);
})(parse(html));
const attr = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const within = (root) => {
  const found = [];
  (function visit(node) {
    found.push(node);
    for (const child of node.childNodes || []) visit(child);
  })(root);
  return found;
};
const byId = (id) => nodes.find((node) => attr(node, "id") === id);
const products = ["ranpick", "all-in-one-community", "meokko"];

test("the compiled design contract is the first body child", async () => {
  const body = nodes.find((node) => node.tagName === "body");
  const contract = (await readFile(new URL("../docs/design-contract.txt", import.meta.url), "utf8")).trim();
  assert.equal(body.childNodes[0].nodeName, "#comment");
  assert.equal(body.childNodes[0].data.trim(), `DESIGN_CONTRACT\n${contract}`);
});

test("the hero shelf names every product with its icon and jumps to its chapter", () => {
  const lineup = nodes.find((node) => (attr(node, "class") || "").split(" ").includes("lineup"));
  const links = within(lineup).filter((node) => node.tagName === "a");
  assert.deepEqual(links.map((node) => attr(node, "href")), products.map((id) => `#${id}`));
  for (const link of links) {
    const icon = within(link).find((node) => node.tagName === "img");
    assert.equal(attr(icon, "alt"), "", "The name is the link text; the icon is decoration");
  }
});

test("each product is a section with its own heading and real destinations", () => {
  const destinations = {
    ranpick: ["https://ranpick.com", "https://play.google.com/store/apps/details?id=com.ranpicklotto&hl=ko"],
    "all-in-one-community": ["https://play.google.com/store/apps/details?id=com.ic.allinonecommuity&hl=ko"],
    meokko: ["https://meokko.com", "https://dev.meokko.com", "https://travel.meokko.com", "https://movie.meokko.com"],
  };
  for (const id of products) {
    const section = byId(id);
    assert.equal(section?.tagName, "section", id);
    assert.ok(byId(attr(section, "aria-labelledby")), `Missing heading for ${id}`);
    const hrefs = within(section).filter((node) => node.tagName === "a").map((node) => attr(node, "href"));
    for (const url of destinations[id]) assert.ok(hrefs.includes(url), `${id} links to ${url}`);
  }
  assert.ok(!html.includes("응답하라 로또"), "The lottery app is now 랜픽");
  assert.ok(!html.includes("/legal/"), "Legal pages are for the apps, not linked from the home page");
  // 머꼬의 빈칸은 그림일 뿐 누를 수 없음: 힌트 "이거"만
  const meokkoNodes = within(byId("meokko"));
  assert.ok(!meokkoNodes.some((node) => ["form", "input"].includes(node.tagName)), "The blank is not a field");
  const blank = meokkoNodes.find((node) => attr(node, "class") === "meokko-blank");
  assert.equal(blank.childNodes[0].value, "이거");
});

test("Instagram identity is linked and the career timeline is visible", () => {
  const profileLinks = nodes.filter((node) => node.tagName === "a" && attr(node, "href") === "https://www.instagram.com/hohyeon.dev/");
  assert.ok(profileLinks.some((node) => (attr(node, "rel") || "").split(/\s+/).includes("me")));
  const career = within(byId("experience"));
  assert.ok(!career.some((node) => node.tagName === "details"), "Scouts see the career without opening anything");
  assert.equal(career.filter((node) => node.tagName === "h4").length, 5);
});

test("contact offers a commission mail and a hiring mail", () => {
  const hrefs = within(byId("contact")).filter((node) => node.tagName === "a").map((node) => attr(node, "href"));
  const mail = "mailto:sonhohyeon.company@gmail.com";
  for (const subject of ["[의뢰] ", "[채용 제안] "]) {
    assert.ok(hrefs.includes(`${mail}?subject=${encodeURIComponent(subject)}`), subject);
  }
  assert.ok(hrefs.includes(mail));
  const cta = nodes.find((node) => attr(node, "class") === "masthead-cta");
  assert.equal(attr(cta, "href"), "#contact");
});

test("the initial HTML contains the identity, every product and navigation", () => {
  assert.equal(response.status, 200);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  for (const text of ["I build", "things.", "랜픽", "올인원 커뮤니티", "머꼬", "개발 머꼬", "여행 머꼬", "영화 머꼬", "그동안 일한 곳"]) {
    assert.ok(html.includes(text), `Missing server-rendered content: ${text}`);
  }
  for (const id of ["main", "about", "top", "contact"]) assert.ok(html.includes(`id="${id}"`));
  assert.match(html, /<html lang="ko"/);
  assert.match(html, /<nav class="masthead-nav" aria-label="주요 메뉴"/);
  assert.match(html, /<footer/);
});

test("lottery copy states the odds instead of promising wins", () => {
  assert.ok(html.includes("8,145,060분의 1"));
  assert.ok(html.includes("당첨을 예측하지 않아요"));
});

test("store screens and site screens are real local images that open full size", async () => {
  const images = nodes.filter((node) => node.tagName === "img").map((node) => attr(node, "src"));
  assert.equal(images.filter((src) => /\/ranpick-0\d-360\.webp$/.test(src)).length, 7);
  assert.equal(images.filter((src) => /\/aioc-0\d-360\.webp$/.test(src)).length, 7, "Six in the showcase, one on the shelf");
  assert.equal(images.filter((src) => /\/web-(meokko|dev|travel|movie)-800\.webp$/.test(src)).length, 4);
  assert.equal(images.filter((src) => /\/phone-(rp|meokko)-360\.webp$/.test(src)).length, 2);
  const opens = nodes.filter((node) => node.tagName === "a" && attr(node, "data-gallery-open") !== undefined);
  assert.equal(opens.length, 17);
  for (const link of opens) {
    assert.equal(attr(link, "target"), "_blank");
    const image = await fetch(new URL(attr(link, "href"), base));
    assert.equal(image.status, 200, attr(link, "href"));
    assert.match(image.headers.get("content-type"), /image\/webp/);
    assert.match(image.headers.get("cache-control"), /max-age=604800/);
  }
  for (const src of new Set(images)) {
    const image = await fetch(new URL(src, base));
    assert.equal(image.status, 200, src);
  }
});

test("gallery enhancement waits for dev hydration and appears once in the static export", async () => {
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /<Script\s+src="\/gallery\.js"\s+strategy="afterInteractive"/);
  const scripts = nodes.filter((node) => node.tagName === "script");
  assert.equal(scripts.length, 2);
  assert.equal(attr(scripts[0], "type"), "application/ld+json");
  assert.equal(attr(scripts[1], "src"), "/gallery.js");
  assert.notEqual(attr(scripts[1], "defer"), undefined);
  assert.ok(!html.includes("self.__next_f"), "No framework hydration in production");
  // 2026-11-04 개편(제품 패널·화면 목록과 캡션·만드는 방식·이력·연락)으로 64 KB에서 80 KB로. gzip으로는 약 17 KB
  assert.ok(Buffer.byteLength(html) < 80000, "Homepage HTML including CSS exceeds its 80 KB budget");
});

test("highlights pair every dot with a card that exists, without page-scroll animation", () => {
  for (const id of ["ranpick", "all-in-one-community"]) {
    const section = within(byId(id));
    const cards = section.filter((node) => attr(node, "class") === "hl-card");
    const dots = section.filter((node) => attr(node, "data-hl-to") !== undefined);
    assert.equal(dots.length, cards.length, `${id}: one dot per card`);
    for (const dot of dots) assert.ok(byId(attr(dot, "href").slice(1)), attr(dot, "href"));
    assert.equal(dots.filter((dot) => attr(dot, "aria-current") === "true").length, 1);
    const play = section.find((node) => attr(node, "data-hl-play") !== undefined);
    assert.equal(play.tagName, "button");
    assert.notEqual(attr(play, "hidden"), undefined, "Play/pause appears only when the script can play");
  }
  assert.ok(!html.includes("rail-pan"), "Galleries never move with the page scroll");
});

test("gallery script plays the highlights, syncs the dots and opens the viewer", async () => {
  const served = await fetch(`${base}/gallery.js`);
  assert.equal(served.status, 200);
  assert.match(served.headers.get("content-type"), /javascript/);
  const source = await served.text();
  assert.ok(Buffer.byteLength(source) < 8000, "Gallery script exceeds its 8 KB budget");
  // Minimal browser primitives; the real script runs against them.
  function element(extra = {}) {
    const listeners = new Map();
    const attributes = new Map();
    return {
      dataset: {}, hidden: false, disabled: false, textContent: "",
      setAttribute: (name, value) => attributes.set(name, value),
      getAttribute: (name) => attributes.get(name),
      hasAttribute: (name) => attributes.has(name),
      toggleAttribute: (name, force) => (force ? attributes.set(name, "") : attributes.delete(name), force),
      addEventListener: (name, callback) => listeners.set(name, [...(listeners.get(name) || []), callback]),
      dispatch(name, event = {}) { for (const callback of listeners.get(name) || []) callback({ preventDefault() { this.defaultPrevented = true; }, ...event }); },
      ...extra,
    };
  }
  const active = new Set();
  const cards = [0, 1, 2].map((position) => ({ offsetLeft: 40 + position * 320, classList: { toggle: (_, on) => (on ? active.add(position) : active.delete(position)) } }));
  const scrolled = [];
  const track = element({ scrollLeft: 0, children: cards, style: {}, scrollTo: ({ left }) => scrolled.push(left) });
  const dots = [0, 1, 2].map((position) => element({ dataset: { hlTo: String(position) } }));
  const toggle = element({ hidden: true });
  const img = { alt: "화면 1" };
  const link = element({ href: "/images/x-1080.webp", querySelector: () => img });
  link.setAttribute("aria-label", "화면 1 / 크게 보기 (새 탭)");
  const group = element({
    querySelectorAll: (selector) => (selector === "[data-hl-to]" ? dots : [link]),
    querySelector: (selector) => ({ ".hl-track": track, "[data-hl-play]": toggle })[selector],
  });
  const stage = element({ querySelector: () => null, prepend() {} });
  const errorLink = {};
  const caption = element();
  let opened = false;
  const buttons = { "[data-viewer-close]": element(), "[data-viewer-prev]": element(), "[data-viewer-next]": element() };
  const dialog = element({
    showModal: () => { opened = true; },
    close() {},
    querySelector: (selector) => buttons[selector] || ({ ".viewer-stage": stage, ".viewer-error": element({ querySelector: () => errorLink }), ".viewer-caption": caption })[selector],
  });
  const classes = new Set();
  let observed;
  runInNewContext(source, {
    document: {
      querySelector: () => dialog,
      querySelectorAll: () => [group],
      createElement: () => ({}),
      documentElement: { classList: { add: (name) => classes.add(name), remove: (name) => classes.delete(name) } },
    },
    requestAnimationFrame: (callback) => callback(),
    cancelAnimationFrame() {},
    setTimeout: () => 0,
    clearTimeout() {},
    IntersectionObserver: class { constructor(callback) { observed = callback; } observe() {} },
    addEventListener() {},
  });
  assert.deepEqual(dots.map((dot) => dot.getAttribute("aria-current")), ["true", "false", "false"]);
  assert.deepEqual([...active], [0]);
  assert.equal(group.hasAttribute("data-playing"), false, "Nothing plays until the gallery is in view");
  observed([{ isIntersecting: true }]);
  assert.equal(group.hasAttribute("data-playing"), true, "In view, it plays by itself");
  assert.equal(toggle.hidden, false);
  toggle.dispatch("click");
  assert.equal(group.hasAttribute("data-playing"), false, "The button pauses it");
  assert.equal(toggle.getAttribute("aria-label"), "자동 넘김 켜기");
  let prevented = false;
  dots[2].dispatch("click", { preventDefault() { prevented = true; } });
  assert.ok(prevented, "A dot moves the row instead of jumping the page");
  assert.deepEqual(scrolled, [640], "The chosen card lines up with the first card's edge");
  assert.equal(track.style.scrollSnapType, "none", "Snapping waits until the programmatic scroll has travelled");
  assert.deepEqual(dots.map((dot) => dot.getAttribute("aria-current")), ["false", "false", "true"]);
  track.scrollLeft = 300;
  track.dispatch("scroll");
  assert.equal(dots[1].getAttribute("aria-current"), "true", "Swiping marks the card in view");
  assert.deepEqual([...active], [1]);
  assert.equal(link.getAttribute("aria-haspopup"), "dialog");
  assert.equal(link.getAttribute("aria-label"), "화면 1 / 크게 보기");
  prevented = false;
  link.dispatch("click", { preventDefault() { prevented = true; } });
  assert.ok(prevented && opened, "A plain click opens the viewer instead of a new tab");
  assert.ok(classes.has("viewer-open"));
  assert.equal(caption.textContent, "1 / 1  화면 1");
  assert.equal(errorLink.href, "/images/x-1080.webp", "The error state links to the original image");
});

test("search and social metadata describe the builder and its products", () => {
  assert.match(html, /<title>손호현 \| Hohyeon Builder/);
  assert.match(html, /<link rel="canonical" href="https:\/\/hohyeon.dev"/);
  assert.match(html, /<meta name="description" content="손호현/);
  assert.match(html, /<meta name="robots" content="index, follow"/);
  for (const key of ["og:title", "og:description", "og:image", "og:image:alt", "twitter:card", "twitter:image"]) {
    assert.ok(html.includes(`="${key}"`), `Missing metadata: ${key}`);
  }
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
  const person = graph.find((node) => node["@type"] === "Person");
  assert.equal(person.name, "손호현");
  assert.deepEqual(person.sameAs, ["https://www.instagram.com/hohyeon.dev/"]);
  const ids = new Set(graph.map((node) => node["@id"]));
  for (const node of graph) {
    for (const value of Object.values(node)) {
      if (value && typeof value === "object" && "@id" in value) assert.ok(ids.has(value["@id"]));
    }
  }
  const list = graph.find((node) => node["@type"] === "ItemList");
  assert.equal(list.numberOfItems, 3);
  for (const item of list.itemListElement) {
    const work = graph.find((node) => node["@id"] === item.item["@id"]);
    assert.ok(work.name && work.description && work.url.startsWith("https://"));
    assert.ok(work.image.startsWith("https://hohyeon.dev/images/"));
    assert.equal(work.aggregateRating, undefined, "Never fabricate reviews for rich results");
    assert.equal(work.offers, undefined, "Never invent pricing");
  }
});

test("search engines and AI answers get one consistent profile", async () => {
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
  const profile = graph.find((node) => node["@type"] === "ProfilePage");
  const person = graph.find((node) => node["@type"] === "Person");
  assert.equal(profile.mainEntity["@id"], person["@id"], "The home page is the profile of one person");
  assert.ok(person.knowsAbout.length > 5 && person.jobTitle && person.worksFor.name);
  for (const work of graph.filter((node) => node.creator)) assert.equal(work.creator["@id"], person["@id"]);

  const llms = await fetch(`${base}/llms.txt`);
  assert.equal(llms.status, 200);
  assert.match(llms.headers.get("content-type"), /text\/plain; charset=utf-8/i);
  const summary = await llms.text();
  assert.match(summary, /^# 손호현 \(Hohyeon Son\)/);
  for (const text of ["랜픽", "올인원 커뮤니티", "머꼬", "https://ranpick.com", "sonhohyeon.company@gmail.com", "## 경력", "## 연락"]) {
    assert.ok(summary.includes(text), `llms.txt mentions ${text}`);
  }
  for (const name of ["더쿠", "뽐뿌", "개드립", "82쿡", "오늘의유머", "보배드림", "이토랜드"]) {
    assert.ok(!summary.includes(name) && !html.includes(name), "Individual communities are never named");
  }

  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.match(robots, /User-Agent: \*\nAllow: \//i, "Every crawler, AI included, may read the site");
  assert.match(await (await fetch(`${base}/sitemap.xml`)).text(), /<loc>https:\/\/hohyeon.dev<\/loc>\s*<lastmod>/);
});

test("enhanced image viewer is a named native dialog, closed by default", () => {
  const dialog = nodes.find((node) => node.tagName === "dialog");
  assert.equal(attr(dialog, "aria-labelledby"), "viewer-title");
  assert.equal(attr(dialog, "open"), undefined);
  for (const link of nodes.filter((node) => node.tagName === "a")) {
    assert.ok(attr(link, "href"), "Every link has a real destination in initial HTML");
  }
});

test("robots and sitemap expose the canonical homepage", async () => {
  const robots = await fetch(`${base}/robots.txt`);
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Sitemap: https:\/\/hohyeon.dev\/sitemap.xml/);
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

test("precompressed HTML and cache validation reduce repeat transfer", async () => {
  const compressed = await fetch(base, { headers: { "Accept-Encoding": "gzip" } });
  assert.equal(compressed.headers.get("content-encoding"), "gzip");
  assert.match(compressed.headers.get("vary"), /Accept-Encoding/i);
  const identity = await fetch(base, { headers: { "Accept-Encoding": "identity" } });
  assert.equal(identity.headers.get("content-encoding"), null);
  assert.equal(await compressed.text(), await identity.text());
  const cached = await fetch(base, { headers: { "If-None-Match": response.headers.get("etag") } });
  assert.equal(cached.status, 304);
});

test("CSS is inlined and the compact local font has immutable caching", async () => {
  const links = nodes.filter((node) => node.tagName === "link");
  assert.equal(links.find((node) => attr(node, "rel") === "stylesheet"), undefined);
  assert.ok(nodes.some((node) => node.tagName === "style"));
  const font = links.find((node) => attr(node, "as") === "font");
  const href = attr(font, "href");
  assert.ok(href.startsWith("/_next/static/"));
  const asset = await fetch(new URL(href, base));
  assert.equal(asset.status, 200);
  assert.match(asset.headers.get("cache-control"), /max-age=31536000, immutable/);
  assert.ok((await asset.arrayBuffer()).byteLength < 75000);
});

// 앱 신고 받기는 nginx에만 있음 (deploy/nginx.conf): 운영 컨테이너를 띄운 검사(TEST_NGINX=1)에서만
test("the app report endpoint accepts a report and rejects an empty one", { skip: !process.env.TEST_NGINX }, async () => {
  const ok = await fetch(`${base}/api/allinone/report?url=${encodeURIComponent("https://example.com/post/1")}&msg=${encodeURIComponent("[iOS v1.0.0] [게시물 신고] 기타 - 시험")}`);
  assert.equal(ok.status, 200);
  assert.equal((await ok.text()).trim(), "ok");
  assert.equal(ok.headers.get("cache-control"), "no-store");
  const empty = await fetch(`${base}/api/allinone/report?url=x`);
  assert.equal(empty.status, 400);
});
