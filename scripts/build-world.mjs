// Bundles the world (world/main.js and the parts of three.js it uses) into one module the page
// loads after everything else: public/world.js. Not committed; made before every dev and build.
import { build } from "esbuild";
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
  legalComments: "eof", // three.js is MIT: its notice travels with the bundle
  metafile: true,
});
const [[, { bytes }]] = Object.entries(result.metafile.outputs);
console.log(`World: public/world.js ${bytes} B`);
