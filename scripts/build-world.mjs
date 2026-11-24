// Bundles the world (world/main.js and the parts of three.js it uses) into one module the page
// loads after everything else: public/world.js. Not committed; made before every dev and build.
import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const result = await build({
  absWorkingDir: root,
  entryPoints: ["world/main.js"],
  outfile: "public/world.js",
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
  legalComments: "eof",
  // three.js is MIT: its copyright and permission notice travel with the bundle
  footer: { js: `/*\nthree.js\n\n${(await readFile(new URL("../node_modules/three/LICENSE", import.meta.url), "utf8")).trim()}\n*/` },
  metafile: true,
});
const [[, { bytes }]] = Object.entries(result.metafile.outputs);
console.log(`World: public/world.js ${bytes} B`);
