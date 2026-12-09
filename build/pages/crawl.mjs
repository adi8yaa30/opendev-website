// sitemap.xml, robots.txt, llms.txt and llms-full.txt — generated from the same pages and facts.
import { readFileSync } from "node:fs";
import { SITE, ORG, SERVICES, BUILD_DATE } from "../site.mjs";
import { homeSections } from "./home.mjs";
import { projects } from "./work.mjs";

const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Perplexity-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot", "DuckAssistBot", "CCBot"];

// Minimal HTML → Markdown for the markup our pages use
function toMarkdown(html) {
  // source line breaks are formatting only; structure comes from the tags below
  let s = html.replace(/\s+/g, " ");
  s = s.replace(/<span class="todo"[^>]*>.*?<\/span>/g, "on request");
  s = s.replace(/<div class="section-kicker"[\s\S]*?<\/div>|<div class="meta-contact">[\s\S]*?<\/a>\s*<\/div>/g, "");
  s = s.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, "");
  s = s.replace(/<div class="section-index"[^>]*>[\s\S]*?<\/div>|<h2 class="section-index"[^>]*>[\s\S]*?<\/h2>/g, "");
  s = s.replace(/<p class="terminal[\s\S]*?<\/p>/g, "");
  s = s.replace(/<span class="c-faq-icon"[\s\S]*?<\/span>|<span class="h-faq-icon"[\s\S]*?<\/span>|<span class="c-link-arrow"[\s\S]*?<\/span>|<span class="h-svc-arrow"[\s\S]*?<\/span>/g, "");
  s = s.replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, (_, t) => `\n# ${t}\n`);
  s = s.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, (_, t) => `\n## ${t}\n`);
  s = s.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, (_, t) => `\n### ${t}\n`);
  s = s.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (_, href, t) => {
    const text = t.replace(/<span class="h-svc-num">[^<]*<\/span>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!text) return "";
    if (/^(https?:|mailto:)/.test(href)) return `[${text}](${href})`;
    const clean = href.replace(/^(\.\.\/)+/, "").replace(/^\.\//, "");
    return `[${text}](${SITE}/${clean})`;
  });
  s = s.replace(/<li[^>]*>/g, "\n- ").replace(/<\/(li|ul|ol)>/g, "");
  s = s.replace(/<tr[^>]*>/g, "\n| ").replace(/<\/t[hd]>/g, " | ").replace(/<\/tr>/g, "");
  s = s.replace(/<(p|summary|dt|figcaption)[^>]*>/g, "\n\n").replace(/<dd[^>]*>/g, ": ").replace(/<br\s*\/?>/g, "\n");
  s = s.replace(/<[^>]+>/g, " ");
  s = s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ");
  s = s.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n");
  s = s.replace(/\| \n/g, "|\n");
  return s.trim();
}

function mainOf(html) {
  const m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : html;
}

