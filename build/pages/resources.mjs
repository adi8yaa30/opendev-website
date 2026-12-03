// /resources/ guides — honest, practical, quotable. No invented statistics.
import { SITE, ORG, BUILD_DATE } from "../site.mjs";
import { esc, block, answer, linkCards, table, faqHTML, faqNode, hero, cta, price, todo, ORG_ID } from "../lib.mjs";

const article = (path, headline, description) => ({
  "@type": "Article",
  "@id": `${SITE}/${path}#article`,
  headline,
  description,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  datePublished: BUILD_DATE,
  dateModified: BUILD_DATE,
  mainEntityOfPage: `${SITE}/${path}`,
  image: `${SITE}/assets/og/${path.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
  inLanguage: "en",
});

function guide({ path, title, description, h1, lead, headline, ans, blocks, faqs }) {
  const up = "../../";
  const url = `${SITE}/${path}`;
  const f = faqs ? faqs(up) : null;
  let n = 0;
  return {
    path, title, description, nav: "",
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Resources", path: "resources/" }, { name: headline, path }],
    jsonld: [article(path, headline, description), ...(f ? [faqNode(f, url)] : [])],
    sitemap: { priority: "0.7" },
    body: `
${hero({ index: "RESOURCES / GUIDE", kicker: `Updated ${new Date(BUILD_DATE).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`, h1, lead })}
      <section class="w-wrap c-intro">${answer(ans)}</section>
${blocks(up).map(([label, heading, inner]) => block(++n, label, heading, inner)).join("\n")}
${f ? block(++n, "FAQ", "Questions", faqHTML(f)) : ""}
      <section class="w-wrap c-intro"><p class="c-byline">Written by the team at <a href="${up}about/">OpenDev</a>, a web, app and AI development agency in ${esc(ORG.city)}, India. We build websites, SaaS products and AI automations; this guide is how we'd advise a friend.</p></section>
${cta(up)}`,
  };
}

export function resourcePages() {
  const pages = [];

  // ---------------- How to choose an agency ----------------
  pages.push(guide({
    path: "resources/choose-web-development-agency-india/",
    title: "How to Choose a Web Agency in India (2026 Checklist)",
    description: "A 2026 checklist for choosing a web development agency in India: what to verify, questions to ask, red flags, and how to compare quotes fairly.",
    headline: "How to choose a web development agency in India: the 2026 checklist",
    h1: 'How to choose a web agency in <span class="title-accent">India</span>',
    lead: "Twelve things to verify before you sign, the questions to ask on the first call, and the red flags that should end it.",
    ans: `<strong>To choose a web development agency in India</strong>, check live work you can click (not just screenshots), ask who will actually build your project, insist on a written scope with a fixed price and milestones, and make sure the domain, code and accounts will be in your name. Then test the agency's own site: if it's slow or empty without JavaScript, yours may be too.`,
    blocks: (up) => [
      ["CHECKLIST", "The 12-point checklist", `<ol>
          <li><strong>Live work you can click.</strong> Screenshots and mockups are easy to fake. Ask for URLs of sites that are live today, and open them on your phone.</li>
          <li><strong>Case studies with a problem and an outcome.</strong> "We built a website" isn't a case study. Look for the brief, the approach and what changed.</li>
          <li><strong>Who actually builds it.</strong> Ask whether design and development happen in-house or are subcontracted, and who your day-to-day contact will be.</li>
          <li><strong>A written scope.</strong> Pages, features, integrations, number of revision rounds and what's explicitly out of scope.</li>
          <li><strong>A fixed price and milestones.</strong> Payment tied to delivered stages, not dates.</li>
          <li><strong>Ownership.</strong> Domain, hosting, code repository, analytics and any third-party accounts should be in your name.</li>
          <li><strong>A way to edit content.</strong> If your team will update the site, ask to see the editing experience before you sign.</li>
          <li><strong>Speed on real phones.</strong> Run their portfolio sites through Google PageSpeed Insights on mobile.</li>
          <li><strong>SEO and AI-search readiness.</strong> Do the view-source test below: the main text should be in the HTML, not injected by JavaScript.</li>
          <li><strong>A communication rhythm.</strong> How often you'll get updates, on which channel, and whether you'll have a staging link to check progress.</li>
          <li><strong>Support after launch.</strong> What happens when something breaks in month three, and what it costs.</li>
          <li><strong>References.</strong> Ask to speak to one past client, ideally one whose project was similar to yours.</li>
        </ol>`],
      ["THE VIEW-SOURCE TEST", "A 30-second technical check anyone can do", `<p>Open one of the agency's portfolio sites, right-click and choose <strong>View page source</strong> (or press Ctrl/Cmd+U). Search for a sentence you can see on the page.</p>
        <ul>
          <li><strong>If you find it:</strong> the content is in the HTML, so Google and AI assistants like ChatGPT and Perplexity can read it.</li>
          <li><strong>If you can't:</strong> the text is added by JavaScript after load. Many AI crawlers don't run JavaScript, so that content may be invisible to them.</li>
        </ul>
        <p>Also search the source for <code>application/ld+json</code>. That's structured data, which helps search engines and AI understand who the business is.</p>`],
      ["FIRST CALL", "Questions to ask on the first call", `<ul>
          <li>Can you show me two live projects similar to mine, and what problem each one solved?</li>
          <li>Who will design it, who will build it, and who do I talk to every week?</li>
          <li>What exactly is included, and what would cost extra?</li>
          <li>How many revision rounds are included, and at which stages?</li>
          <li>Whose name will the domain, hosting and code be in?</li>
          <li>How will my team update content after launch?</li>
          <li>What does support look like after launch, and what does it cost?</li>
        </ul>`],
      ["RED FLAGS", "Red flags", `<ul>
          <li>A price quoted before anyone asks about your business or goals.</li>
          <li>No live URLs, only Dribbble shots or PDFs.</li>
          <li>Reluctance to put the scope in writing.</li>
          <li>Everything set up in the agency's accounts "for convenience".</li>
          <li>Guaranteed rankings ("page one in 30 days"). Nobody can promise that.</li>
          <li>Ready-made themes sold as "custom design".</li>
        </ul>`],
      ["COMPARE QUOTES", "How to compare quotes fairly", `<p>Put every quote into the same table before comparing totals: pages and templates, custom design or theme, CMS, integrations, content and copywriting, SEO setup, revision rounds, timeline, support and ownership. The cheapest quote often leaves out something another one includes. Our <a href="${up}resources/website-cost-india/">website cost guide</a> lists what each of these adds.</p>`],
      ["HOW WE ANSWER", "How OpenDev answers this checklist", `<p>Every <a href="${up}work/">case study</a> on our site links to a live URL. We work from a written scope with a fixed quote, build on a staging link you can check at any time, and our pages pass the view-source test. You can try it on this one. Read more <a href="${up}about/">about us</a> or see our <a href="${up}services/web-development/">website development</a> service.</p>`],
    ],
    faqs: (up) => [
      ["What should I look for in a web development agency in India?", "Live work you can click, case studies with real outcomes, a clear answer on who builds your project, a written scope with a fixed price and milestones, and ownership of your domain, code and accounts. Then check speed and the view-source test on their portfolio."],
      ["Is it safe to hire a web development agency in India?", "Yes, if you verify the basics: live portfolio URLs, a written contract and scope, payment tied to milestones, and accounts set up in your name from day one. Those protect you whichever country the agency is in."],
      ["How many agencies should I get quotes from?", "Three is usually enough to see the range. More than that tends to make comparison harder, not easier, unless the first three were very far apart."],
    ],
  }));

  // ---------------- Website cost ----------------
  const R = (label) => todo(`typical India price range — ${label}`);
  pages.push(guide({
    path: "resources/website-cost-india/",
    title: "Website Cost in India 2026: Pricing Breakdown",
    description: "What a website costs in India in 2026: price drivers by site type, yearly running costs, where it's safe to save, and OpenDev's starting prices.",
    headline: "Website cost in India (2026): a pricing breakdown",
    h1: 'Website cost in <span class="title-accent">India</span> (2026)',
    lead: "What drives the price, what you'll pay every year after launch, and where it's safe to save.",
    ans: `<strong>A website's cost in India depends mainly on five things:</strong> the type of site (landing page, business site, e-commerce or web app), the number of unique page templates, custom design versus a theme, integrations such as payments or bookings, and whether content is ready. Expect recurring costs too: domain, hosting, maintenance and any paid plugins or APIs.`,
    blocks: (up) => [
      ["BY TYPE", "What different websites include", `${table(["Type", "What it usually includes", "Typical price range in India"], [
        ["Landing page", "One page, one goal: a launch, a campaign, a single product. Contact form or WhatsApp link.", R("landing page")],
        ["Business website", "5–10 pages: home, services, about, work, contact; CMS for updates; basic SEO.", R("business website")],
        ["E-commerce store", "Catalogue, cart, payments, shipping and order management.", R("e-commerce")],
        ["Custom web app / SaaS", "Accounts, dashboards, databases, integrations, admin panel.", R("web app / SaaS")],
      ])}`],
      ["PRICE DRIVERS", "What makes a website cost more", `<ul>
          <li><strong>Unique templates, not page count.</strong> Ten pages that share one layout cost less than five pages that are all different.</li>
          <li><strong>Custom design vs a theme.</strong> A theme is cheaper upfront. Custom design costs more but fits your brand and content exactly.</li>
          <li><strong>Animation and 3D.</strong> Scroll-driven motion and 3D scenes add design and development time, and are worth it when they carry the story.</li>
          <li><strong>Integrations.</strong> Payments, bookings, CRMs, WhatsApp and third-party APIs each add build and testing work.</li>
          <li><strong>Content.</strong> If copy, photos and product data aren't ready, writing or producing them is extra work, and delays cost too.</li>
          <li><strong>CMS and roles.</strong> Letting your team edit safely, with locked sections and permissions, takes setup.</li>
          <li><strong>Languages.</strong> Each extra language multiplies content and testing.</li>
        </ul>`],
      ["RECURRING", "Costs after launch", `<ul>
          <li><strong>Domain name:</strong> renewed every year.</li>
          <li><strong>Hosting:</strong> from free tiers for static sites to monthly plans for apps and databases.</li>
          <li><strong>Maintenance:</strong> updates, backups, security patches and small changes, often as a monthly retainer.</li>
          <li><strong>Paid plugins, fonts and APIs:</strong> licences, email services, maps or AI model usage.</li>
        </ul>
        <p>Ask any agency for an estimate of yearly running costs alongside the build quote.</p>`],
      ["SAVE MONEY", "Where it's safe to save", `<ul>
          <li><strong>Launch smaller.</strong> Ship the pages that win business first; add the rest later.</li>
          <li><strong>Prepare content early.</strong> Ready copy and photos shorten timelines more than anything else.</li>
          <li><strong>Reuse templates.</strong> Design a few strong layouts and use them across pages.</li>
          <li><strong>Pick static hosting where possible.</strong> A fast static site is cheap to host and hard to break.</li>
        </ul>
        <p>Don't save on: mobile performance, accessibility, technical SEO, or owning your accounts.</p>`],
      ["OPENDEV PRICING", "What OpenDev charges", `<p>Websites start from ${price("web-development")} (${price("web-development", "usd")} for international clients), SaaS projects from ${price("saas-development")}, and AI automation from ${price("ai-automation")}. Every project gets a fixed written quote after a short call. See <a href="${up}services/web-development/">website development</a> or <a href="${up}resources/choose-web-development-agency-india/">how to compare quotes</a>.</p>`],
    ],
    faqs: (up) => [
      ["Why do website quotes in India vary so much?", "Because quotes rarely describe the same thing. One may be a theme with your logo; another a custom design with a CMS, SEO setup and support. Line them up item by item (templates, design, integrations, content, SEO, revisions, support, ownership) before comparing totals."],
      ["Is a cheap website a bad idea?", "Not always. A simple, fast template site can be the right first step. It becomes expensive when it's slow, hard to edit, invisible to search, or set up in someone else's accounts, because you'll pay again to fix it."],
      ["Does a website need yearly payments?", "Yes, at least for the domain and hosting, and usually for maintenance. Static sites can be very cheap to run; apps with databases and paid APIs cost more."],
    ],
  }));

  // ---------------- Agency vs freelancer vs in-house ----------------
  pages.push(guide({
    path: "resources/agency-vs-freelancer-vs-in-house/",
    title: "Agency vs Freelancer vs In-House Developer (2026)",
    description: "Agency, freelancer or in-house developer? An honest comparison of cost, speed, skills, accountability and continuity, and when each is the right choice.",
    headline: "Agency vs freelancer vs in-house: which should you hire?",
    h1: 'Agency vs freelancer vs <span class="title-accent">in-house</span>',
    lead: "An honest comparison, written by an agency, including the cases where you shouldn't hire one.",
    ans: `<strong>Hire a freelancer</strong> for a small, well-defined task with a clear brief. <strong>Hire an agency</strong> when you need design, development and often AI or automation together, with one team accountable for the result. <strong>Hire in-house</strong> when the product is your business and needs full-time, long-term attention. Many companies combine them: an agency to build, then an in-house person to run it.`,
    blocks: (up) => [
      ["COMPARISON", "Side by side", table(["", "Freelancer", "Agency", "In-house"], [
        ["Upfront cost", "Lowest", "Medium", "Highest (salary, benefits, hiring time)"],
        ["Time to start", "Fast", "Fast to medium", "Slow: recruiting takes weeks or months"],
        ["Range of skills", "One person's skills", "Design, development, content, AI in one team", "Depends on how many people you hire"],
        ["Accountability", "Individual", "Contractual, team-level", "Direct line management"],
        ["Continuity if someone's unavailable", "Risky", "Team covers", "Depends on team size"],
        ["Your management time", "High: you coordinate", "Low to medium", "High: you manage people"],
        ["Best for", "Small, clear, one-off tasks", "New builds, redesigns, products, automation", "Products that are the core of your business"],
      ])],
      ["FREELANCER", "When a freelancer is the right choice", `<ul>
          <li>The task is small and well defined: a landing page, a bug fix, a plugin change.</li>
          <li>You already know exactly what you want and can manage the work yourself.</li>
          <li>Budget is the main constraint and timing is flexible.</li>
        </ul>
        <p>Check live work, agree a written scope, and keep accounts in your name, exactly as you would with an agency.</p>`],
      ["AGENCY", "When an agency is the right choice", `<ul>
          <li>You need several skills at once: strategy, design, development, content, SEO, AI automation.</li>
          <li>You want one party accountable for the whole result, with a contract and milestones.</li>
          <li>The project is too big or too important to depend on one person's availability.</li>
          <li>You want to launch fast without hiring a team first.</li>
        </ul>`],
      ["IN-HOUSE", "When to build an in-house team", `<ul>
          <li>The software <em>is</em> the product, and it needs daily attention for years.</li>
          <li>You can afford the salaries and the time to recruit and manage.</li>
          <li>Deep, continuous knowledge of your business and codebase matters more than speed today.</li>
        </ul>
        <p>A common path: an agency builds version one, then helps you hire and hand over to an in-house team.</p>`],
      ["INDIA", "Does location matter?", `<p>Working with an agency in India usually costs less than a comparable agency in the US, UK or Australia. The trade-off is time zones and communication, so look for written updates, a fixed overlap window for calls and a staging link you can check anytime. Read how we handle that for <a href="${up}international-clients/">international clients</a>.</p>`],
      ["NEXT", "Keep reading", linkCards([
        { href: "resources/choose-web-development-agency-india/", name: "Choosing an agency in India", desc: "The 2026 checklist." },
        { href: "resources/website-cost-india/", name: "Website cost in India", desc: "What drives the price." },
        { href: "services/", name: "OpenDev services", desc: "What we build." },
      ], up)],
    ],
    faqs: (up) => [
      ["Is an agency more expensive than a freelancer?", "Usually, yes, per hour. But an agency often finishes faster and covers skills a single freelancer doesn't have, so the total cost of getting a working, well-designed result can be closer than the hourly rates suggest."],
      ["Can I start with an agency and move in-house later?", "Yes, and it's a common path. Make sure the code, documentation and accounts are yours, so a future in-house developer can pick it up."],
      ["Why hire an Indian agency instead of a freelancer?", `For projects that need design, development and AI together, one accountable team and continuity if someone is unavailable. For small, well-defined tasks a freelancer can be the better choice. More on <a href="${up}international-clients/">working with us from abroad</a>.`],
    ],
  }));

  // ---------------- Resources index ----------------
  const up = "../";
  pages.push({
    path: "resources/",
    nav: "",
    title: "Guides & Resources — OpenDev",
    description: "Practical guides from OpenDev on choosing a web agency in India, website costs in 2026, and agency vs freelancer vs in-house.",
    crumbs: [{ name: "Home", path: "" }, { name: "Resources", path: "resources/" }],
    pageType: "CollectionPage",
    sitemap: { priority: "0.7" },
    body: `
${hero({ index: "RESOURCES", kicker: "Guides", h1: 'Guides &amp; <span class="title-accent">resources</span>', lead: "Straight, practical guides for buying websites, software and AI, from the people who build them." })}
      <section class="w-wrap c-intro">${answer(`Practical guides from <strong>OpenDev</strong>, a web, app and AI development agency in Guwahati, India: how to choose an agency, what a website really costs, and when to hire an agency, a freelancer or an in-house team.`)}</section>
${block(1, "GUIDES", "Guides", linkCards([
      { href: "resources/choose-web-development-agency-india/", name: "How to choose a web agency in India", desc: "The 2026 checklist: what to verify, questions to ask, red flags." },
      { href: "resources/website-cost-india/", name: "Website cost in India (2026)", desc: "Price drivers, recurring costs and where it's safe to save." },
      { href: "resources/agency-vs-freelancer-vs-in-house/", name: "Agency vs freelancer vs in-house", desc: "An honest comparison, including when not to hire an agency." },
    ], up))}
${cta(up)}`,
  });

  return pages;
}
