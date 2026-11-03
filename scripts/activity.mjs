// Commit activity across the product repositories, as a dated snapshot.
// Run locally (the repositories are siblings of this one; CI does not have them):
//   node scripts/activity.mjs
// Writes app/activity.json and public/images/activity-<date>.svg.
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const repos = [
  { dir: "../lotto/ranpick-web", name: "ranpick-web", product: "랜픽", platform: "Web" },
  { dir: "../lotto/ranpick-aos", name: "ranpick-aos", product: "랜픽", platform: "Android" },
  { dir: "../lotto/ranpick-ios", name: "ranpick-ios", product: "랜픽", platform: "iOS" },
  { dir: "../aioc/aioc-aos", name: "aioc-aos", product: "올인원 커뮤니티", platform: "Android" },
  { dir: "../aioc/aioc-ios", name: "aioc-ios", product: "올인원 커뮤니티", platform: "iOS" },
  { dir: "../meokko-web", name: "meokko-web", product: "머꼬", platform: "Web" },
  { dir: ".", name: "hohyeon-web", product: "hohyeon.dev", platform: "Web" },
];

const day = 86400000;
const iso = (time) => new Date(time).toISOString().slice(0, 10);
const today = Date.parse(`${new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" })}T00:00:00Z`);
// 53 columns of Sunday-to-Saturday weeks, the last column holding today.
const start = today - (52 * 7 + new Date(today).getUTCDay()) * day;

const perDay = new Map();
const rows = [];
for (const repo of repos) {
  const dir = path.resolve(root, repo.dir);
  if (!existsSync(path.join(dir, ".git"))) throw new Error(`Missing repository ${dir}`);
  const dates = execFileSync("git", ["-C", dir, "log", `--since=${iso(start)}T00:00:00+09:00`, "--date=short", "--format=%ad"], { encoding: "utf8" })
    .split("\n").filter(Boolean);
  for (const date of dates) perDay.set(date, (perDay.get(date) || 0) + 1);
  rows.push({ name: repo.name, product: repo.product, platform: repo.platform, commits: dates.length });
}

const asOf = iso(today);
const total = rows.reduce((sum, row) => sum + row.commits, 0);
const activeDays = [...perDay.values()].filter(Boolean).length;
// Days with at least one commit among the last 90 (today included)
const recentDays = 90;
const recentActive = [...perDay.keys()].filter((date) => Date.parse(`${date}T00:00:00Z`) > today - recentDays * day).length;
const level = (count) => (count === 0 ? 0 : count <= 3 ? 1 : count <= 8 ? 2 : count <= 16 ? 3 : 4);
const colours = ["#1d1d20", "#16432a", "#1f7a42", "#33b45e", "#5fe08a"];

const cell = 12, gap = 3, top = 18, step = cell + gap;
const parts = [];
let month = -1;
for (let time = start, index = 0; time <= today; time += day, index++) {
  const column = Math.floor(index / 7), row = index % 7, date = new Date(time);
  if (row === 0 && date.getUTCMonth() !== month && date.getUTCDate() <= 7 && column < 51) {
    month = date.getUTCMonth();
    parts.push(`<text x="${column * step}" y="11">${month + 1}월</text>`);
  }
  const count = perDay.get(iso(time)) || 0;
  parts.push(`<rect x="${column * step}" y="${top + row * step}" width="${cell}" height="${cell}" rx="3" fill="${colours[level(count)]}"/>`);
}
const width = 53 * step - gap, height = top + 7 * step - gap;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"><style>text{font:600 11px system-ui,-apple-system,sans-serif;fill:#8e8e93}</style>${parts.join("")}</svg>\n`;

const images = path.join(root, "public/images");
for (const file of await readdir(images)) if (/^activity-.*\.svg$/.test(file)) await rm(path.join(images, file));
await writeFile(path.join(images, `activity-${asOf}.svg`), svg);
await writeFile(path.join(root, "app/activity.json"), `${JSON.stringify({ asOf, total, activeDays, recentDays, recentActive, width, height, repos: rows }, null, 2)}\n`);
console.log(`activity ${asOf}: ${total} commits on ${activeDays} days (${recentActive} of the last ${recentDays}) across ${rows.length} repositories`);