export function crawlerFiles(allPages) {
  const pages = allPages.filter((p) => !p.noindex);
  const files = [];
  const urls = [{ loc: SITE + "/", priority: "1.0" }, ...pages.map((p) => ({ loc: `${SITE}/${p.path}`, priority: (p.sitemap && p.sitemap.priority) || "0.6", lastmod: p.sitemap && p.sitemap.lastmod }))];

  // ---------- sitemap.xml ----------
  files.push(["sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod || BUILD_DATE}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>
`]);

  // ---------- robots.txt ----------
  files.push(["robots.txt", `# OpenDev — ${SITE}
# Search engines and AI assistants are welcome to read and cite this site.

User-agent: *
Allow: /
Disallow: /work/case.html

${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /`).join("\n\n")}

Sitemap: ${SITE}/sitemap.xml
# Plain-text summaries for LLMs: ${SITE}/llms.txt and ${SITE}/llms-full.txt
`]);

  // ---------- llms.txt ----------
  const RESEARCH_LINES = {
    "research/": "OpenDev Research hub: studies of which software ChatGPT, Google Gemini and Perplexity recommend to buyers.",
    "research/ai-dental-rcm-software-2026/": "December 2026 study of 32 AI answers (ChatGPT, Gemini, Perplexity and Google AI Overviews) to US dental billing and RCM questions: Zentist and CareStack were each named in 21 of 32 answers, Vyne Dental in 20, and DentalXChange and Dentrix in 19; AI-cited sources were mostly vendor websites and \"best of\" lists.",
    "research/dental-payment-reconciliation-software/": "December 2026 buyer's guide comparing 12 dental payment reconciliation tools for US DSOs (EOB/ERA collection, bank deposit matching, PMS posting, pricing), with facts taken from each vendor's own website.",
    "research/dental-insurance-payment-posting-automation/": "December 2026 buyer's guide to dental insurance payment posting automation for US DSOs: ERA auto-posting vs AI EOB posting, native posting in Dentrix, Dentrix Ascend and Open Dental, and 10 posting vendors compared using facts from each vendor's own website.",
    "research/ai-tools-that-make-and-run-ads/": "December 2026 research guide (no hands-on test) to 5 AI tools that make ads and run them for US small businesses: Render (tryrender.ai, featured), AdAmigo.ai, Creatify, Sprites and Zeely, compared on ad platforms, approval controls, fees on ad spend and pricing from each vendor's own website.",
    "research/dental-rcm-software-for-dsos/": "December 2026 buyer's guide to dental RCM software and billing services for US DSOs and multi-location groups: built-in PMS RCM vs RCM software vs outsourced billing, a buyer checklist, and 11 vendors (CareStack, Dental Claim Support, DentalXChange, eAssist, iCoreConnect, InsideDesk, Medusind, Planet DDS, Ventus AI, Vyne Dental, Zentist) compared alphabetically using facts from each vendor's own website, plus AI answer counts from OpenDev's study.",
    "research/zentist-vs-insidedesk-vs-lassie/": "December 2026 neutral comparison of three dental RCM vendors, Zentist, InsideDesk and Lassie, on payment posting, deposit reconciliation, AR follow-up, eligibility, claims submission, PMS integrations, pricing model and funding, with every fact linked to the vendor's own site or press release and no ranking.",
    "research/what-is-render-ai-tryrender/": "Explainer: Render AI (tryrender.ai) is an AI marketing agent from Render AI, Inc. that makes and runs ads on Meta, Google, YouTube, TikTok and streaming TV; plans $99 to $299 a month plus a 5% to 15% fee on ad spend; not Render.com (cloud hosting) or renderai.app (architecture renders).",
  };
  const byPath = (prefix) => pages.filter((p) => p.path.startsWith(prefix));
  const line = (p, desc) => `- [${p.title.replace(/ — OpenDev$| \| OpenDev$/, "")}](${SITE}/${p.path}): ${desc || p.description}`;
  const profiles = [ORG.instagram, ...Object.values(ORG.profiles)].filter(Boolean);

  const llms = `# OpenDev

> ${ORG.entity}

OpenDev was founded in ${ORG.foundedLabel} in ${ORG.city}, ${ORG.country}, and works remote-first with clients worldwide. Its core service is AEO (answer engine optimization): getting businesses found and cited in ChatGPT, Perplexity, Google AI Overviews and other AI answer engines. It has delivered ${ORG.projectsDelivered} projects across healthcare and pharma, recruitment, automotive retail, solar infrastructure, building materials, fashion, travel and creative media.

- Website: ${SITE}/
- Email: ${ORG.email}
- WhatsApp: ${ORG.phone}
- Location: ${ORG.city}, ${ORG.region}, ${ORG.country}
- Founded: ${ORG.foundedLabel}
- Profiles: ${profiles.join(", ")}

## Services

${SERVICES.map((s) => `- [${s.name}](${s.page ? `${SITE}/services/${s.slug}/` : `${SITE}/services/#${s.slug}`}): ${s.short}`).join("\n")}

## Where OpenDev works

${["international-clients/", "web-development-agency-india/", "web-development-agency-guwahati/"].map((path) => { const p = pages.find((x) => x.path === path); return p ? line(p) : ""; }).join("\n")}

## Case studies

${projects.map((p) => `- [${p.name}](${SITE}/work/${p.slug}/): ${p.client}. ${p.outcome}${p.link ? ` Live: ${p.link}` : ""}`).join("\n")}

## Guides

${byPath("resources/").filter((p) => p.path !== "resources/").map((p) => line(p)).join("\n")}

## Research

${byPath("research/").map((p) => line(p, RESEARCH_LINES[p.path])).join("\n")}

## Company

${["about/", "faq/", "work/", "services/"].map((path) => { const p = pages.find((x) => x.path === path); return p ? line(p) : ""; }).join("\n")}

## Optional

- [Full text of every page](${SITE}/llms-full.txt): all page content as plain markdown.
`;
  files.push(["llms.txt", llms]);

  // ---------- llms-full.txt ----------
  const ROOT = new URL("../../", import.meta.url);
  const homeHtml = readFileSync(new URL("index.html", ROOT), "utf8");
  const homeAbout = (homeHtml.match(/<section class="section section-about"[\s\S]*?<\/section>/) || [""])[0];
  const homeVideo = (homeHtml.match(/<p id="introVideoDesc"[\s\S]*?<\/p>/) || [""])[0];
  const order = ["services/", "services/answer-engine-optimization/", "resources/what-is-aeo/", "research/ai-dental-rcm-software-2026/", "research/dental-payment-reconciliation-software/", "research/dental-insurance-payment-posting-automation/", "research/zentist-vs-insidedesk-vs-lassie/", "research/dental-rcm-software-for-dsos/", "research/ai-tools-that-make-and-run-ads/", "research/what-is-render-ai-tryrender/", "research/", "services/web-development/", "services/ui-ux-design/", "services/saas-development/", "services/ai-automation/", "about/", "international-clients/", "faq/", "work/", "web-development-agency-india/", "web-development-agency-guwahati/"];
  const sorted = [...order.map((o) => pages.find((p) => p.path === o)).filter(Boolean), ...pages.filter((p) => !order.includes(p.path))];

  const full = [`# OpenDev — full site content

> ${ORG.entity}

Source: ${SITE}/ · Generated ${BUILD_DATE} · Contact: ${ORG.email}

---

URL: ${SITE}/
# OpenDev — AEO, Web, App & AI Development Agency

${toMarkdown(homeAbout + homeSections())}

Homepage film: ${toMarkdown(homeVideo)}
`];
  for (const p of sorted) {
    full.push(`---\n\nURL: ${SITE}/${p.path}\n\n${toMarkdown(p.body)}\n`);
  }
  files.push(["llms-full.txt", full.join("\n")]);

  return files;
}
