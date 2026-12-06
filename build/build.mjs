// Static build for opendev.agency — no dependencies, no framework.
//   node build/build.mjs
// Writes pre-rendered HTML for every generated page (the homepage index.html is hand-written),
// plus sitemap.xml, robots.txt, llms.txt and llms-full.txt. Generated files are committed, so
// GitHub Pages deploys the repo as-is with no build step.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layout, todos, enquiryDialog } from "./lib.mjs";
import { workPage, casePages } from "./pages/work.mjs";
import { extraPages, extraFiles } from "./pages/index.mjs";
import { homeSections, homeJsonLd } from "./pages/home.mjs";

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
  write(p.file || p.path + "index.html", layout(p));
}

for (const [rel, content] of extraFiles(pages)) write(rel, content);

// Homepage: hand-written index.html; the build fills the marked regions
const inject = (html, name, content) => {
  const re = new RegExp(`(<!-- build:${name} -->)[\\s\\S]*?(\\s*<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`index.html is missing the build:${name} markers`);
  return html.replace(re, `$1\n${content}$2`);
};
let home = readFileSync(join(ROOT, "index.html"), "utf8");
home = inject(home, "jsonld", "    " + homeJsonLd());
home = inject(home, "home", homeSections());
home = inject(home, "dialog", enquiryDialog(""));
writeFileSync(join(ROOT, "index.html"), home);

console.log(`built ${pages.length} pages`);
if (todos.size) {
  console.log(`\n${todos.size} open TODOs (shown as highlighted "TODO:" text in the pages):`);
  for (const t of [...todos].sort()) console.log("  - " + t);
}
