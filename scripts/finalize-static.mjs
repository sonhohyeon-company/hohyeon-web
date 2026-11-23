import { readFile, readdir, writeFile, unlink } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { parse, parseFragment, serialize } from "parse5";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "out");
const designContract = (
  await readFile(path.join(root, "docs/design-contract.txt"), "utf8")
).trim();
if (!designContract || designContract.includes("--")) {
  throw new Error("Design contract must be nonempty, valid HTML comment text");
}
async function filesIn(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await filesIn(filename)));
    else files.push(filename);
  }
  return files;
}

// Native gallery enhancement is separate from React. Refuse Client Components
// instead of silently breaking them when removing framework hydration scripts.
for (const filename of await filesIn(path.join(root, "app"))) {
  if (!/\.(tsx?|jsx?)$/.test(filename)) continue;
  const source = await readFile(filename, "utf8");
  if (/^[\s]*["']use client["']/m.test(source)) {
    throw new Error(
      `Static-only contract: Client Component found in ${filename}`,
    );
  }
}

function clean(node) {
  if (!node.childNodes) return;
  node.childNodes = node.childNodes.filter((child) => {
    const attr = (name) =>
      child.attrs?.find((item) => item.name === name)?.value;
    // Keep search-engine structured data, remove framework runtime/RSC scripts.
    if (child.tagName === "script" && attr("type") !== "application/ld+json")
      return false;
    if (child.nodeName === "#comment" && child.data.startsWith("\nDESIGN_CONTRACT\n"))
      return false;
    if (
      child.tagName === "link" &&
      (attr("as") === "script" || attr("rel") === "modulepreload")
    )
      return false;
    clean(child);
    return true;
  });
}

function collect(node, predicate, result = []) {
  if (predicate(node)) result.push(node);
  for (const child of node.childNodes || []) collect(child, predicate, result);
  return result;
}

let files = await filesIn(output);
let htmlCount = 0;
for (const filename of files) {
  if (!filename.endsWith(".html")) continue;
  const document = parse(await readFile(filename, "utf8"));
  clean(document);
  const body = collect(document, (node) => node.tagName === "body")[0];
  if (!body) throw new Error(`Missing document body: ${filename}`);
  body.childNodes.unshift({
    nodeName: "#comment",
    data: `\nDESIGN_CONTRACT\n${designContract}\n`,
    parentNode: body,
  });
  // Add native enhancement only after framework hydration has been removed.
  // Next dev loads the same script with afterInteractive after hydration.
  if (collect(body, (node) => node.attrs?.some((attr) => attr.name === "data-gallery")).length) {
    const script = parseFragment(
      '<script src="/gallery.js" defer data-static-script="gallery"></script>',
    ).childNodes[0];
    script.parentNode = body;
    body.childNodes.push(script);
  }
  // The toys (letter blocks, the draw, gathering posts, asking 꽥꼬) wake only where a page has one.
  if (collect(body, (node) => node.attrs?.some((attr) => attr.name === "data-toy")).length) {
    const script = parseFragment('<script src="/toys.js" defer data-static-script="toys"></script>').childNodes[0];
    script.parentNode = body;
    body.childNodes.push(script);
  }
  // The stage (the letter blocks as real blocks, public/stage.js) only where a page has one.
  if (collect(body, (node) => node.attrs?.some((attr) => attr.name === "data-stage")).length) {
    const script = parseFragment('<script src="/stage.js" defer data-static-script="stage"></script>').childNodes[0];
    script.parentNode = body;
    body.childNodes.push(script);
  }
  // A page with its own native script names it on an element (app/reports/allinone/page.tsx).
  for (const node of collect(body, (item) => item.attrs?.some((attr) => attr.name === "data-page-script"))) {
    const src = node.attrs.find((attr) => attr.name === "data-page-script").value;
    const script = parseFragment(`<script src="${src}" defer></script>`).childNodes[0];
    script.parentNode = body;
    body.childNodes.push(script);
  }
  // Inline the small stylesheet to remove a render-blocking request.
  async function inlineStyles(node) {
    for (const child of [...(node.childNodes || [])]) {
      const attrs = Object.fromEntries(
        (child.attrs || []).map((item) => [item.name, item.value]),
      );
      if (child.tagName === "link" && attrs.rel === "stylesheet") {
        if (!attrs.href.startsWith("/_next/static/"))
          throw new Error("Expected local stylesheet");
        const cssPath = path.resolve(output, `.${attrs.href}`);
        if (!cssPath.startsWith(output + path.sep))
          throw new Error("Stylesheet outside export");
        let css = await readFile(cssPath, "utf8");
        css = css.replace(/url\(([^)]+)\)/g, (match, value) => {
          const url = value.replace(/^["']|["']$/g, "");
          if (/^(data:|https?:|\/)/.test(url)) return match;
          return `url(${new URL(url, `https://static.local${attrs.href}`).pathname})`;
        });
        const style = parseFragment(`<style>${css}</style>`).childNodes[0];
        style.parentNode = node;
        node.childNodes.splice(node.childNodes.indexOf(child), 1, style);
      } else await inlineStyles(child);
    }
  }
  await inlineStyles(document);
  await writeFile(filename, serialize(document));
  htmlCount++;
}

// Remove individual unused build artifacts, never directories or source assets.
const retained = [];
for (const filename of files) {
  const relative = path.relative(output, filename).split(path.sep).join("/");
  const runtime =
    relative.startsWith("_next/") && /\.js(?:\.map)?$/.test(relative);
  const payload =
    /^(?:index|_not-found)\.txt(?:\.gz)?$/.test(relative) ||
    /^__next.*\.txt(?:\.gz)?$/.test(relative) ||
    /^_not-found\/.*\.txt(?:\.gz)?$/.test(relative);
  if (runtime || payload) {
    if (!filename.startsWith(output + path.sep))
      throw new Error("Artifact outside export");
    await unlink(filename);
  } else retained.push(filename);
}
files = retained;

// Ship the native scripts without their whole-line comments (the source in public/ keeps them; a
// line starting with // is never inside a string in these files).
for (const name of ["gallery.js", "toys.js", "stage.js"]) {
  const file = path.join(output, name);
  const code = await readFile(file, "utf8");
  await writeFile(file, code.split("\n").filter((line) => !/^\s*\/\//.test(line)).join("\n"));
}
// The stage also ships without its indentation (its only multi-line strings are shaders, where
// leading space means nothing).
{
  const file = path.join(output, "stage.js");
  await writeFile(file, (await readFile(file, "utf8")).split("\n").map((line) => line.trimStart()).join("\n"));
}

// Compress at build time. Nginx serves the existing gzip bytes without spending
// CPU compressing each request. Images and WOFF2 are already compressed.
for (const filename of files) {
  if (!/\.(html|css|js|svg|xml|txt|json)$/.test(filename)) continue;
  await writeFile(
    `${filename}.gz`,
    gzipSync(await readFile(filename), { level: 9 }),
  );
}
const homepage = await readFile(path.join(output, "index.html"));
console.log(
  `Static export: ${htmlCount} HTML pages; home ${homepage.length} B / ${gzipSync(homepage).length} B gzip; native gallery only, no framework runtime.`,
);
