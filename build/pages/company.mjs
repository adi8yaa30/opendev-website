// Location pages, About and FAQ.
import { SITE, ORG, HOURS } from "../site.mjs";
import { esc, block, answer, linkCards, steps, table, faqHTML, faqNode, orgNode, hero, cta, todo, confirm, enquiryForm } from "../lib.mjs";
import { FAQ } from "./faqs.mjs";
import { projects } from "./work.mjs";

const P = (slug) => projects.find((p) => p.slug === slug);
const caseCards = (up, slugs) => linkCards(slugs.map(P).filter(Boolean).map((p) => ({ href: `work/${p.slug}/`, name: p.name, desc: `${p.client}. ${p.outcome}` })), up);
const serviceCards = (up) => linkCards([
  { href: "services/answer-engine-optimization/", name: "AEO agency", desc: "Get cited in ChatGPT, Perplexity and AI Overviews." },
  { href: "services/web-development/", name: "Website development", desc: "Custom, fast, SEO-ready websites." },
  { href: "services/ui-ux-design/", name: "UI/UX design", desc: "Interfaces and flows that make sense at first glance." },
  { href: "services/saas-development/", name: "SaaS development", desc: "MVPs and full SaaS products." },
  { href: "services/ai-automation/", name: "AI automation & agents", desc: "Agents and workflows that save your team hours." },
], up);

function page({ path, nav, title, description, h1, index, kicker, lead, ans, blocks, faqs, crumbs, pageType, jsonld = [] }) {
  const up = "../".repeat(path.split("/").filter(Boolean).length);
  const url = `${SITE}/${path}`;
  const f = faqs ? faqs(up) : null;
  let n = 0;
  return {
    path, nav, title, description, crumbs, pageType,
    jsonld: [...jsonld, ...(f ? [faqNode(f, url)] : [])],
    sitemap: { priority: "0.8" },
    body: `
${hero({ index, kicker, h1, lead })}
      <section class="w-wrap c-intro">${answer(ans)}</section>
${blocks(up).map(([label, heading, inner]) => block(++n, label, heading, inner)).join("\n")}
${f ? block(++n, "FAQ", "Questions", faqHTML(f)) : ""}
${cta(up)}`,
  };
}

