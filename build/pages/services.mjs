// /services/ and the four service pages.
import { SITE, ORG, SERVICES, TIMELINES } from "../site.mjs";
import { esc, block, answer, linkCards, steps, table, chips, faqHTML, faqNode, serviceNode, hero, cta, todo, confirm } from "../lib.mjs";
import { FAQ, timelineNote } from "./faqs.mjs";
import { projects } from "./work.mjs";

const svc = (slug) => SERVICES.find((s) => s.slug === slug);
const FORM_SERVICE = { "answer-engine-optimization": "AEO / AI search visibility", "web-development": "Website", "ui-ux-design": "UI/UX design", "saas-development": "SaaS / web app", "ai-automation": "AI automation" };
const work = (up, slugs) =>
  linkCards(
    slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean).map((p) => ({ href: `work/${p.slug}/`, name: p.name, desc: p.outcome })),
    up
  );
const related = (up, keys) => {
  const all = {
    aeo: { href: "services/answer-engine-optimization/", name: "AEO (answer engine optimization)", desc: "Get cited in ChatGPT, Perplexity and Google AI Overviews." },
    aeoGuide: { href: "resources/what-is-aeo/", name: "What is AEO?", desc: "Answer engine optimization explained, with a checklist." },
    web: { href: "services/web-development/", name: "Website development", desc: "Custom, fast, SEO-ready websites." },
    uiux: { href: "services/ui-ux-design/", name: "UI/UX design", desc: "Interfaces and flows, handed off ready to build." },
    saas: { href: "services/saas-development/", name: "SaaS development", desc: "MVPs and full SaaS products." },
    ai: { href: "services/ai-automation/", name: "AI automation & agents", desc: "Agents and workflows that take repetitive work off your team." },
    cost: { href: "resources/website-cost-india/", name: "What a website costs (2026)", desc: "What drives the price, and what to budget." },
    choose: { href: "resources/choose-web-development-agency-india/", name: "Choosing an agency in India", desc: "A 2026 checklist before you sign." },
    compare: { href: "resources/agency-vs-freelancer-vs-in-house/", name: "Agency vs freelancer vs in-house", desc: "An honest comparison." },
    intl: { href: "international-clients/", name: "For international clients", desc: "Time zones, USD pricing, communication." },
  };
  return linkCards(keys.map((k) => all[k]), up);
};
const priceLine = () => `<p><strong>Pricing:</strong> on request. Every project gets a fixed written quote, in USD or INR, after a short discovery call.</p>`;

function servicePage({ slug, title, description, h1, lead, ans, sections, faqs, schemaDesc }) {
  const s = svc(slug);
  const up = "../../";
  const url = `${SITE}/services/${slug}/`;
  const f = faqs(up);
  let n = 0;
  const body = `
${hero({ index: `SERVICES / ${s.name.toUpperCase()}`, kicker: "OpenDev service", h1, lead })}
      <section class="w-wrap c-intro">${answer(ans)}</section>
${sections(up).map(([label, heading, inner]) => block(++n, label, heading, inner)).join("\n")}
${block(++n, "FAQ", `${esc(s.name)} — questions`, faqHTML(f))}
${cta(up, undefined, { service: FORM_SERVICE[slug] })}`;
  return {
    path: `services/${slug}/`,
    nav: "services",
    title,
    description,
    crumbs: [{ name: "Home", path: "" }, { name: "Services", path: "services/" }, { name: s.name, path: `services/${slug}/` }],
    jsonld: [serviceNode(s, schemaDesc), faqNode(f, url)],
    body,
    sitemap: { priority: "0.9" },
  };
}

