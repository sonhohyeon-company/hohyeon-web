import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import subsetFont from "subset-font";

const root = fileURLToPath(new URL("../", import.meta.url));
async function sourceText(directory) {
  const parts = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) parts.push(await sourceText(filename));
    else if (/\.(tsx?|css)$/.test(entry.name)) {
      parts.push(await readFile(filename, "utf8"));
    }
  }
  return parts.join("\n");
}

// Rebuilt whenever copy changes; includes Korean copy, Latin, CSS symbols and years.
const characters = [...new Set(await sourceText(path.join(root, "app")))]
  .sort()
  .join("");
const font = await subsetFont(
  await readFile(path.join(root, "assets/fonts/PretendardVariable.woff2")),
  characters,
  {
    targetFormat: "woff2",
    variationAxes: { wght: { min: 400, max: 700 } },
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
    variationAxes: { wght: 600 },
    preserveNameIds: [0, 13, 14],
  },
);
await writeFile(path.join(root, "app/fonts/pretendard-social.woff"), socialFont);
console.log(
  `Local variable font: ${characters.length} characters, ${(font.length / 1024).toFixed(1)} KiB.`,
);