export function companyPages() {
  const pages = [];

  // ---------------- Guwahati ----------------
  pages.push(page({
    path: "web-development-agency-guwahati/",
    title: "Web Development Agency in Guwahati, Assam — OpenDev",
    description: "OpenDev is a Guwahati-based web, app and AI development agency building websites and digital products for businesses across Assam and Northeast India.",
    index: "GUWAHATI / ASSAM",
    kicker: "Local studio",
    h1: 'Web development agency in <span class="title-accent">Guwahati</span>',
    lead: "A studio you can meet in person, with live work for Guwahati and Northeast brands you can check today.",
    crumbs: [{ name: "Home", path: "" }, { name: "Guwahati", path: "web-development-agency-guwahati/" }],
    ans: `<strong>OpenDev</strong> is a web, app and AI development agency based in Guwahati, Assam. We build websites, SaaS products and AI automations for businesses across Assam and Northeast India and meet clients in person in Guwahati. Our local work includes sites for Elite Motors, Shree Shyam Group, Home Shield and Kazi Network, all live today.`,
    blocks: (up) => [
      ["LOCAL WORK", "Built for Guwahati and the Northeast", `<p>Every project below is for a business in Guwahati, Assam or the wider Northeast, and every live one can be checked in a browser right now.</p>${caseCards(up, ["elite-motors", "shree-shyam-group", "homeshield", "kazi-network", "koh-studio", "canopy-northeast"])}`],
      ["WHY LOCAL", "Why work with a Guwahati agency", `<ul>
          <li><strong>Meet in person.</strong> Kick-off workshops, content shoots and reviews can happen face to face in Guwahati, which saves weeks of back-and-forth on calls.</li>
          <li><strong>We know how your customers buy.</strong> Most enquiries in the region start on a phone and continue on WhatsApp, so our sites put a one-tap WhatsApp enquiry where it's needed, as on Elite Motors.</li>
          <li><strong>References you can visit.</strong> Our clients are local businesses; ask them how it went.</li>
          <li><strong>Same standards as anywhere.</strong> Being in Guwahati changes how we meet, not what we ship: fast, accessible sites with technical SEO and structured data built in.</li>
        </ul>`],
      ["WHERE", "Areas we serve", `<p>We work in person across Guwahati and travel within Assam when a project needs it. For the rest of the Northeast, India and abroad we work remotely, with the same process and the same people. See <a href="${up}web-development-agency-india/">working with clients across India</a> and <a href="${up}international-clients/">international clients</a>.</p>${confirm("you travel within Assam for projects (Guwahati page)")}`],
      ["SERVICES", "What we build", serviceCards(up)],
    ],
    faqs: (up) => [
      ["How much does a website cost in Guwahati?", `The same as anywhere else in India: it depends on pages, design, integrations and content. At OpenDev, pricing is on request: you get a fixed written quote after a short call, in person or online. Our <a href="${up}resources/website-cost-india/">website cost guide</a> explains what drives the price.`],
      ["Can we meet you in person in Guwahati?", "Yes. We're based in Guwahati and happy to meet for kick-offs, workshops and reviews. Most day-to-day work happens over WhatsApp, email and short calls."],
      ["Do you only work with businesses in the Northeast?", `No. Guwahati is our base, not our limit. We work with clients across India and abroad; see <a href="${up}international-clients/">international clients</a>.`],
      FAQ(up).start,
    ],
  }));

  // ---------------- India ----------------
  pages.push(page({
    path: "web-development-agency-india/",
    title: "Web & AI Development Agency in India — OpenDev",
    description: "OpenDev is an Indian web, app and AI development agency working remotely with businesses across India: fixed quotes, weekly progress, clear ownership.",
    index: "INDIA",
    kicker: "Across India",
    h1: 'Web &amp; AI development agency in <span class="title-accent">India</span>',
    lead: "Remote-first projects for businesses in every state, with the same process whether you're in Guwahati, Delhi, Mumbai or Bengaluru.",
    crumbs: [{ name: "Home", path: "" }, { name: "India", path: "web-development-agency-india/" }],
    ans: `<strong>OpenDev</strong> is an Indian web, app and AI development agency based in Guwahati. We work remotely with businesses across India, from pharma and recruitment to automotive and travel, building custom websites, SaaS products and AI automations with a fixed written quote, a staging link you can check at any time, and ownership agreed in writing up front.`,
    blocks: (up) => [
      ["INDUSTRIES", "Industries we've built for", table(["Industry", "Client", "What we built"], [
        ["Pharmaceuticals", `<a href="${up}work/curreca/">Curreca Pharma</a>`, "Corporate site, product catalogue across 7 therapeutic areas, Ayurvedic range launch"],
        ["Executive search", `<a href="${up}work/peepal-consulting/">Peepal Consulting</a>`, "Custom WordPress theme with team-editable CMS and an insights engine"],
        ["Automotive retail", `<a href="${up}work/elite-motors/">Elite Motors</a>`, "Showroom-grade website, listings and WhatsApp enquiries, on a retainer"],
        ["Solar infrastructure", `<a href="${up}work/shree-shyam-group/">Shree Shyam Group</a>`, "3D showroom website for government and institutional buyers"],
        ["Building materials", `<a href="${up}work/homeshield/">Home Shield</a>`, "Product site with series, applications and consultation booking"],
        ["Travel & rentals", `<a href="${up}work/canopy-northeast/">Canopy Northeast</a>`, "Booking-first landing page redesign (in progress)"],
      ])],
      ["PROCESS", "How remote projects run", steps([
        ["Brief", "A call and a written scope with timeline and a fixed price."],
        ["Design", "Key screens first; you comment directly on them."],
        ["Build", "A live staging link from the first week, with updates on WhatsApp and email."],
        ["Launch", "Go-live, handover and support options."],
      ])],
      ["PRICING", "Pricing for Indian businesses", `<p>Pricing is on request. We quote in INR, as a fixed written price for a defined scope, after a short discovery call.</p><p>Before you compare quotes, read our <a href="${up}resources/choose-web-development-agency-india/">2026 checklist for choosing a web agency in India</a>.</p>`],
      ["SERVICES", "What we build", serviceCards(up)],
    ],
    faqs: (up) => {
      const F = FAQ(up);
      return [
        F.cost,
        F.agencyVsFreelancer,
        ["Do you work with clients outside Assam?", "Yes. Most of our process is remote by design: a written scope, a staging link you can check at any time, and regular updates. Location doesn't change the quality or the timeline."],
        F.seo,
      ];
    },
  }));

  // ---------------- International ----------------
  const h = HOURS.confirmed ? "" : confirm(`working hours ${HOURS.ist} and evening call availability for US clients`);
  pages.push(page({
    path: "international-clients/",
    title: "AEO, Web & AI Agency for US, UK & AU Clients — OpenDev",
    description: "OpenDev builds AEO-ready websites, SaaS and AI automation for clients in the US, UK and Australia: USD pricing, daily overlap hours, clear written updates.",
    index: "INTERNATIONAL",
    kicker: "US · UK · Australia",
    h1: 'For <span class="title-accent">international</span> clients',
    lead: "A design-and-build studio in India, priced in USD, with a daily overlap window and updates waiting for you every morning.",
    crumbs: [{ name: "Home", path: "" }, { name: "International clients", path: "international-clients/" }],
    ans: `<strong>OpenDev</strong> is an AEO, web and AI development agency, based in India, that works with clients in the US, UK, Australia and elsewhere. You get one studio for AI-search visibility, design, development and AI automation at Indian rates, quoted in USD, with a daily overlap window for calls, written progress updates, and code and accounts in your name.${h}`,
    blocks: (up) => [
      ["TIME ZONES", "When we overlap", `<p>Our core hours are ${HOURS.ist} (UTC+5:30). Here's what that means for you in winter (standard time):</p>${table(["Your city", "Our core hours, your time", "Best call window"], [
        ["London (GMT)", "04:30–13:30", "09:00–13:30, your mornings"],
        ["Sydney (AEDT)", "15:30–00:30", "15:30–17:30, your afternoons"],
        ["New York (EST)", "23:30–08:30", "08:00–09:00 your morning (our evening), by arrangement"],
        ["San Francisco (PST)", "20:30–05:30", "Async, with a weekly call scheduled together"],
      ])}<p>For US clients the time difference becomes an advantage: you send feedback at the end of your day and wake up to the changes.</p>`],
      ["COMMUNICATION", "How we keep you in the loop", `<ul>
          <li><strong>One point of contact</strong> who knows your project end to end.</li>
          <li><strong>Written updates</strong> at the end of each working day or sprint: what shipped, what's next, what we need from you.</li>
          <li><strong>A staging link</strong> you can open at any time to see the real thing, not screenshots.</li>
          <li><strong>A weekly video call</strong> in your overlap window for decisions that need a conversation.</li>
        </ul>`],
      ["PRICING", "Pricing and payment", `<p>Pricing is on request. We quote in USD, as a fixed written price for a defined scope, after a short call in your overlap window. Payment terms and methods are set out in your quote.</p>`],
      ["SERVICES", "What we do for international clients", serviceCards(up)],
      ["PROOF", "Work you can check", `<p>Every case study links to a live site, so you can judge the quality yourself before you talk to us.</p>${caseCards(up, ["kazi-network", "shree-shyam-group", "curreca", "peepal-consulting"])}`],
    ],
    faqs: (up) => [
      FAQ(up).international,
      ["Why hire an agency in India instead of one at home?", `Cost is the obvious reason. Indian agencies usually charge less than US, UK or Australian agencies for comparable work. The less obvious one is time: with the right process, work happens while you sleep. The trade-off is communication, which is why we put written updates and a fixed overlap window first. Our <a href="${up}resources/agency-vs-freelancer-vs-in-house/">comparison guide</a> covers when an agency, a freelancer or an in-house hire makes more sense.`],
      ["Will you sign an NDA and a contract?", `Yes. We work from a written scope and are happy to sign your NDA before you share details.${confirm("you sign client NDAs (international FAQ)")}`],
      ["Who owns the accounts and code?", "Ownership of the code, domains, hosting and third-party accounts is agreed in writing in your proposal, before any work starts."],
    ],
  }));

  // ---------------- About ----------------
  pages.push(page({
    path: "about/",
    nav: "about",
    title: "About OpenDev — AEO, Web & AI Development Studio",
    description: "OpenDev is an AEO, web and AI development studio founded in December 2025, with 10+ projects delivered, working remote-first with businesses worldwide.",
    index: "ABOUT",
    kicker: "The studio",
    h1: 'Beyond <span class="title-accent">development</span>',
    lead: "A remote-first studio building digital products that get found, for businesses worldwide.",
    crumbs: [{ name: "Home", path: "" }, { name: "About", path: "about/" }],
    pageType: "AboutPage",
    jsonld: [orgNode()],
    ans: `<strong>OpenDev</strong> is an AEO, web and AI development agency founded in ${ORG.foundedLabel} in ${ORG.city}, ${ORG.country}. We help startups and businesses worldwide get found in Google and AI answer engines, and we design and build websites, SaaS products, mobile apps and AI automations. We've delivered ${ORG.projectsDelivered} projects so far.`,
    blocks: (up) => [
      ["STORY", "Why OpenDev exists", `<p>We don't chase trends or build websites for the sake of having one. We create digital products that solve problems, simplify operations and help businesses grow. Every project is designed with clarity, performance and long-term scalability in mind.</p>
        <p>We see the web as more than a platform: it's an evolving digital environment. Our process merges strategy, creativity and engineering to turn ideas into experiences built for the modern internet. That's why our own site is an experience rather than a page.</p>`],
      ["PRINCIPLES", "How we work", `<ul>
          <li><strong>Design first.</strong> Every interface is crafted with purpose.</li>
          <li><strong>Performance always.</strong> Fast experiences rank better and convert more.</li>
          <li><strong>Built to scale.</strong> Your product grows with your business.</li>
          <li><strong>AI ready.</strong> Automation where it creates real value.</li>
          <li><strong>Found in search and AI.</strong> Every site is built to rank in Google and be cited by answer engines like ChatGPT and Perplexity.</li>
        </ul>`],
      ["PROCESS", "From brief to launch", steps([
        ["Strategy", "What the business needs, who it's for and what success looks like."],
        ["Design", "Interfaces and motion built around your brand, not a template."],
        ["Development", "Fast, accessible, tested on real devices."],
        ["Growth", "Launch, measure and keep improving, with automation where it pays."],
      ])],
      ["FIND US", "Where we are", `<p><strong>OpenDev</strong>, ${esc(ORG.city)}, ${esc(ORG.region)}, ${esc(ORG.country)}${ORG.streetAddress ? `, ${esc(ORG.streetAddress)}` : ""}.<br />Email <a href="mailto:${ORG.email}">${ORG.email}</a> · WhatsApp <a href="${ORG.whatsapp}">${esc(ORG.phone)}</a> · Instagram <a href="${ORG.instagram}">@opendev.co</a></p>
        <p>See the <a href="${up}work/">work</a>, our <a href="${up}services/">services</a> or the <a href="${up}faq/">FAQ</a>.</p>`],
    ],
  }));

  // ---------------- Contact ----------------
  {
    const up = "../";
    const cf = [FAQ(up).start, FAQ(up).cost, FAQ(up).international];
    pages.push({
      path: "contact/",
      nav: "",
      title: "Contact OpenDev — Start a Web, App or AI Project",
      description: "Start a project with OpenDev, an AEO, web and AI agency working with clients worldwide. Send an enquiry, message us on WhatsApp or email us.",
      crumbs: [{ name: "Home", path: "" }, { name: "Contact", path: "contact/" }],
      pageType: "ContactPage",
      jsonld: [faqNode(cf, `${SITE}/contact/`)],
      sitemap: { priority: "0.9" },
      body: `
${hero({ index: "CONTACT", kicker: "Start a project", h1: 'Start a <span class="title-accent">project</span>', lead: "Tell us what you're building. We'll reply with questions, then a short call and a fixed written quote." })}
      <section class="w-wrap c-intro">${answer(`To start a project with <strong>OpenDev</strong>, send the form below, message us on <a href="${ORG.whatsapp}">WhatsApp</a> or email <a href="mailto:${ORG.email}">${ORG.email}</a>. We're an AEO, web and AI development agency working remote-first with clients worldwide; pricing is on request, and every project gets a fixed written quote after a short call.`)}</section>
      <section class="w-wrap c-contact" aria-label="Enquiry form">
        <div class="w-cta-grid">
          ${enquiryForm({ up, id: "contact" })}
          <aside class="w-cta-direct" aria-label="Other ways to reach us">
            <p class="w-cta-direct-h">Prefer to talk?</p>
            <a href="${ORG.whatsapp}" class="btn-clip btn-outline fx-target" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP <span class="chat-dot">●</span></a>
            <a class="meta-email fx-target" href="mailto:${ORG.email}">${ORG.email}</a>
            <a class="w-cta-work fx-target" href="${ORG.instagram}" target="_blank" rel="noopener noreferrer">Instagram @opendev.co →</a>
            <p class="w-cta-direct-h" style="margin-top:14px">Where we work</p>
            <p class="c-contact-where">Remote-first, with clients anywhere. Our studio is in ${esc(ORG.city)}, ${esc(ORG.country)}.</p>
          </aside>
        </div>
      </section>
${block(1, "NEXT", "What happens next", steps([
        ["You send the brief", "A few lines about your business and what you need is enough to start."],
        ["We reply with questions", "Usually by email or WhatsApp, to understand scope and goals."],
        ["A short call", "On video, at a time that suits your time zone."],
        ["A fixed written quote", "Scope, timeline and price in writing, before any work starts."],
      ]))}
${block(2, "FAQ", "Questions", faqHTML(cf))}`,
    });

    pages.push({
      path: "thanks/",
      nav: "",
      noindex: true,
      title: "Thanks — your enquiry is in | OpenDev",
      description: "Thanks for your enquiry. OpenDev will reply with a few questions, then set up a short call.",
      crumbs: [{ name: "Home", path: "" }, { name: "Thanks", path: "thanks/" }],
      body: `
${hero({ index: "TRANSMISSION RECEIVED", kicker: "Enquiry sent", h1: 'Thanks — it\'s <span class="title-accent">with us</span>', lead: "We'll reply with a few questions, then set up a short call." })}
      <section class="w-wrap c-intro">${answer(`Your enquiry has reached ${ORG.email}. Need us sooner? <a href="${ORG.whatsapp}">Message us on WhatsApp</a>. In the meantime, have a look at our <a href="${up}work/">work</a> or <a href="${up}services/">services</a>.`)}</section>`,
    });
  }

  // ---------------- 404 ----------------
  // GitHub Pages serves /404.html for any missing URL, at any depth, so <base href="/"> keeps
  // every relative link and asset pointing at the site root.
  pages.push({
    path: "",
    file: "404.html",
    url: SITE + "/404.html",
    base: "/",
    nav: "",
    noindex: true,
    title: "Page not found | OpenDev",
    description: "This page doesn't exist. Head back to the OpenDev homepage, our work or our services.",
    body: `
${hero({ index: "404", kicker: "Page not found", h1: 'Page not <span class="title-accent">found</span>', lead: "The page you're looking for doesn't exist or has moved." })}
      <section class="w-wrap c-intro">${answer(`Go back to the <a href="./">homepage</a>, or have a look at our <a href="work/">work</a> or <a href="services/">services</a>.`)}</section>`,
  });

  // ---------------- FAQ ----------------
  const fq = (up) => {
    const F = FAQ(up);
    return {
      "About OpenDev": [F.whatIs, F.where, F.onlyWebsites, F.stack],
      "Pricing & timelines": [F.cost, F.websiteTime, F.mvpTime],
      "Working together": [F.agencyVsFreelancer, F.international, F.support, F.start],
      "AEO & AI search": [F.aeo, F.aeoVsSeo, F.seo, F.aiSmb],
    };
  };
  const upF = "../";
  const groups = fq(upF);
  const all = Object.values(groups).flat();
  let gi = 0;
  pages.push({
    path: "faq/",
    nav: "",
    title: "FAQ — AEO, Website, SaaS & AI Development | OpenDev",
    description: "Answers on AEO and AI search, website cost, SaaS MVP timelines, agency vs freelancer, working with us from the US, UK or Australia, and AI automation.",
    crumbs: [{ name: "Home", path: "" }, { name: "FAQ", path: "faq/" }],
    jsonld: [faqNode(all, `${SITE}/faq/`)],
    sitemap: { priority: "0.8" },
    body: `
${hero({ index: "FAQ", kicker: "Straight answers", h1: 'Frequently asked <span class="title-accent">questions</span>', lead: "What clients ask us most, answered directly." })}
      <section class="w-wrap c-intro">${answer(`<strong>OpenDev</strong> is an AEO, web and AI development agency working with clients worldwide. Below are direct answers to the questions we hear most, about AEO and AI search, cost, timelines, working with us remotely and AI automation. Still have a question? <a href="mailto:${ORG.email}">Email us</a>.`)}</section>
${Object.entries(groups).map(([g, list]) => block(++gi, g.toUpperCase(), esc(g), faqHTML(list))).join("\n")}
${cta(upF)}`,
  });

  return pages;
}