export function servicePages() {
  const pages = [];

  // ---------------- AEO ----------------
  pages.push(servicePage({
    slug: "answer-engine-optimization",
    title: "AEO Agency — Answer Engine Optimization | OpenDev",
    description: "OpenDev is an AEO agency helping businesses worldwide get cited in ChatGPT, Perplexity, Google AI Overviews and Gemini: technical, content and schema work.",
    h1: 'AEO <span class="title-accent">agency</span>',
    lead: "Answer engine optimization for businesses worldwide: we make your site the source ChatGPT, Perplexity and Google's AI Overviews can read, trust and cite.",
    schemaDesc: "Answer engine optimization (AEO) and generative engine optimization (GEO): AI visibility audits, crawlability for AI bots, structured data, answer-first content, entity consistency, llms.txt and citation tracking.",
    ans: `<strong>AEO (answer engine optimization)</strong> is making your website easy for AI answer engines like ChatGPT, Perplexity, Gemini, Claude and Google AI Overviews to read, understand and cite when people ask about your market. <strong>OpenDev is an AEO agency</strong>: we check how AI assistants describe you today, fix what stops them reading your site, rewrite key pages into clear, quotable answers and add structured data, for businesses anywhere in the world.`,
    sections: (up) => [
      ["WHAT'S INCLUDED", "What you get", `<ul>
          <li><strong>AI visibility audit:</strong> we ask ChatGPT, Perplexity, Gemini and Google the questions your buyers ask, and record who gets cited and how you're described.</li>
          <li><strong>Crawlability for AI bots:</strong> content that's in the HTML without JavaScript, robots.txt rules that let answer-engine crawlers in, fast pages and a clean sitemap.</li>
          <li><strong>Structured data:</strong> a connected schema.org graph (Organization, Service, FAQPage, Article, BreadcrumbList) so engines know who you are and what you offer.</li>
          <li><strong>Answer-first content:</strong> every key page opens with a direct, quotable answer, followed by FAQs written from real buyer questions.</li>
          <li><strong>Entity consistency:</strong> one clear description of your business, repeated the same way across your site, profiles and listings.</li>
          <li><strong>llms.txt:</strong> a plain-text map of your site for language models.</li>
          <li><strong>Measurement:</strong> a fixed set of prompts re-checked every month, so you can see how mentions and citations change.</li>
        </ul>`],
      ["PROOF", "We did it to our own site first", `<p>Our own site started as an immersive, JavaScript-driven experience: great for people, nearly invisible to AI crawlers that don't run JavaScript. We rebuilt it for AEO:</p><ul>
          <li>Pre-rendered pages, so the homepage went from 142 to 983 words readable without JavaScript, and case studies from 53 to 437.</li>
          <li>A connected schema.org graph on every page, validated with zero errors.</li>
          <li>Answer-first service pages, FAQs and guides like <a href="${up}resources/what-is-aeo/">What is AEO?</a></li>
          <li>A robots.txt that welcomes AI crawlers, plus <a href="${up}llms.txt">llms.txt</a> and a full-text llms-full.txt.</li>
        </ul><p>You're reading the result, and every website we build now ships with the same foundations.</p>`],
      ["AEO VS SEO", "How AEO differs from SEO", table(["", "SEO", "AEO"], [
        ["Goal", "Rank a page in a list of results", "Be quoted, cited or recommended inside the answer"],
        ["Where it shows", "Google and Bing results pages", "ChatGPT, Perplexity, Google AI Overviews and AI Mode, Gemini, Claude, Copilot, voice assistants"],
        ["What gets rewarded", "Relevance, authority, page experience", "Direct answers, clear entities, consistent facts, structured data, plus SEO's foundations"],
        ["How you measure", "Rankings, clicks, impressions", "Mentions and citations for a set of prompts, AI referral traffic"],
      ])],
      ["PROCESS", "How an AEO project runs", steps([
        ["Audit", "Prompt tests across answer engines, a crawl as AI bots see it, and a schema and content review."],
        ["Fix the foundations", "Rendering, robots.txt, sitemap, speed and structured data."],
        ["Rewrite for answers", "Answer-first copy, FAQs and guides on the questions your buyers ask."],
        ["Measure and iterate", "Monthly prompt tracking and AI referral traffic, then the next set of pages."],
      ])],
      ["PRICE", "What it costs", `${priceLine()}<p>AEO is quoted as a one-off audit and fix, or as monthly work if you publish regularly. The price depends on the size of the site, how it's built and how much content needs rewriting.</p>${confirm("AEO engagement models (one-off audit and fix, or monthly)")}`],
      ["RELATED", "Keep reading", related(up, ["aeoGuide", "web", "intl"])],
    ],
    faqs: (up) => {
      const F = FAQ(up);
      return [
        ["What does an AEO agency do?", `An AEO agency makes your business easier for AI answer engines to find, understand and cite. In practice that means auditing what ChatGPT, Perplexity and Google's AI Overviews say about you, fixing technical blockers (JavaScript-only content, blocked crawlers, missing structured data), rewriting key pages so they open with direct answers, and tracking mentions over time.`],
        F.aeoVsSeo,
        ["How long does AEO take to work?", "Technical fixes can be picked up as soon as crawlers revisit your pages, often within weeks. Being cited consistently depends on your content, your competition and how often each engine refreshes its sources, so we measure monthly rather than promise a date."],
        ["Can you guarantee my business will appear in ChatGPT?", "No, and no one honestly can. Answer engines choose sources themselves and change how they do it. What we can do is remove everything that stops them reading and trusting your site, and give them clear, quotable answers to use."],
        F.international,
      ];
    },
  }));

  // ---------------- Website development ----------------
  pages.push(servicePage({
    slug: "web-development",
    title: "Website Development Agency — Fast, AEO-Ready Sites | OpenDev",
    description: "Custom website development from OpenDev for businesses worldwide: fast, mobile-first sites built to rank in Google and get cited by AI answer engines.",
    h1: 'Website <span class="title-accent">development</span>',
    lead: "Custom websites that load fast, read well on every device and turn visitors into enquiries, built for businesses worldwide.",
    schemaDesc: "Custom website development: landing pages, business and corporate websites, CMS builds, motion and 3D web experiences, with technical SEO built in.",
    ans: `<strong>Website development</strong> is designing and building a site that loads fast, works on every device, can be found in Google and AI assistants, and turns visitors into enquiries. OpenDev builds custom websites, from one-page launches to multi-page corporate sites, either hand-coded or on a CMS your team can edit. A business website typically takes ${TIMELINES.website}.${timelineNote()}`,
    sections: (up) => [
      ["WHAT'S INCLUDED", "What you get", `<ul>
          <li><strong>Discovery and sitemap:</strong> goals, audience, pages and the one action each page should drive.</li>
          <li><strong>Custom design:</strong> no off-the-shelf themes; layouts built around your brand and content.</li>
          <li><strong>Responsive build:</strong> tested on real phones, tablets and desktops.</li>
          <li><strong>A CMS when you need one:</strong> e.g. a custom WordPress theme so your team edits content while the design stays locked (see <a href="${up}work/peepal-consulting/">Peepal Consulting</a>).</li>
          <li><strong>Motion and 3D where they earn their place:</strong> scroll-driven animation and 3D scenes (see <a href="${up}work/shree-shyam-group/">Shree Shyam Group</a> and <a href="${up}work/koh-studio/">KŌH Studio</a>).</li>
          <li><strong>Technical SEO and AI-search readiness:</strong> semantic HTML that works without JavaScript, schema.org structured data, sitemap, titles and descriptions.</li>
          <li><strong>Launch and handover:</strong> domain, hosting, analytics and a walkthrough for your team.</li>
        </ul>`],
      ["PROCESS", "How a website project runs", steps([
        ["Discover", "A short call and a written brief: goals, pages, content, integrations, timeline."],
        ["Design", "Homepage and key templates designed first; you review before we build."],
        ["Develop", "Built page by page on a staging link you can check any time."],
        ["Launch", "Final checks on speed, SEO and devices, then go-live and handover."],
      ])],
      ["TIMELINE & PRICE", "How long it takes and what it costs", `${table(["Project", "Typical timeline", "Good for"], [
        ["Landing page", TIMELINES.landing, "A launch, a campaign, a single product"],
        ["Business website (5–10 pages)", TIMELINES.website, "Most companies: services, about, work, contact"],
        ["Web app or portal", "See SaaS development", "Logins, dashboards, data"],
      ])}${priceLine()}<p>What moves the price most: number of unique page templates, custom animation or 3D, integrations (payments, bookings, CRM) and whether content is ready. Our <a href="${up}resources/website-cost-india/">website cost guide</a> explains each.</p>`],
      ["STACK", "Technology", `<p>We choose the stack per project rather than forcing one tool onto every site.</p>${chips(["HTML · CSS · JavaScript", "GSAP motion", "3D web", "WordPress (custom themes)", "Supabase", "Netlify"])}${confirm("web development stack chips match what you actually use")}`],
      ["WORK", "Websites we've built", work(up, ["kazi-network", "curreca", "peepal-consulting", "elite-motors", "homeshield", "shree-shyam-group"])],
      ["RELATED", "Keep reading", related(up, ["aeo", "uiux", "cost", "intl"])],
    ],
    faqs: (up) => {
      const F = FAQ(up);
      return [
        F.cost,
        F.websiteTime,
        F.seo,
        ["Can I update the website myself?", `Yes, if you want to. For sites that change often we build on a CMS with locked, on-brand sections, so your team edits text, images and posts without breaking the design. Peepal Consulting's team manages its services, success stories, careers and insights this way.`],
        ["Do you redesign existing websites?", `Yes. A redesign starts with what already works (pages that rank or convert) so you don't lose it. Our <a href="${up}work/canopy-northeast/">Canopy Northeast</a> landing page redesign is an example.`],
      ];
    },
  }));

  // ---------------- UI/UX design ----------------
  pages.push(servicePage({
    slug: "ui-ux-design",
    title: "UI/UX Design Agency — OpenDev",
    description: "UI/UX design from OpenDev for startups and businesses worldwide: user flows, wireframes, interface design and design systems for websites, SaaS and apps.",
    h1: 'UI/UX <span class="title-accent">design</span>',
    lead: "Interfaces people understand at first glance, designed around real user flows and handed off ready to build.",
    schemaDesc: "UI/UX design for websites, SaaS products and mobile apps: research, user flows, wireframes, interface design, prototypes and design systems.",
    ans: `<strong>UI/UX design</strong> is planning how a product works (UX: structure, flows and content) and how it looks and feels (UI: layout, typography, colour and motion). OpenDev designs interfaces for websites, SaaS dashboards and apps, checks them on real devices and hands them off ready to build. Design for a typical website or MVP takes ${TIMELINES.uiux}.${timelineNote()}`,
    sections: (up) => [
      ["WHAT'S INCLUDED", "What you get", `<ul>
          <li><strong>Audit and research:</strong> what your users are trying to do and where the current experience gets in the way.</li>
          <li><strong>Information architecture and user flows:</strong> pages, screens and the path through them.</li>
          <li><strong>Wireframes:</strong> structure first, so decisions are about content and flow, not colour.</li>
          <li><strong>High-fidelity UI:</strong> the final look, for every breakpoint.</li>
          <li><strong>Design system:</strong> reusable components, type and colour so new screens stay consistent.</li>
          <li><strong>Motion direction:</strong> how things move and respond, specified rather than improvised.</li>
          <li><strong>Prototype and handoff:</strong> a clickable prototype and build-ready specs, or we build it ourselves.</li>
        </ul>`],
      ["PROCESS", "How design projects run", steps([
        ["Understand", "Goals, users, constraints and what success looks like."],
        ["Structure", "Sitemap or screen map, flows and wireframes."],
        ["Design", "Visual direction on key screens first, then the rest."],
        ["Hand off", "Prototype, components and specs; we stay on for build questions."],
      ])],
      ["PRICE", "What it costs", `${priceLine()}<p>Design is priced by the number of unique screens or templates and how much research is involved. If we also build the product, design is quoted as part of one project.</p>`],
      ["WORK", "Design in our work", work(up, ["koh-studio", "shree-shyam-group", "peepal-consulting", "elite-motors"])],
      ["RELATED", "Keep reading", related(up, ["web", "saas", "choose"])],
    ],
    faqs: (up) => [
      ["What is the difference between UI and UX design?", "UX design decides how something works: what's on each screen, in what order, and how a user gets from intent to outcome. UI design decides how it looks: layout, typography, colour, icons and motion. Good products need both, which is why we design them together."],
      ["Can you design only, and let our developers build it?", `Yes. You get a prototype, a component library and build-ready specs, and we stay available for questions during the build.${confirm("you offer design-only engagements (UI/UX FAQ)")}`],
      ["Do you redesign existing apps and dashboards?", "Yes. We start with an audit of the current product (where users hesitate, drop off or ask for help) and redesign from there, so changes fix real problems rather than just looking new."],
      FAQ(up).start,
    ],
  }));

  // ---------------- SaaS development ----------------
  pages.push(servicePage({
    slug: "saas-development",
    title: "SaaS Development Agency for Startups — OpenDev",
    description: "SaaS and MVP development from OpenDev for startups worldwide: scoped MVPs, dashboards, auth, billing and admin, built to grow past the first users.",
    h1: 'SaaS <span class="title-accent">development</span>',
    lead: "From a focused MVP to a full product: accounts, a core workflow, dashboards, billing and an admin, built for startups that need to ship and learn.",
    schemaDesc: "SaaS product and MVP development for startups: scoping, UX/UI, authentication, databases, dashboards, payments, admin panels and deployment.",
    ans: `<strong>SaaS development</strong> is building software customers sign up for and use in the browser: accounts, a core workflow, dashboards, payments and an admin panel. OpenDev builds SaaS MVPs and full products for startups. A focused MVP typically ships in ${TIMELINES.saasMvp}, then improves with feedback from real users.${timelineNote()}`,
    sections: (up) => [
      ["WHAT'S INCLUDED", "What an MVP includes", `<ul>
          <li><strong>Scoping:</strong> we cut the product down to the one workflow your first users will pay for.</li>
          <li><strong>UX and UI:</strong> onboarding, the core flow and the dashboard designed before build.</li>
          <li><strong>Accounts and roles:</strong> sign-up, login, teams and permissions.</li>
          <li><strong>Database and API:</strong> structured so features can be added without a rewrite.</li>
          <li><strong>Payments:</strong> subscriptions or one-off billing through a payment provider.</li>
          <li><strong>Admin panel:</strong> manage users, data and settings without touching code.</li>
          <li><strong>Launch:</strong> hosting, monitoring, analytics and backups.</li>
        </ul>`],
      ["PROCESS", "How we build an MVP", steps([
        ["Scope", "One core problem, one core workflow, a clear definition of done."],
        ["Design", "Onboarding, core flow and dashboard, clickable before code."],
        ["Build in sprints", "Working software on a staging link every week or two."],
        ["Launch & iterate", "Real users, real data, then the next most valuable feature."],
      ])],
      ["TIMELINE & PRICE", "How long it takes and what it costs", `${table(["Stage", "What happens", "Typical length"], [
        ["Scope & design", "Requirements, flows, UI for core screens", "2–3 weeks"],
        ["Build", "Core workflow, accounts, dashboard, payments, admin", "5–8 weeks"],
        ["Launch", "Testing, deployment, first users", "1 week"],
      ])}${confirm("SaaS MVP stage lengths (2–3 / 5–8 / 1 weeks)")}${priceLine()}`],
      ["STACK", "Technology", `<p>We pick tools that let a small team move fast now and scale later, and we favour managed services so you're not paying for servers you don't need yet.</p>${chips(["Supabase (Postgres, auth)", "JavaScript / TypeScript", "WhatsApp Business API", "LLM APIs", "Netlify"])}${confirm("SaaS stack chips match what you actually use")}`],
      ["RELATED", "Keep reading", related(up, ["uiux", "ai", "compare", "intl"])],
    ],
    faqs: (up) => {
      const F = FAQ(up);
      return [
        F.mvpTime,
        ["How much does it cost to build a SaaS MVP?", `It depends mainly on how many workflows the MVP covers, integrations (payments, email, third-party APIs) and design depth. At OpenDev, pricing is on request: we quote a fixed price for a defined MVP scope, in USD or INR.`],
        ["Do you work with non-technical founders?", "Yes. We help you turn the idea into a scoped first version, explain trade-offs in plain language, and keep you involved through weekly working builds."],
        ["Who owns the code?", "Ownership of the code, domains and accounts is agreed in writing in your proposal, before any work starts."],
      ];
    },
  }));

  // ---------------- AI automation ----------------
  pages.push(servicePage({
    slug: "ai-automation",
    title: "AI Automation & AI Agents Agency — OpenDev",
    description: "AI automation and AI agents from OpenDev for businesses worldwide: lead qualification, outreach, support and ops workflows that save hours every week.",
    h1: 'AI automation <span class="title-accent">&amp; agents</span>',
    lead: "AI agents and automations that take repetitive work off your team, starting with one workflow that saves measurable time.",
    schemaDesc: "AI automation and AI agent development for businesses: lead qualification, outreach, customer support, document processing and workflow automation.",
    ans: `<strong>AI automation</strong> uses AI models and workflow tools to do repetitive work automatically: qualifying leads, answering common questions, drafting outreach, processing documents or updating a CRM. OpenDev designs and builds AI agents and automations for businesses, starting with one workflow that saves measurable time. A first automation is typically live in ${TIMELINES.aiAutomation}.${timelineNote()}`,
    sections: (up) => [
      ["USE CASES", "What we automate", `<ul>
          <li><strong>Lead qualification:</strong> score inbound and outbound leads against your ideal client profile.</li>
          <li><strong>Outreach:</strong> personalised email and DM sequences drafted per lead, sent with your approval rules.</li>
          <li><strong>Enquiry handling:</strong> answer common questions on WhatsApp or your site and hand complex ones to a person.</li>
          <li><strong>Document and data work:</strong> extract, classify and summarise documents, then push results to your tools.</li>
          <li><strong>Ops glue:</strong> keep your CRM, sheets and inbox in sync without copy-paste.</li>
        </ul>`],
      ["OUR OWN AGENT", "We run one ourselves", `<p>Our <a href="${up}work/opendev-lead-agent/">OpenDev Lead Agent</a> takes in leads, scores each one against our ideal client profile, and routes the qualified ones to a personalised email sequence or Instagram DM outreach. We build client automations the same way: score first, act second, and keep a person in the loop where it matters.</p>`],
      ["PROCESS", "How an automation project runs", steps([
        ["Map", "We shadow the workflow and measure how long it takes by hand."],
        ["Pilot", "Automate one workflow end to end, with human approval on outputs."],
        ["Harden", "Edge cases, error handling, logging and access controls."],
        ["Scale", "Remove manual checks where the data says it's safe, then the next workflow."],
      ])],
      ["PRICE", "What it costs", `${priceLine()}<p>Pricing depends on the number of systems involved, data volume and how much human review the workflow needs. Usage costs for AI models are billed to your own account, so you always see them.</p>${confirm("AI model usage is billed to the client's own account")}`],
      ["RELATED", "Keep reading", related(up, ["saas", "aeo", "web", "compare"])],
    ],
    faqs: (up) => {
      const F = FAQ(up);
      return [
        F.aiSmb,
        ["Will AI automation replace my team?", "No. It's best at repetitive, rules-heavy work like sorting, drafting, matching and updating, so your team spends its time on conversations and decisions. We design automations with clear hand-off points to people."],
        ["Is my business data safe with AI automation?", "We give each automation access only to the data it needs, keep credentials in your accounts where possible, log what the automation does, and add human approval for anything customer-facing until it has earned trust."],
        ["How much does AI automation cost?", `It depends on the workflow. At OpenDev, pricing is on request: a fixed quote for the build, plus AI model usage billed directly to you.`],
      ];
    },
  }));

  // ---------------- Services index ----------------
  const up = "../";
  const url = `${SITE}/services/`;
  const sf = [FAQ(up).onlyWebsites, FAQ(up).stack, FAQ(up).support, FAQ(up).start];
  pages.push({
    path: "services/",
    nav: "services",
    title: "Services — AEO, Web, App & AI Development | OpenDev",
    description: "OpenDev services for businesses worldwide: AEO, website development, UI/UX design, SaaS development, AI automation, mobile apps and custom software.",
    crumbs: [{ name: "Home", path: "" }, { name: "Services", path: "services/" }],
    pageType: "CollectionPage",
    jsonld: [...SERVICES.map((s) => serviceNode(s)), faqNode(sf, url)],
    sitemap: { priority: "0.9" },
    body: `
${hero({ index: "SERVICES", kicker: "What we do", h1: 'AEO, web <span class="title-accent">&amp; AI</span> services', lead: "Seven things we do well, often in combination: visibility in AI search, a website, the product behind it and the automations that run it." })}
      <section class="w-wrap c-intro">${answer(`<strong>OpenDev</strong> offers AEO (answer engine optimization), website development, UI/UX design, SaaS development, AI automation and agents, mobile apps and custom software. We're a remote-first studio working with startups and businesses worldwide, and most projects combine two or more of these.`)}</section>
${block(1, "CORE SERVICES", "Core services", linkCards(SERVICES.filter((s) => s.page).map((s) => ({ href: `services/${s.slug}/`, name: s.name, desc: s.short })), up))}
${block(2, "ALSO", "Also available", `
        <h3 id="mobile-apps">Mobile apps</h3>
        <p>${esc(svc("mobile-apps").short)} We usually build mobile apps alongside a web product or SaaS backend, so data, accounts and design stay in one system. Pricing on request.${confirm("you deliver mobile apps (no mobile app case study on the site yet)")}</p>
        <h3 id="custom-software">Custom software</h3>
        <p>${esc(svc("custom-software").short)} Typical examples are owner dashboards, booking and order management, and integrations that connect WhatsApp, email, sheets and CRMs. Pricing on request.${confirm("custom software examples (owner dashboards, booking/order management, WhatsApp/CRM integrations)")}</p>`)}
${block(3, "WHERE", "Where we work", `<p>Anywhere. We're remote-first, with written updates, a staging link you can check at any time and calls in your time zone.</p>${linkCards([
      { href: "international-clients/", name: "US, UK & Australia", desc: "USD pricing, overlap hours, clear communication." },
      { href: "contact/", name: "Start a project", desc: "Send a brief and get a fixed written quote." },
    ], up)}`)}
${block(4, "FAQ", "Questions about our services", faqHTML(sf))}
${cta(up)}`,
  });

  return pages;
}
