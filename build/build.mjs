// Static build for opendev.agency — no dependencies, no framework.
//   node build/build.mjs
// Writes pre-rendered HTML for every generated page (the homepage index.html is hand-written),
// plus sitemap.xml, robots.txt, llms.txt and llms-full.txt. Generated files are committed, so
// Netlify keeps deploying the repo as-is with no build step.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layout, todos } from "./lib.mjs";
import { workPage, casePages } from "./pages/work.mjs";
import { extraPages, extraFiles } from "./pages/index.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const write = (rel, content) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
};

const pages = [workPage(), ...casePages(), ...extraPages()];

for (const p of pages) {
  if (p.title.length > 60) console.warn(`! title over 60 chars (${p.title.length}): ${p.path}`);
  if (p.description.length > 155) console.warn(`! description over 155 chars (${p.description.length}): ${p.path}`);
  write(p.path + "index.html", layout(p));
}

for (const [rel, content] of extraFiles(pages)) write(rel, content);

console.log(`built ${pages.length} pages`);
if (todos.size) {
  console.log(`\n${todos.size} open TODOs (shown as highlighted "TODO:" text in the pages):`);
  for (const t of [...todos].sort()) console.log("  - " + t);
}
