// Shared HTML shell, components and JSON-LD helpers for the static build.
import { SITE, ORG, SERVICES, BUILD_DATE } from "./site.mjs";

export const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// ---------- TODO tracking: every placeholder that renders is recorded and reported ----------
export const todos = new Set();
export const todo = (label) => {
  todos.add(label);
  return `<span class="todo" title="TODO">TODO: ${esc(label)}</span>`;
};

// Trim to a limit at a word boundary (for titles / meta descriptions)
export const clip = (s, max) => {
  s = String(s).replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/[\s,;:—-]+\S*$/, "") + "…";
};
// Statements that read fine but need your confirmation: listed in the TODO report, not shown on the page.
export const confirm = (label) => { todos.add("confirm: " + label); return ""; };
export const abs = (path) => SITE + "/" + path.replace(/^\//, "");
export const pad = (n) => String(n).padStart(2, "0");


// ---------- Schema ----------
export const ORG_ID = SITE + "/#organization";
export const WEBSITE_ID = SITE + "/#website";

export const sameAs = () =>
  [ORG.instagram, ...Object.values(ORG.profiles)].filter(Boolean);

export function orgNode() {
  const address = { "@type": "PostalAddress", addressLocality: ORG.city, addressRegion: ORG.region, addressCountry: ORG.countryCode };
  if (ORG.streetAddress) address.streetAddress = ORG.streetAddress;
  if (ORG.postalCode) address.postalCode = ORG.postalCode;
  const node = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: ORG.name,
    url: SITE + "/",
    logo: { "@type": "ImageObject", url: SITE + "/logo.png", width: 1024, height: 1024 },
    image: SITE + "/logo.png",
    description: ORG.entity,
    slogan: "Beyond Development",
    email: ORG.email,
    telephone: ORG.phone,
    foundingDate: ORG.founded,
    foundingLocation: { "@type": "Place", name: `${ORG.city}, ${ORG.region}, ${ORG.country}` },
    address,
    areaServed: [{ "@type": "Place", name: "Worldwide" }],
    knowsAbout: ["Answer engine optimization (AEO)", "Generative engine optimization (GEO)", "AI search optimization", "Structured data", "Website development", "UI/UX design", "SaaS development", "AI automation", "AI agents", "Mobile app development", "Custom software development", "Web animation", "Technical SEO"],
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: ORG.email, telephone: ORG.phone, availableLanguage: ["English"] }],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "OpenDev services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@id": serviceId(s) } })),
    },
    sameAs: sameAs(),
  };
  if (ORG.legalName) node.legalName = ORG.legalName;
  return node;
}

export const serviceId = (s) => `${SITE}/services/${s.page ? s.slug + "/" : ""}#${s.slug}`;
export function serviceNode(s, description) {
  return {
    "@type": "Service",
    "@id": serviceId(s),
    name: s.name,
    serviceType: s.name,
    description: description || s.short,
    url: s.page ? `${SITE}/services/${s.slug}/` : `${SITE}/services/#${s.slug}`,
    provider: { "@id": ORG_ID },
    areaServed: [{ "@type": "Place", name: "Worldwide" }],
  };
}


export function faqNode(faqs, url) {
  return {
    "@type": "FAQPage",
    "@id": url + "#faq",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: stripTags(a) } })),
  };
}

