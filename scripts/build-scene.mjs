// Bundles the 3D scene (scene/main.js) with only the parts of three.js it uses into
// public/scene-3d.js. Runs before dev and build; the output is not committed (.gitignore).
// public/scene.js decides at runtime whether to load it at all.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const result = await build({
  absWorkingDir: root,
  entryPoints: ["scene/main.js"],
  outfile: "public/scene-3d.js",
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2020",
  legalComments: "eof", // three.js is MIT: keep its notice
  metafile: true,
  logLevel: "warning",
});
const bytes = Object.values(result.metafile.outputs)[0].bytes;
console.log(`3D scene: public/scene-3d.js ${bytes} B`);
