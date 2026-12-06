#!/usr/bin/env node
// Submit opendev.agency URLs to IndexNow (Bing, Yandex, Seznam, Naver and others).
// Node 18+, no dependencies.
//
//   node scripts/indexnow.mjs URL1 URL2 ...   submit only these URLs
//   node scripts/indexnow.mjs --all           every <loc> in sitemap.xml
//   node scripts/indexnow.mjs --changed       sitemap URLs with <lastmod> today or yesterday (UTC)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const HOST = "opendev.agency";
const KEY = "51ae6680c1f2fb5e13f881030269a327";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const MAX_URLS = 10000;
const ROOT = fileURLToPath(new URL("..", import.meta.url));

const MEANING = {
  200: "OK: URLs submitted.",
  202: "Accepted: URLs received; the key is still being validated.",
  400: "Bad request: invalid format.",
  403: "Forbidden: key not valid (key file missing or its content does not match).",
  422: "Unprocessable: URLs do not belong to the host, or the key does not match the protocol.",
  429: "Too many requests: possible spam, try again later.",
};

function readSitemap() {
  const xml = readFileSync(ROOT + "sitemap.xml", "utf8");
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: (block.match(/<loc>\s*([^<]+?)\s*<\/loc>/) || [])[1],
    lastmod: (block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/) || [])[1] || "",
  })).filter((u) => u.loc);
}

function isOwnUrl(u) {
  try {
    const url = new URL(u);
    return (url.protocol === "https:" || url.protocol === "http:") && url.hostname === HOST;
  } catch {
    return false;
  }
}

const args = process.argv.slice(2);
let urls;
if (args.includes("--all")) {
  urls = readSitemap().map((u) => u.loc);
} else if (args.includes("--changed")) {
  const day = (offset) => new Date(Date.now() - offset * 864e5).toISOString().slice(0, 10);
  const recent = new Set([day(0), day(1)]);
  urls = readSitemap().filter((u) => recent.has(u.lastmod.slice(0, 10))).map((u) => u.loc);
} else if (args.length && !args.some((a) => a.startsWith("--"))) {
  urls = args;
} else {
  console.error("Usage: node scripts/indexnow.mjs URL1 URL2 ... | --all | --changed");
  process.exit(2);
}

const skipped = urls.filter((u) => !isOwnUrl(u));
if (skipped.length) console.warn(`Skipping ${skipped.length} URL(s) not on ${HOST}:\n  ${skipped.join("\n  ")}`);
let urlList = [...new Set(urls.filter(isOwnUrl))];
if (urlList.length > MAX_URLS) {
  console.warn(`Only the first ${MAX_URLS} of ${urlList.length} URLs are sent.`);
  urlList = urlList.slice(0, MAX_URLS);
}

if (!urlList.length) {
  console.log("No URLs to submit.");
  process.exit(0);
}

console.log(`Submitting ${urlList.length} URL(s) to IndexNow:\n  ${urlList.join("\n  ")}`);
try {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });
  console.log(`HTTP ${res.status}: ${MEANING[res.status] || "Unexpected response."}`);
  if (res.status !== 200 && res.status !== 202) {
    const text = await res.text().catch(() => "");
    if (text) console.log(text.slice(0, 500));
    process.exit(1);
  }
} catch (err) {
  console.error("Request failed:", err.message);
  process.exit(1);
}