export function breadcrumbNode(crumbs, url) {
  return {
    "@type": "BreadcrumbList",
    "@id": url + "#breadcrumb",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export const stripTags = (s) => String(s).replace(/<span class="todo"[^>]*>.*?<\/span>/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// ---------- Components ----------
export const faqHTML = (faqs, open = 0) =>
  `<div class="c-faq">${faqs
    .map(([q, a], i) => `<details class="c-faq-item"${i < open ? " open" : ""}><summary><h3>${esc(q)}</h3><span class="c-faq-icon" aria-hidden="true">+</span></summary><div class="c-faq-a"><p>${a}</p></div></details>`)
    .join("")}</div>`;

export const block = (n, label, heading, inner, id = "") => `
    <section class="c-block w-wrap"${id ? ` id="${id}"` : ""}>
      <div class="section-index">${pad(n)} / ${esc(label)}</div>
      <div class="c-prose">
        ${heading ? `<h2>${heading}</h2>` : ""}
        ${inner}
      </div>
    </section>`;

export const answer = (html) => `<p class="c-answer">${html}</p>`;

export const linkCards = (items, up) =>
  `<ul class="c-links">${items
    .map((i) => `<li><a class="c-link fx-target" href="${up}${i.href}"><span class="c-link-name">${esc(i.name)}</span><span class="c-link-desc">${esc(i.desc)}</span><span class="c-link-arrow" aria-hidden="true">→</span></a></li>`)
    .join("")}</ul>`;

export const steps = (items) =>
  `<ol class="c-steps">${items.map(([t, d], i) => `<li><span class="c-step-n">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${d}</p></li>`).join("")}</ol>`;

export const table = (head, rows) =>
  `<div class="c-table-wrap"><table class="c-table"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`)
    .join("")}</tbody></table></div>`;

export const chips = (list) => `<div class="c-stack">${list.map((s) => `<span class="chip">${esc(s)}</span>`).join("")}</div>`;

// ---------- Navigation ----------
const NAV = [
  ["home", "", "HOME"],
  ["about", "about/", "ABOUT"],
  ["services", "services/", "SERVICES"],
  ["work", "work/", "WORK"],
  ["research", "research/", "RESEARCH"],
];

export const FOOTER_COLS = [
  ["Services", [
    ["services/answer-engine-optimization/", "AEO agency"],
    ["services/web-development/", "Website development"],
    ["services/ui-ux-design/", "UI/UX design"],
    ["services/saas-development/", "SaaS development"],
    ["services/ai-automation/", "AI automation & agents"],
    ["services/", "All services"],
  ]],
  ["Studio", [
    ["about/", "About OpenDev"],
    ["work/", "Work & case studies"],
    ["faq/", "FAQ"],
    ["resources/", "Guides & resources"],
    ["research/", "Research"],
  ]],
  ["Where we work", [
    ["international-clients/", "For US, UK & Australian clients"],
    ["web-development-agency-india/", "Clients in India"],
    ["web-development-agency-guwahati/", "Clients in Guwahati"],
  ]],
];

function crumbsHTML(crumbs, up) {
  if (!crumbs || crumbs.length < 2) return "";
  return `<nav class="c-crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a class="fx-target" href="${up}${c.path}">${esc(c.name)}</a></li>`))
    .join("")}</ol></nav>`;
}

// ---------- Page shell ----------
export function layout(p) {
  const up = "../".repeat(p.path.split("/").filter(Boolean).length);
  const url = p.url || abs(p.path);
  const ogImage = abs(p.ogImage || `assets/og/${(p.path.replace(/\/$/, "") || "home").replace(/\//g, "-")}.jpg`);
  const graph = [...(p.jsonld || [])];
  if (p.crumbs) graph.push(breadcrumbNode(p.crumbs, url));
  graph.push({
    "@type": p.pageType || "WebPage",
    "@id": url + "#webpage",
    url,
    name: p.title,
    description: p.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en",
    dateModified: BUILD_DATE,
    ...(p.crumbs ? { breadcrumb: { "@id": url + "#breadcrumb" } } : {}),
    primaryImageOfPage: { "@type": "ImageObject", url: ogImage },
  });
  // Every page carries a light reference to the organisation; the full node lives on / and /about/
  if (!graph.some((n) => n["@id"] === ORG_ID)) graph.push({ "@type": "Organization", "@id": ORG_ID, name: ORG.name, url: SITE + "/" });

  const isWork = p.kind === "work" || p.kind === "case";
  const nav = NAV.map(([key, href, label]) => `<a href="${up}${href}" class="nav-link fx-target${p.nav === key ? " active" : ""}"${p.nav === key ? ' aria-current="page"' : ""}><span class="nav-dot"></span>${label}</a>`).join("\n        ");

  return `<!doctype html>
<html lang="en-IN" class="is-explorable">
  <head>
    <meta charset="utf-8" />${p.base ? `\n    <base href="${p.base}" />` : ""}
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(p.title)}</title>
    <meta name="description" content="${esc(p.description)}" />
    <meta name="author" content="OpenDev" />
    <meta name="robots" content="${p.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />
    <meta name="theme-color" content="#02060f" />
    <link rel="canonical" href="${url}" />
    <link rel="icon" type="image/png" href="${up}favicon.png?v=2" />
    <link rel="apple-touch-icon" href="${up}apple-touch-icon.png?v=2" />
    <meta property="og:type" content="${p.ogType || "website"}" />
    <meta property="og:site_name" content="OpenDev" />
    <meta property="og:title" content="${esc(p.ogTitle || p.title)}" />
    <meta property="og:description" content="${esc(p.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(p.ogAlt || p.title)}" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(p.ogTitle || p.title)}" />
    <meta name="twitter:description" content="${esc(p.description)}" />
    <meta name="twitter:image" content="${ogImage}" />
    <script>
      // Relative paths need the trailing slash: /about → /about/
      if (!/\\/$|\\.html$/.test(location.pathname)) location.replace(location.pathname + "/" + location.search + location.hash);
      (function () {
        var d = document.documentElement;
        d.classList.add("js");${isWork ? `
        try { if (!sessionStorage.getItem("od-booted")) d.classList.add("show-boot"); } catch (e) {}` : ""}
      })();
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Rajdhani:wght@300;400;500;600;700&family=Share+Tech+Mono&display=swap" rel="stylesheet" />${p.kind === "work" ? `
    <link rel="preload" href="${up}projects.json" as="fetch" crossorigin />` : ""}
    <link rel="stylesheet" href="${up}styles.css" />
    <link rel="stylesheet" href="${up}work/work.css" />
    <!-- Clarity tracking code for https://opendev.agency/ -->
    <script>
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "zozgreilff");
    </script>
    <!-- Google Tag Manager -->
    <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-N535D5ML');</script>
    <!-- End Google Tag Manager -->
    <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>
  </head>
  <body class="is-explorable work-page" data-page="${p.kind || "content"}">
    <!-- Google Tag Manager (noscript) -->
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-N535D5ML" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    <!-- End Google Tag Manager (noscript) -->
    <a class="skip-link" href="#main">Skip to content</a>${isWork ? `
    <div class="boot" id="boot" aria-hidden="true">
      <div class="loader">
        <div class="loader-percent"><span id="bootPercent">0</span>%</div>
        <div class="loader-bar" id="bootBar"></div>
        <div class="loader-label">${esc(p.bootLabel || "LOADING ARCHIVE")}</div>
      </div>
    </div>` : ""}
    <div class="cursor-ring" id="cursorRing" aria-hidden="true"><span class="cursor-label">VIEW</span></div>
    <div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
    <div class="page-transition" aria-hidden="true">
      <span class="pt-bar pt-bar-1"></span><span class="pt-bar pt-bar-2"></span><span class="pt-bar pt-bar-3"></span>
      <div class="pt-readout"><span class="pt-readout-prefix">&gt; </span><span class="pt-readout-text" id="ptReadoutText">TRANSMITTING</span><span class="pt-readout-cursor">_</span></div>
      <div class="pt-grid"></div>
    </div>

    <header class="topbar work-topbar">
      <a href="${up}" class="brand fx-target" aria-label="OpenDev home">
        <img src="${up}logo.png" alt="OpenDev logo" width="36" height="36" />
      </a>
      <button class="nav-toggle fx-target" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="topNav">
        <span class="nav-toggle-bar"></span>
        <span class="nav-toggle-bar"></span>
      </button>
      <nav class="top-nav" id="topNav" aria-label="Main">
        ${nav}
        <a href="${up}contact/" class="btn-clip btn-ghost nav-cta fx-target" data-open-enquiry aria-haspopup="dialog" aria-label="Connect now: open the enquiry form">
          <span class="btn-icon">+</span> CONNECT NOW
        </a>
      </nav>
    </header>

    <main id="main">
${p.crumbs ? `      <div class="w-wrap c-crumbs-wrap">${crumbsHTML(p.crumbs, up)}</div>\n` : ""}${p.body}
    </main>

    <footer class="w-footer">
      <div class="w-footer-top w-wrap">
        <div class="w-footer-brand">
          <a href="${up}" class="brand fx-target" aria-label="OpenDev home">
            <img src="${up}logo.png" alt="OpenDev logo" width="36" height="36" loading="lazy" />
          </a>
          <p class="w-footer-entity">${esc(ORG.entity)}</p>
          <a class="meta-email fx-target" href="mailto:${ORG.email}">${ORG.email}</a>
        </div>
        <div class="w-footer-cols">
          ${FOOTER_COLS.map(([h, links]) => `<nav aria-label="${esc(h)}"><h2 class="w-footer-h">${esc(h)}</h2><ul>${links.map(([href, label]) => `<li><a class="fx-target" href="${up}${href}">${esc(label)}</a></li>`).join("")}</ul></nav>`).join("\n          ")}
          <nav aria-label="Contact"><h2 class="w-footer-h">Contact</h2><ul>
            <li><a class="fx-target" href="${up}contact/">Enquiry form</a></li>
            <li><a class="fx-target" href="mailto:${ORG.email}">Email</a></li>
            <li><a class="fx-target" href="${ORG.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a class="fx-target" href="${ORG.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>${Object.entries(ORG.profiles).filter(([, v]) => v).map(([k, v]) => `
            <li><a class="fx-target" href="${v}" target="_blank" rel="noopener noreferrer">${k[0].toUpperCase() + k.slice(1)}</a></li>`).join("")}
          </ul></nav>
        </div>
      </div>
      <div class="bottombar">
        <div class="meta-tag">EST. 2025 · ${esc(ORG.city.toUpperCase())} / INDIA</div>
        <a href="${ORG.whatsapp}" class="chat-btn fx-target" target="_blank" rel="noopener noreferrer" aria-label="Chat with OpenDev on WhatsApp">CHAT WITH US <span class="chat-dot">●</span></a>
      </div>
    </footer>
${isWork ? `
    <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
    <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
    <script defer src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Flip.min.js"></script>` : ""}
${enquiryDialog(up)}
    <script defer src="${up}work/work.js"></script>
    <script defer src="${up}forms.js"></script>
  </body>
</html>
`;
}

// Standard hero for content pages
export function hero({ index, kicker, h1, lead, meta }) {
  return `
      <section class="c-hero w-wrap">
        <div class="c-hero-top">
          <div class="section-index" data-type>${esc(index)}</div>
          ${meta ? `<div class="meta-tag">${esc(meta)}</div>` : ""}
        </div>
        ${kicker ? `<p class="kicker-line"><span class="kicker-dot"></span>${esc(kicker)}</p>` : ""}
        <h1 class="c-title is-long${h1.replace(/<[^>]+>/g, "").length > 80 ? " is-xlong" : ""}"><span class="w-line"><span class="w-line-inner">${h1}</span></span></h1>
        ${lead ? `<p class="c-client c-lead">${lead}</p>` : ""}
      </section>`;
}

// ---------- Enquiry form (Web3Forms) ----------
// Every form posts to Web3Forms, which emails each submission to the address tied to the access key.
// forms.js submits it in place as JSON; without JavaScript the form posts normally and Web3Forms
// redirects to /thanks/.
export const WEB3FORMS_KEY = "ced0da92-b12a-48db-950f-6f5897b72b23";
export const SERVICE_OPTIONS = ["AEO / AI search visibility", "Website", "UI/UX design", "SaaS / web app", "AI automation", "Mobile app", "Not sure yet"];

export function enquiryForm({ up, id = "enquiry", source = "", service = "" }) {
  const f = (name) => `${id}-${name}`;
  return `
        <form class="enq" name="enquiry" method="POST" action="https://api.web3forms.com/submit" data-enquiry novalidate>
          <input type="hidden" name="access_key" value="${WEB3FORMS_KEY}" />
          <input type="hidden" name="subject" value="New enquiry from opendev.agency" />
          <input type="hidden" name="from_name" value="OpenDev website" />
          <input type="hidden" name="redirect" value="${SITE}/thanks/" />
          <input type="hidden" name="source" value="${esc(source)}" data-source />
          <p class="enq-hp" aria-hidden="true"><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none" /></p>
          <div class="enq-field">
            <label for="${f("name")}">Name</label>
            <input id="${f("name")}" name="name" type="text" autocomplete="name" required maxlength="120" />
          </div>
          <div class="enq-field">
            <label for="${f("email")}">Email</label>
            <input id="${f("email")}" name="email" type="email" autocomplete="email" required maxlength="160" />
          </div>
          <div class="enq-field">
            <label for="${f("phone")}">Phone / WhatsApp <span class="enq-opt">optional</span></label>
            <input id="${f("phone")}" name="phone" type="tel" autocomplete="tel" maxlength="40" />
          </div>
          <div class="enq-field">
            <label for="${f("service")}">What do you need?</label>
            <select id="${f("service")}" name="service" required>
              <option value=""${service ? "" : " selected"} disabled>Choose one</option>
              ${SERVICE_OPTIONS.map((o) => `<option${o === service ? " selected" : ""}>${esc(o)}</option>`).join("")}
            </select>
          </div>
          <div class="enq-field enq-full">
            <label for="${f("message")}">Tell us about the project</label>
            <textarea id="${f("message")}" name="message" rows="5" required maxlength="4000" placeholder="What you're building, who it's for, and any timeline."></textarea>
          </div>
          <div class="enq-actions enq-full">
            <button type="submit" class="btn-clip btn-primary fx-target"><span class="btn-icon">▸</span> SEND ENQUIRY</button>
            <p class="enq-note">Goes straight to <a href="mailto:${ORG.email}">${ORG.email}</a>. We reply with questions, then a short call and a fixed written quote.</p>
          </div>
          <p class="enq-status enq-full" role="status" aria-live="polite"></p>
        </form>`;
}

// Pop-up version of the form, opened by "+ CONNECT NOW" (forms.js). Same form and fields.
export function enquiryDialog(up) {
  return `
    <dialog class="enq-dialog" id="enquiryDialog" aria-labelledby="enquiryDialogTitle">
      <div class="enq-dialog-head">
        <div>
          <p class="enq-dialog-kicker">&gt; CONNECT NOW<span class="terminal-cursor">_</span></p>
          <h2 class="enq-dialog-title" id="enquiryDialogTitle">Start a <span class="title-accent">project</span></h2>
        </div>
        <button type="button" class="enq-dialog-close" data-close-enquiry aria-label="Close the enquiry form">×</button>
      </div>
      ${enquiryForm({ up, id: "modal" })}
      <p class="enq-dialog-alt">Prefer chat? <a href="${ORG.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp us</a> · <a href="${ORG.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></p>
    </dialog>`;
}

export function cta(up, heading = 'Got a <span class="title-accent">project?</span>', { source = "", service = "" } = {}) {
  return `
      <section class="w-cta w-wrap" id="contact" aria-labelledby="ctaTitle">
        <div class="section-index">CONTACT</div>
        <h2 class="w-cta-title" id="ctaTitle">${heading}</h2>
        <p class="terminal terminal-lg"><span class="terminal-prefix">&gt; </span><span data-type>START TRANSMISSION</span><span class="terminal-cursor">_</span></p>
        <div class="w-cta-grid">
          ${enquiryForm({ up, id: "cta", source, service })}
          <aside class="w-cta-direct" aria-label="Other ways to reach us">
            <p class="w-cta-direct-h">Prefer to talk?</p>
            <a href="${ORG.whatsapp}" class="btn-clip btn-outline fx-target" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP <span class="chat-dot">●</span></a>
            <a class="meta-email fx-target" href="mailto:${ORG.email}">${ORG.email}</a>
            <a class="w-cta-work fx-target" href="${up}work/">See our work →</a>
          </aside>
        </div>
      </section>`;
}
