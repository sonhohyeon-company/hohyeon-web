import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import subsetFont from "subset-font";

const root = fileURLToPath(new URL("../", import.meta.url));
async function sourceText(directory, skip = "") {
  const parts = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) { if (filename !== skip) parts.push(await sourceText(filename, skip)); }
    else if (/\.(tsx?|css|txt)$/.test(entry.name)) {
      parts.push(await readFile(filename, "utf8"));
    }
  }
  return parts.join("\n");
}

// Rebuilt whenever copy changes; includes Korean copy, Latin, CSS symbols and years.
// Code comments are never rendered, so their characters stay out of the font.
const withoutComments = (text) =>
  text.replace(/\{?\/\*[\s\S]*?\*\/\}?/g, "").replace(/(^|[^:"'])\/\/.*$/gm, "$1");
// The toys' own messages (public/toys.js) are shown on the home page too. The legal pages set
// their own font (below), so their text stays out of this one.
const homeText = (await sourceText(path.join(root, "app"), path.join(root, "app/legal"))) + (await readFile(path.join(root, "public/toys.js"), "utf8"));
const characters = [...new Set(withoutComments(homeText))]
  .sort()
  .join("");
const font = await subsetFont(
  await readFile(path.join(root, "assets/fonts/PretendardVariable.woff2")),
  characters,
  {
    targetFormat: "woff2",
    variationAxes: { wght: { min: 400, max: 800 } },
    preserveNameIds: [0, 13, 14],
  },
);
await mkdir(path.join(root, "app/fonts"), { recursive: true });
await writeFile(path.join(root, "app/fonts/pretendard-subset.woff2"), font);
// Satori supports static WOFF, not WOFF2; social cards use the same typeface.
const socialFont = await subsetFont(
  await readFile(path.join(root, "assets/fonts/PretendardVariable.woff2")),
  characters,
  {
    targetFormat: "woff",
    variationAxes: { wght: 700 },
    preserveNameIds: [0, 13, 14],
  },
);
await writeFile(path.join(root, "app/fonts/pretendard-social.woff"), socialFont);
// Legal documents (content/, rendered by app/legal) need many more Korean characters.
// They load their own subset from app/legal/layout.tsx so the home page font stays compact.
const legalCharacters = [
  ...new Set(
    (await sourceText(path.join(root, "content"))) +
      withoutComments(await sourceText(path.join(root, "app/legal"))),
  ),
]
  .sort()
  .join("");
const legalFont = await subsetFont(
  await readFile(path.join(root, "assets/fonts/PretendardVariable.woff2")),
  legalCharacters,
  {
    targetFormat: "woff2",
    variationAxes: { wght: { min: 400, max: 700 } },
    preserveNameIds: [0, 13, 14],
  },
);
await writeFile(path.join(root, "app/fonts/pretendard-legal.woff2"), legalFont);
console.log(
  `Local variable font: ${characters.length} characters, ${(font.length / 1024).toFixed(1)} KiB; legal ${legalCharacters.length} characters, ${(legalFont.length / 1024).toFixed(1)} KiB.`,
);
