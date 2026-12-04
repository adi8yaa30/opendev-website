// Render a 1200x630 Open Graph image for every page into assets/og/.
//   cd build && npm install && node og.mjs
// Uses the installed Google Chrome via playwright-core (no browser download).
import { chromium } from "playwright-core";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { workPage, casePages, projects } from "./pages/work.mjs";
import { extraPages } from "./pages/index.mjs";
import { ORG } from "./site.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = ROOT + "assets/og/";
mkdirSync(OUT, { recursive: true });
const logo = "data:image/png;base64," + readFileSync(ROOT + "logo.png").toString("base64");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const strip = (s) => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();

const name = (path) => (path.replace(/\/$/, "") || "home").replace(/\//g, "-");

// title/kicker per page, pulled from the page's own hero
const cards = [{ file: "home", kicker: "AEO · WEB · AI DEVELOPMENT", title: "OpenDev", sub: ORG.entity }];
for (const p of [workPage(), ...casePages(), ...extraPages()]) {
  const h1 = (p.body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, p.title])[1].replace(/<span class="sr-only">[\s\S]*?<\/span>/g, "");
  const proj = p.path.startsWith("work/") && p.path !== "work/" ? projects.find((x) => `work/${x.slug}/` === p.path) : null;
  cards.push({
    file: name(p.path),
    kicker: proj ? `CASE STUDY · ${proj.client.toUpperCase()}` : (p.crumbs && p.crumbs.length > 2 ? p.crumbs[1].name.toUpperCase() : "OPENDEV"),
    title: strip(h1),
    sub: proj ? proj.outcome : p.description,
    bg: proj ? `data:${proj.image.endsWith(".svg") ? "image/svg+xml" : "image/webp"};base64,` + readFileSync(ROOT + proj.image.replace(/^\//, "")).toString("base64") : null,
  });
}

const html = (c) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&family=Rajdhani:wght@500&family=Share+Tech+Mono&display=block" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#02060f;color:#e9f3ff;font-family:Rajdhani,sans-serif;position:relative}
.bg{position:absolute;inset:0;background:${c.bg ? `url(${c.bg}) center/cover` : "none"};opacity:.38}
.shade{position:absolute;inset:0;background:${c.bg ? "linear-gradient(90deg,#02060f 0%,rgba(2,6,15,.92) 45%,rgba(2,6,15,.55) 100%)" : "radial-gradient(ellipse at 80% 0%,rgba(78,195,255,.16),transparent 60%)"}}
.grid{position:absolute;inset:0;background:radial-gradient(circle at 1px 1px,rgba(78,195,255,.09) 1px,transparent 1.5px) 0 0/28px 28px}
.frame{position:absolute;inset:26px;border:1px solid rgba(233,243,255,.12)}
.frame i{position:absolute;width:22px;height:22px;border-color:rgba(233,243,255,.6);border-style:solid}
.tl{top:-1px;left:-1px;border-width:1px 0 0 1px}.tr{top:-1px;right:-1px;border-width:1px 1px 0 0}.bl{bottom:-1px;left:-1px;border-width:0 0 1px 1px}.br{bottom:-1px;right:-1px;border-width:0 1px 1px 0}
.wrap{position:absolute;left:70px;right:70px;top:66px;bottom:66px;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;align-items:center}
.logo{width:56px;height:56px;border-radius:12px}
.mono{font-family:"Share Tech Mono",monospace;letter-spacing:.32em;text-transform:uppercase;font-size:17px;color:#4ec3ff}
.kicker{margin-top:auto;font-family:"Share Tech Mono",monospace;letter-spacing:.3em;font-size:16px;color:#8aa3c4;text-transform:uppercase;display:flex;align-items:center;gap:14px}
.kicker:before{content:"";width:10px;height:10px;background:#4ec3ff;transform:rotate(45deg);box-shadow:0 0 12px #4ec3ff}
h1{margin-top:18px;font-family:"Chakra Petch",sans-serif;font-weight:600;text-transform:uppercase;line-height:.95;color:#fff;font-size:${c.title.length > 34 ? 64 : c.title.length > 20 ? 80 : 104}px;max-width:960px}
p{margin-top:22px;font-size:25px;line-height:1.35;color:#8aa3c4;max-width:860px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
</style></head><body>
<div class="bg"></div><div class="shade"></div><div class="grid"></div>
<div class="frame"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div>
<div class="wrap">
  <div class="top"><img class="logo" src="${logo}"><span class="mono">OPENDEV.AGENCY</span></div>
  <div class="kicker">${esc(c.kicker)}</div>
  <h1>${esc(c.title)}</h1>
  <p>${esc(c.sub)}</p>
</div></body></html>`;

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const c of cards) {
  await page.setContent(html(c), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${OUT}${c.file}.jpg`, type: "jpeg", quality: 82 });
}
await browser.close();
console.log(`og images: ${cards.length} → assets/og/`);
