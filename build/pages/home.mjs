// Homepage: answer-ready sections + JSON-LD, injected into the hand-written index.html between
// <!-- build:home --> … <!-- /build:home --> and <!-- build:jsonld --> … <!-- /build:jsonld -->.
import { SITE, ORG, SERVICES, INDUSTRIES } from "../site.mjs";
import { esc, pad, orgNode, serviceNode, faqNode, enquiryForm, ORG_ID, WEBSITE_ID } from "../lib.mjs";
import { FAQ } from "./faqs.mjs";
import { projects } from "./work.mjs";
import { RESEARCH_LIST } from "../research/list.mjs";

const up = "";
const caseFor = (name) => projects.find((p) => p.name === name);

export const HOME_FAQ_KEYS = ["whatIs", "aeo", "aeoVsSeo", "international", "cost", "mvpTime", "aiSmb"];

export function homeFaqs() {
  const f = FAQ(up);
  return HOME_FAQ_KEYS.map((k) => f[k]);
}

export function homeSections() {
  const faqs = homeFaqs();
  return `
      <!-- WHAT WE DO -->
      <section class="section section-home" id="what-we-do" aria-labelledby="whatTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">02 / WHAT WE DO</div>
            <div class="section-kicker"><span class="kicker-dot"></span> THE AGENCY</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="whatTitle">AEO, web <span class="title-accent">&amp; AI</span></h2>
            <p class="h-entity h-reveal">${esc(ORG.entity)}</p>
            <ul class="h-services h-reveal">
              ${SERVICES.map((s, i) => {
                const inner = `<span class="h-svc-num">${pad(i + 1)}</span><span class="h-svc-name">${esc(s.name)}</span><span class="h-svc-line">${esc(s.short)}</span>`;
                return `<li>${s.page ? `<a class="h-svc fx-target" href="services/${s.slug}/">${inner}<span class="h-svc-arrow" aria-hidden="true">→</span></a>` : `<a class="h-svc fx-target" href="services/#${s.slug}">${inner}<span class="h-svc-arrow" aria-hidden="true">→</span></a>`}</li>`;
              }).join("\n              ")}
            </ul>
            <h3 class="h-sub h-reveal">Who we work with</h3>
            <p class="h-text h-reveal">Startups launching their first product, growing businesses that have outgrown a template site, and established companies anywhere in the world that want one studio to make them visible in AI search, then design, build and automate. <a class="h-link fx-target" href="services/">All services →</a></p>
          </div>
        </div>
      </section>

      <!-- NUMBERS -->
      <section class="section section-home" id="numbers" aria-labelledby="numbersTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">03 / BY THE NUMBERS</div>
            <div class="section-kicker"><span class="kicker-dot"></span> THE STUDIO</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="numbersTitle">By the <span class="title-accent">numbers</span></h2>
            <dl class="h-stats h-reveal">
              <div><dt>Founded</dt><dd>${esc(ORG.foundedLabel)}</dd></div>
              <div><dt>Projects delivered</dt><dd>${esc(ORG.projectsDelivered)}</dd></div>
              <div><dt>Industries served</dt><dd>${INDUSTRIES.length}</dd></div>
              <div><dt>Working model</dt><dd>Remote-first</dd></div>
              <div><dt>Serving</dt><dd>Clients worldwide</dd></div>
            </dl>
            <p class="h-text h-reveal">OpenDev was founded in ${esc(ORG.foundedLabel)} and works remote-first with businesses worldwide: written updates, a staging link you can check at any time, and calls in your time zone. <a class="h-link fx-target" href="about/">About the studio →</a></p>
          </div>
        </div>
      </section>

      <!-- INDUSTRIES -->
      <section class="section section-home" id="industries" aria-labelledby="industriesTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">04 / INDUSTRIES</div>
            <div class="section-kicker"><span class="kicker-dot"></span> SELECTED WORK</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="industriesTitle">Who we've <span class="title-accent">built for</span></h2>
            <ul class="h-industries h-reveal">
              ${INDUSTRIES.map(([ind, name]) => {
                const p = caseFor(name);
                return `<li><span class="h-ind">${esc(ind)}</span>${p ? `<a class="h-ind-case fx-target" href="work/${p.slug}/">${esc(name)} <span aria-hidden="true">→</span></a>` : `<span class="h-ind-case">${esc(name)}</span>`}</li>`;
              }).join("\n              ")}
            </ul>
            <p class="h-text h-reveal">Plus our own <a class="h-link fx-target" href="work/opendev-lead-agent/">AI lead agent</a>, which scores leads against our ideal client profile and runs email and Instagram outreach. <a class="h-link fx-target" href="work/">See all case studies →</a></p>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section section-home" id="faq" aria-labelledby="faqTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">05 / FAQ</div>
            <div class="section-kicker"><span class="kicker-dot"></span> STRAIGHT ANSWERS</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="faqTitle">Questions, <span class="title-accent">answered</span></h2>
            <div class="h-faq h-reveal">
              ${faqs.map(([q, a]) => `<details class="h-faq-item"><summary><h3>${esc(q)}</h3><span class="h-faq-icon" aria-hidden="true">+</span></summary><div class="h-faq-a"><p>${a}</p></div></details>`).join("\n              ")}
            </div>
            <p class="h-text h-reveal"><a class="h-link fx-target" href="faq/">All questions →</a></p>
          </div>
        </div>
      </section>

      <!-- LATEST RESEARCH -->
      <section class="section section-home" id="research" aria-labelledby="researchTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">06 / RESEARCH</div>
            <div class="section-kicker"><span class="kicker-dot"></span> OPENDEV RESEARCH</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="researchTitle">Latest <span class="title-accent">research</span></h2>
            <ul class="h-services h-reveal">
              ${RESEARCH_LIST.map((r, i) => `<li><a class="h-svc fx-target" href="${r.href}"><span class="h-svc-num">${pad(i + 1)}</span><span class="h-svc-name">${esc(r.name)}</span><span class="h-svc-line">${esc(r.line)}</span><span class="h-svc-arrow" aria-hidden="true">→</span></a></li>`).join("\n              ")}
            </ul>
            <p class="h-text h-reveal"><a class="h-link fx-target" href="research/">All research →</a></p>
          </div>
        </div>
      </section>

      <!-- EXPLORE -->
      <section class="section section-home" id="explore" aria-labelledby="exploreTitle">
        <div class="section-grid">
          <aside class="section-meta">
            <div class="section-index">07 / EXPLORE</div>
            <div class="section-kicker"><span class="kicker-dot"></span> NEXT STEP</div>
          </aside>
          <div class="section-body">
            <h2 class="section-title" id="exploreTitle">Start a <span class="title-accent">project</span></h2>
            <div class="h-explore h-reveal">
              <nav aria-label="Services"><h3>Services</h3><ul>
                <li><a class="fx-target" href="services/answer-engine-optimization/">AEO agency</a></li>
                <li><a class="fx-target" href="services/web-development/">Website development</a></li>
                <li><a class="fx-target" href="services/ui-ux-design/">UI/UX design</a></li>
                <li><a class="fx-target" href="services/saas-development/">SaaS development</a></li>
                <li><a class="fx-target" href="services/ai-automation/">AI automation &amp; agents</a></li>
              </ul></nav>
              <nav aria-label="Working with us"><h3>Working with us</h3><ul>
                <li><a class="fx-target" href="international-clients/">For US, UK &amp; Australian clients</a></li>
                <li><a class="fx-target" href="contact/">Start a project</a></li>
                <li><a class="fx-target" href="faq/">FAQ</a></li>
              </ul></nav>
              <nav aria-label="Guides"><h3>Guides</h3><ul>
                <li><a class="fx-target" href="resources/what-is-aeo/">What is AEO? (2026 guide)</a></li>
                <li><a class="fx-target" href="resources/agency-vs-freelancer-vs-in-house/">Agency vs freelancer vs in-house</a></li>
                <li><a class="fx-target" href="resources/website-cost-india/">What a website costs (2026)</a></li>
                <li><a class="fx-target" href="research/">OpenDev Research</a></li>
              </ul></nav>
            </div>
            <div class="h-form h-reveal" id="enquire">
              ${enquiryForm({ up: "", id: "home", source: "/" })}
            </div>
            <div class="h-cta h-reveal">
              <a href="${ORG.whatsapp}" class="btn-clip btn-outline fx-target" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP <span class="chat-dot">●</span></a>
              <a href="mailto:${ORG.email}" class="meta-email fx-target">${esc(ORG.email)}</a>
            </div>
          </div>
        </div>
      </section>`;
}

export function homeJsonLd() {
  const graph = [
    orgNode(),
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE + "/",
      name: "OpenDev",
      description: ORG.entity,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": SITE + "/#webpage",
      url: SITE + "/",
      name: "OpenDev — AEO, Web & AI Development Agency",
      description: ORG.entity,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      inLanguage: "en",
    },
    ...SERVICES.map((s) => serviceNode(s)),
    faqNode(homeFaqs(), SITE + "/"),
  ];
  return `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph })}</script>`;
}
