// /work/ archive + /work/<slug>/ case studies, pre-rendered from projects.json.
// Markup mirrors work/work.js exactly so the JS can adopt it without re-rendering.
import { readFileSync } from "node:fs";
import { esc, pad, todo, clip, ORG_ID } from "../lib.mjs";
import { SITE, ORG, INDUSTRIES } from "../site.mjs";

const data = JSON.parse(readFileSync(new URL("../../projects.json", import.meta.url)));
export const projects = data.projects.filter((p) => !p.hidden);

const filtersFor = (p) => Array.from(new Set(p.tags.map((t) => data.tagToFilter[t]).filter(Boolean)));
const statusHTML = (status) => {
  if (!status) return "";
  const cls = { LIVE: "status-live", CONCEPT: "status-concept", "IN PROGRESS": "status-progress" }[status] || "";
  return `<span class="status ${cls}">${esc(status)}</span>`;
};
const asset = (up, path) => up + path.replace(/^\//, "");
const mediaHTML = (up, p, { eager = false, big = false } = {}) => `
    <img src="${esc(asset(up, p.image))}" alt="${esc(p.alt)}" width="1600" height="1000"
      ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
      sizes="${big ? "100vw" : "(max-width: 760px) 100vw, 60vw"}" />`;
const placeholderLabel = (src) => `ASSET PENDING · ${src}`;
const caseHref = (up, slug) => `${up}work/${slug}/`;
const year = (p) => {
  if (p.yearConfirmed === false) todo(`confirm year for ${p.name} (currently ${p.year})`);
  return esc(p.year);
};

// same editorial rhythm as work.js assignSizes()
const SIZE_PATTERN = [["span-7"], ["span-5", "is-offset"], ["span-4"], ["span-4", "is-offset"], ["span-4"], ["span-5", "is-offset"], ["span-7"]];
function sizeFor(i, n) {
  let size = SIZE_PATTERN[i % SIZE_PATTERN.length];
  const pos = i % SIZE_PATTERN.length;
  const rowStart = i - (pos - 2);
  if (pos >= 2 && pos <= 4 && n - rowStart < 3) size = n - rowStart === 1 ? ["span-7"] : pos === 3 ? ["span-6", "is-offset"] : ["span-6"];
  return size.join(" ");
}

export const creativeWork = (p) => {
  const o = {
    "@type": "CreativeWork",
    "@id": `${SITE}/work/${p.slug}/#work`,
    name: p.name,
    url: `${SITE}/work/${p.slug}/`,
    description: p.outcome,
    image: SITE + p.image,
    dateCreated: p.year,
    keywords: p.tags.join(", "),
    about: p.client,
    creator: { "@id": ORG_ID },
    genre: p.role,
  };
  if (p.link) o.sameAs = p.link;
  return o;
};

export function workPage() {
  const up = "../";
  const idx = (p) => projects.indexOf(p) + 1;
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => p !== featured);
  const used = new Set(projects.flatMap(filtersFor));
  const filters = data.filters.filter((f) => f.id === "all" || used.has(f.id));

  const featuredHTML = featured ? `
    <div class="reveal" data-card data-filters="${filtersFor(featured).join(" ")}">
      <a class="w-featured fx-target" href="${caseHref(up, featured.slug)}" data-cursor="view" data-readout="OPENING CASE FILE">
        <div class="media" data-placeholder="${esc(placeholderLabel(featured.image))}">
          <div class="media-inner">
            ${mediaHTML(up, featured, { eager: true, big: true })}
            ${featured.video ? `<video muted loop playsinline preload="none" data-src="${esc(asset(up, featured.video))}" aria-hidden="true"></video>` : ""}
          </div>
          <div class="w-featured-kicker">
            <span class="status status-live">FEATURED CASE</span>
            ${statusHTML(featured.status)}
          </div>
          <span class="card-cta" aria-hidden="true">VIEW CASE <span>→</span></span>
        </div>
        <div class="w-featured-info">
          <span class="card-index">${pad(idx(featured))}</span>
          <div>
            <h2 class="w-featured-name">${esc(featured.name)}</h2>
            <p class="card-client">${esc(featured.client)} · ${year(featured)}</p>
          </div>
          <div>
            <p class="card-outcome">${esc(featured.outcome)}</p>
            <div class="card-tags">${featured.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
          </div>
        </div>
      </a>
    </div>` : "";

  const cards = rest.map((p, i) => `
    <li class="card reveal ${sizeFor(i, rest.length)}" data-card data-filters="${filtersFor(p).join(" ")}">
      <a class="card-link fx-target" href="${caseHref(up, p.slug)}" data-cursor="view" data-readout="OPENING CASE FILE">
        <div class="media" data-placeholder="${esc(placeholderLabel(p.image))}">
          ${mediaHTML(up, p)}
          ${p.video ? `<video muted loop playsinline preload="none" data-src="${esc(asset(up, p.video))}" aria-hidden="true"></video>` : ""}
          ${p.status ? `<span class="card-status">${statusHTML(p.status)}</span>` : ""}
          <span class="card-cta" aria-hidden="true">VIEW CASE <span>→</span></span>
        </div>
        <div class="card-head">
          <span class="card-index">${pad(idx(p))}</span>
          <h3 class="card-name">${esc(p.name)}</h3>
          <span class="card-year">${year(p)}</span>
        </div>
        <p class="card-client">${esc(p.client)}</p>
        <p class="card-outcome">${esc(p.outcome)}</p>
        <div class="card-tags">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      </a>
    </li>`).join("");

  const n = projects.length;
  const body = `
      <!-- HERO -->
      <section class="w-hero w-wrap" aria-labelledby="workTitle">
        <div class="w-hero-top">
          <div class="section-index" data-type>02 / WORK</div>
          <div class="meta-tag">${esc(ORG.projectsDelivered)} PROJECTS · 2025—2026 / INDIA</div>
        </div>
        <h1 class="w-hero-title" id="workTitle">
          <span class="w-line"><span class="w-line-inner">Work that</span></span>
          <span class="w-line"><span class="w-line-inner title-accent">Shipped</span></span>
          <span class="sr-only"> — web, app and AI projects by OpenDev</span>
        </h1>
        <div class="w-hero-foot">
          <p class="w-hero-sub">
            Websites, 3D experiences &amp; AI systems built from Guwahati for brands that want to be remembered.
          </p>
          <p class="terminal" aria-label="Loading archive">
            <span class="terminal-prefix">&gt; </span><span data-type>LOADING ARCHIVE</span><span class="terminal-cursor">_</span>
          </p>
        </div>
      </section>

      <section class="w-wrap c-intro">
        <p class="c-answer">OpenDev's portfolio covers ${n} live and in-progress projects across healthcare, recruitment, automotive, solar infrastructure, building materials, fashion, travel and creative media: corporate websites, immersive 3D and motion sites, product launch pages and an in-house AI sales agent. Each one links to a case study with the brief, approach, build and outcome.</p>
      </section>

      <!-- FILTERS -->
      <section class="w-filters-wrap w-wrap" aria-label="Filter projects">
        <div class="w-filters" role="group" aria-label="Filter by category" id="filters">${filters
          .map((f) => `<button type="button" class="chip fx-target" data-filter="${esc(f.id)}" aria-pressed="${f.id === "all"}">${esc(f.label)}</button>`)
          .join("")}</div>
        <p class="w-count" id="workCount" aria-live="polite">SHOWING ${pad(n)} / ${pad(n)}</p>
      </section>

      <!-- FEATURED + GRID (pre-rendered from projects.json) -->
      <section class="w-wrap" aria-label="Featured project" id="featured">${featuredHTML}</section>
      <section class="w-wrap" aria-label="Projects">
        <ol class="w-grid" id="grid" data-prerendered="1">${cards}
        </ol>
      </section>

      <!-- CAPABILITIES MARQUEE -->
      <section class="w-marquee" aria-label="Capabilities">
        <ul class="sr-only">
          <li>Websites</li><li>SaaS</li><li>AI automations</li><li>3D web</li><li>Motion</li><li>Brand systems</li>
        </ul>
        <div class="w-marquee-track" aria-hidden="true">
          <div class="w-marquee-group">
            <span>WEBSITES</span><i>·</i><span>SAAS</span><i>·</i><span>AI AUTOMATIONS</span><i>·</i>
            <span>3D WEB</span><i>·</i><span>MOTION</span><i>·</i><span>BRAND SYSTEMS</span><i>·</i>
          </div>
          <div class="w-marquee-group">
            <span>WEBSITES</span><i>·</i><span>SAAS</span><i>·</i><span>AI AUTOMATIONS</span><i>·</i>
            <span>3D WEB</span><i>·</i><span>MOTION</span><i>·</i><span>BRAND SYSTEMS</span><i>·</i>
          </div>
        </div>
      </section>

      <!-- NUMBERS -->
      <section class="w-numbers w-wrap" aria-labelledby="numbersLabel">
        <h2 class="section-index" id="numbersLabel" data-type>03 / BY THE NUMBERS</h2>
        <dl class="w-stats">
          <div class="w-stat reveal">
            <dt>Projects shipped</dt>
            <dd><span data-count="${parseInt(ORG.projectsDelivered, 10)}">${parseInt(ORG.projectsDelivered, 10)}</span><span class="w-stat-suffix">+</span></dd>
          </div>
          <div class="w-stat reveal">
            <dt>Industries served</dt>
            <dd><span data-count="${INDUSTRIES.length}">${INDUSTRIES.length}</span></dd>
          </div>
          <div class="w-stat reveal">
            <dt>Transmitting since</dt>
            <dd><span class="w-stat-prefix">DEC&nbsp;</span><span data-count="2025" data-from="2015">2025</span></dd>
          </div>
          <div class="w-stat reveal">
            <dt>Reach</dt>
            <dd class="w-stat-text">INDIA <span class="title-accent">→</span> EVERYWHERE</dd>
          </div>
        </dl>
      </section>`;

  return {
    path: "work/",
    kind: "work",
    nav: "work",
    title: "Work & Case Studies — OpenDev | Web, App & AI Agency",
    ogTitle: "Work that Shipped — OpenDev case studies",
    description: `Case studies from OpenDev, a Guwahati web & AI agency: ${n} websites, 3D experiences, SaaS and AI projects for brands across India.`,
    crumbs: [{ name: "Home", path: "" }, { name: "Work", path: "work/" }],
    pageType: "CollectionPage",
    jsonld: [{
      "@type": "ItemList",
      "@id": `${SITE}/work/#list`,
      name: "OpenDev case studies",
      numberOfItems: n,
      itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/work/${p.slug}/`, name: p.name })),
    }, ...projects.map(creativeWork)],
    body: body + ctaBlock(up),
    sitemap: { priority: "0.9" },
  };
}

function ctaBlock(up) {
  return `

      <!-- CTA -->
      <section class="w-cta w-wrap" aria-labelledby="ctaTitle">
        <div class="section-index" data-type>04 / CONTACT</div>
        <h2 class="w-cta-title" id="ctaTitle">Got a <span class="title-accent">project?</span></h2>
        <p class="terminal terminal-lg" aria-label="Start transmission">
          <span class="terminal-prefix">&gt; </span><span data-type>START TRANSMISSION</span><span class="terminal-cursor">_</span>
        </p>
        <div class="w-cta-actions">
          <a href="${ORG.whatsapp}" class="btn-clip btn-primary fx-target" target="_blank" rel="noopener noreferrer" aria-label="Chat with OpenDev on WhatsApp">CHAT WITH US <span class="chat-dot">●</span></a>
          <a href="${ORG.instagram}?igsh=MTFzNWdjcGdoYXk1bw==" class="btn-clip btn-outline fx-target" target="_blank" rel="noopener noreferrer" aria-label="Open OpenDev Instagram"><span class="btn-icon">+</span> INSTAGRAM</a>
          <a class="meta-email fx-target" href="${up}services/">Explore our services →</a>
        </div>
      </section>`;
}

const block = (n, label, inner, heading) => `
    <section class="c-block w-wrap">
      <h2 class="section-index" data-type>${pad(n)} / ${label}</h2>
      <div class="reveal">${heading ? `<h3 class="sr-only">${heading}</h3>` : ""}${inner}</div>
    </section>`;

export function casePages() {
  const up = "../../";
  return projects.map((p, i) => {
    const next = projects[(i + 1) % projects.length];
    const c = p.case;
    const gallery = (p.gallery || (c && c.gallery) || [])
      .map((g) => `
          <figure class="reveal">
            <div class="media" data-placeholder="${esc(placeholderLabel(g.src))}">
              <img src="${esc(asset(up, g.src))}" alt="${esc(g.alt)}" width="1600" height="1000" loading="lazy" decoding="async" />
            </div>
            <figcaption>${esc(g.alt)}</figcaption>
          </figure>`)
      .join("");
    const gallerySection = (n) => (gallery ? `<section class="c-gallery w-wrap"><h2 class="section-index" data-type>${pad(n)} / SCREENS</h2>${gallery}</section>` : "");

    const hero = `
      <section class="c-hero w-wrap">
        <a class="c-back fx-target" href="${up}work/">← ALL WORK</a>
        <div class="c-hero-top">
          <div class="section-index" data-type>CASE ${pad(i + 1)} / ${esc(p.name.toUpperCase())}</div>
          ${statusHTML(p.status)}
        </div>
        <h1 class="c-title"><span class="w-line"><span class="w-line-inner">${esc(p.name)}</span></span><span class="sr-only"> — case study by OpenDev</span></h1>
        <p class="c-client">${esc(p.client)}</p>
        <dl class="c-meta">
          <div><dt>Year</dt><dd>${year(p)}</dd></div>
          <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
          <div><dt>Tags</dt><dd>${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</dd></div>
          <div><dt>Live</dt><dd>${p.link ? `<a class="meta-email fx-target" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">VISIT SITE ↗</a>` : `<span class="card-year">${p.status === "IN PROGRESS" ? "SOON" : "—"}</span>`}</dd></div>
        </dl>
      </section>
      <div class="c-cover w-wrap">
        <div class="media" data-placeholder="${esc(placeholderLabel(p.image))}">
          ${mediaHTML(up, p, { eager: true, big: true })}
          ${p.video ? `<video muted loop playsinline preload="none" data-src="${esc(asset(up, p.video))}" aria-hidden="true"></video>` : ""}
        </div>
      </div>
      <section class="w-wrap c-intro"><p class="c-answer"><strong>${esc(p.name)}</strong> (${esc(p.client)}): ${esc(p.outcome)} Designed and built by OpenDev, a web, app and AI development agency in Guwahati, India.</p></section>`;

    // Results the user still has to supply: kept visible in preview so they aren't forgotten
    const metrics = c ? `<p class="c-metrics">${todo(`results/metrics for ${p.name} (e.g. enquiries, load time, conversion) — only real numbers`)}</p>` : "";

    let body;
    if (c) {
      body =
        block(1, "THE BRIEF", `<p>${esc(c.brief)}</p>`, "The brief") +
        block(2, "THE APPROACH", `<p>${esc(c.approach)}</p>`, "The approach") +
        block(3, "THE BUILD", `${p.stack.length ? `<div class="c-stack">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>` : ""}<p>${esc(c.build)}</p>`, "The build") +
        gallerySection(4) +
        block(gallery ? 5 : 4, "OUTCOME", `<p>${esc(c.outcome)}</p>${metrics}
          <div class="w-cta-actions" style="margin-top:32px">
            ${p.link ? `<a class="btn-clip btn-primary fx-target" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer"><span class="btn-icon">↗</span> VISIT LIVE SITE</a>` : ""}
            <a class="btn-clip btn-outline fx-target" href="${ORG.whatsapp}" target="_blank" rel="noopener noreferrer">START A PROJECT LIKE THIS <span class="chat-dot">●</span></a>
          </div>`, "Outcome");
    } else {
      body = `
        <section class="c-incoming w-wrap">
          <div class="section-index" style="max-width:260px">01 / CASE FILE</div>
          <p class="terminal"><span class="terminal-prefix">&gt; </span><span data-type>CASE FILE INCOMING</span><span class="terminal-cursor">_</span></p>
          <p>${esc(p.outcome)} The full write-up is being decoded. Want the story now? Ask us on WhatsApp.</p>
          <div class="w-cta-actions" style="margin-top:8px">
            ${p.link ? `<a class="btn-clip btn-primary fx-target" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer"><span class="btn-icon">↗</span> VISIT LIVE SITE</a>` : ""}
            <a class="btn-clip btn-outline fx-target" href="${ORG.whatsapp}" target="_blank" rel="noopener noreferrer">ASK ABOUT THIS PROJECT <span class="chat-dot">●</span></a>
          </div>
        </section>` + gallerySection(2);
    }

    const nextLink = `
      <a class="c-next w-wrap fx-target" href="${caseHref(up, next.slug)}" data-cursor="view" data-readout="NEXT TRANSMISSION">
        <span class="c-next-label">NEXT PROJECT / ${pad(i + 2 > projects.length ? 1 : i + 2)}</span>
        <span class="c-next-name">${esc(next.name)} <span class="c-next-arrow" aria-hidden="true">→</span></span>
      </a>`;

    const title = `${p.name} Case Study — OpenDev`;
    return {
      path: `work/${p.slug}/`,
      kind: "case",
      nav: "work",
      bootLabel: "DECRYPTING CASE FILE",
      title: title.length <= 60 ? title : `${p.name} — OpenDev`,
      description: clip(`${p.name} case study by OpenDev: ${p.outcome}`, 155),
      ogAlt: p.alt,
      ogType: "article",
      crumbs: [{ name: "Home", path: "" }, { name: "Work", path: "work/" }, { name: p.name, path: `work/${p.slug}/` }],
      jsonld: [creativeWork(p)],
      body: `<div id="case" data-prerendered="1">${hero}${body}${nextLink}</div>`,
      sitemap: { priority: "0.7" },
    };
  });
}
