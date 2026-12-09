// /research/zentist-vs-insidedesk-vs-lassie/ — neutral comparison of three dental RCM vendors.
// Every vendor fact comes from that vendor's own website or its own press release, checked on REVIEWED,
// and links to the page it came from. Anything not found is written as NP. Do not add facts from memory.
// No winner, ranking, star rating, Review or AggregateRating schema. One vendor's description of another
// (for example Zentist's blog comparison) is never used as a source.
// AI answer counts are computed from the study dataset, not typed in.
import { SITE } from "../site.mjs";
import { esc, block, faqHTML, faqNode, hero, cta, table, ORG_ID } from "../lib.mjs";
import { count } from "./dental-rcm-2026.mjs";
import { GUIDE as RECON } from "./payment-reconciliation-guide.mjs";
import { POSTING } from "./payment-posting-guide.mjs";

export const VS = "research/zentist-vs-insidedesk-vs-lassie/";
const STUDY = "research/ai-dental-rcm-software-2026/";
const PUBLISHED = "2026-12-08";
const REVIEWED = "2026-12-08";
const MODIFIED = "2026-12-09"; // AI counts updated with Google AI Overviews
const NP = "Not published on the vendor's site (checked Dec 2026)";

// ---------- Sources (vendor sites and vendor press releases only) ----------
const Z = {
  home: "https://www.zentist.io/",
  llms: "https://www.zentist.io/llms.txt",
  faq: "https://www.zentist.io/faq",
  posting: "https://www.zentist.io/agentic-payment-posting-automation",
  smb: "https://www.zentist.io/remit-ai-smb",
  media: "https://www.zentist.io/media-kit",
  blog: "https://www.zentist.io/blog/best-dental-rcm-software-2026",
};
const I = {
  home: "https://www.insidedesk.com/",
  lp: "https://www.insidedesk.com/lp-revenue-cycle-management-solution",
  remit: "https://www.insidedesk.com/insideremit",
  assist: "https://www.insidedesk.com/insideassist",
  dial: "https://www.insidedesk.com/insidedial",
  about: "https://www.insidedesk.com/about",
  pr2026: "https://www.insidedesk.com/press/insidedesk-secures-12-6-million-growth-financing-led-by-pender-ventures-to-accelerate-ai-powered-dental-revenue-cycle-management",
  pr2023: "https://www.insidedesk.com/press/innovative-dental-rcm-company-insidedesk-secures-funding-to-streamline-processes-enhance-patient-financial-experience",
};
const L = {
  home: "https://www.lassie.ai/",
  company: "https://www.lassie.ai/company",
  pr2026: "https://www.businesswire.com/news/home/20260603909717/en/Lassie-Raises-%2435M-Led-by-Andreessen-Horowitz-to-Build-AI-for-Small-Businesses-to-Run-Themselves",
};

const LABELS = new Map([
  [I.pr2026, "insidedesk.com press release, July 2026"],
  [I.pr2023, "insidedesk.com press release, May 2023"],
  [L.pr2026, "Lassie press release on Business Wire, June 2026"],
]);
const label = (href) => LABELS.get(href) || href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
const a = (href, text) => `<a href="${href}" rel="nofollow noopener">${text}</a>`;
// Inline citation after a vendor claim
const src = (...hrefs) => ` <span class="r-cite">(${hrefs.map((h) => a(h, label(h))).join("; ")})</span>`;

// ---------- Comparison rows: [row, Zentist, InsideDesk, Lassie] ----------
const ROWS = [
  ["Company / founded / HQ",
    `Avicennas Group, Inc. dba Zentist${src(Z.faq)}. Founded in 2015${src(Z.media)}. San Francisco, CA${src(Z.home)}.`,
    `InsideDesk Inc.${src(I.home)}. Founding year: ${NP}; a May 2023 InsideDesk release says it was "founded four years ago"${src(I.pr2023)}. Toronto, Ontario, per its press release dateline, with a fully distributed team${src(I.pr2026, I.about)}.`,
    `Lassie, founded by Steijn Pelle and Frédéric Renken${src(L.pr2026)}. Founding year: ${NP}. San Francisco, per its press release dateline${src(L.pr2026)}.`],
  ["Who it's built for",
    `Remit AI for "Enterprise DSOs & Dental Groups"; Remit Go for "SMBs & Practices"${src(Z.media)}.`,
    `"Multi-location dental organizations", "from emerging dental groups to large enterprise DSOs"${src(I.lp)}.`,
    `Doctors' offices: Lassie says it helps "small businesses run themselves", starting with doctor's offices${src(L.pr2026, L.company)}.`],
  ["Payment posting (ERA/EOB)",
    `AI parsing of EOBs and automated EOB/ERA delivery${src(Z.home)}. Posting agents autopost remittances into the PMS and flag exceptions for review${src(Z.posting)}.`,
    `InsideRemit automates EOB collection and "simplifies dental payment posting by reconciling EFT deposits and remittances"${src(I.remit)}. Automatic posting into the PMS: ${NP}.`,
    `Takes reconciled payment information and records it in the practice's PMS${src(L.home)}.`],
  ["Deposit / EFT reconciliation",
    `Each EFT matched to its remittance; checks tracked by number and deposit date; missing or mismatched payments flagged${src(Z.smb)}. Uses read-only bank access, or emailed bank reports${src(Z.faq)}.`,
    `AI-driven matching of bank deposits to remittances, plus bank statement upload${src(I.remit)}.`,
    `Matches payments to insurers, patients and claims${src(L.home)}.`],
  ["AR follow-up and payer calls",
    `Caviar tracks claim status, identifies denials and organises follow-up into a prioritised workflow${src(Z.media)}. Claim updates can be requested without calling payers${src(Z.smb)}. Automated payer phone calls: ${NP}.`,
    `InsideAssist automates claim status checks, EOB retrieval and denial tracking${src(I.assist)}. InsideDial uses an AI voice assistant to call payers and returns results in 48–72 business hours${src(I.dial)}.`,
    `Lists appeals, reporting and follow-up work among the tasks it automates${src(L.home)}. Automated payer phone calls: ${NP}.`],
  ["Eligibility / verification",
    `Zentist Verify: automated dental insurance eligibility verification${src(Z.llms)}.`,
    NP,
    NP],
  ["Claims submission",
    `Zentist is not a clearinghouse; claims are still submitted through the practice's PMS${src(Z.faq)}.`,
    NP,
    NP],
  ["PMS integrations named",
    `Autoposting "works with Open Dental, Denticon, and Dentrix Ascend"${src(Z.posting)}. Zentist also names Dentrix and Eaglesoft${src(Z.llms)}.`,
    `No PMS named. InsideDesk says it "works seamlessly with your existing PMS"${src(I.assist)}. Named PMS list: ${NP}.`,
    `No PMS named. Lassie says practices do not need to change their existing systems${src(L.home)}. Named PMS list: ${NP}.`],
  ["Automated software vs staffed service",
    `Software using "smart RPA and early-stage Agentic AI"${src(Z.media)}, with a dedicated account manager during onboarding${src(Z.faq)}.`,
    `Software "powered by AI and RPA technologies", with Customer Success, Service and Product teams${src(I.home)}.`,
    `AI software that does the admin work and flags exceptions for the practice's team to review${src(L.home)}.`],
  ["Pricing model",
    `Prices: ${NP}. Zentist says pricing depends on practice size, with volume discounts from 5 locations${src(Z.smb)}.`,
    NP,
    `Prices: ${NP}. Lassie says it "gets paid when it does work for your office" and quotes after reviewing volume and workflows${src(L.home)}.`],
  ["Funding (from a press release)",
    NP,
    `$12.6 million growth financing led by Pender Ventures, with Round13 Capital and Graphite Ventures, announced July 15, 2026${src(I.pr2026)}.`,
    `$35 million Series A led by Andreessen Horowitz, bringing total capital raised to $47 million, announced June 3, 2026${src(L.pr2026)}.`],
];

export function vendorComparisonPage() {
  const up = "../../";
  const url = `${SITE}/${VS}`;
  const headline = "Zentist vs InsideDesk vs Lassie: Dental RCM Software Compared (2026)";
  const description = "A neutral, sourced comparison of Zentist, InsideDesk and Lassie for dental payment posting, reconciliation, AR follow-up and DSO use.";
  const z = count("Zentist"), ins = count("InsideDesk"), las = count("Lassie");
  const vyne = count("Vyne Dental"), dxc = count("DentalXChange");
  const study = (text) => `<a href="${up}${STUDY}">${text}</a>`;

  const FAQS = [
    ["Is Zentist or InsideDesk better for DSOs?", `OpenDev does not rank them; both say they serve DSOs. Zentist builds Remit AI for "Enterprise DSOs & Dental Groups"${src(Z.media)}, and InsideDesk says it serves "emerging dental groups to large enterprise DSOs"${src(I.lp)}. Zentist names the PMS systems its autoposting works with (Open Dental, Denticon and Dentrix Ascend)${src(Z.posting)}, while InsideDesk does not name PMS systems on its site. InsideDesk offers AI payer phone calls through InsideDial${src(I.dial)}. A DSO can ask both vendors the questions in "How to choose" on this page.`],
    ["What is the difference between Zentist and Lassie?", `Zentist says Remit AI is built for DSOs and dental groups and Remit Go for smaller practices${src(Z.media)}, and it also offers eligibility verification through Zentist Verify${src(Z.llms)}. Lassie says it handles the admin work of doctors' offices: enrolling electronic payments, reconciling EFTs and posting payments into the PMS${src(L.home)}. On pricing, Zentist says it depends on practice size${src(Z.smb)}, and Lassie says it gets paid when it does work for the office${src(L.home)}; neither publishes prices.`],
    ["Does InsideDesk do payment reconciliation?", `Yes. InsideDesk's InsideRemit automates EOB collection and matches bank deposits to remittances using AI, with a bank statement upload option${src(I.remit)}.`],
    ["Which dental RCM software works with Open Dental?", `Of these three vendors, Zentist names Open Dental on its site: its autoposting "works with Open Dental, Denticon, and Dentrix Ascend"${src(Z.posting)}. InsideDesk and Lassie do not name specific PMS systems on their sites; InsideDesk says it works with your existing PMS${src(I.assist)} and Lassie says practices do not need to change existing systems${src(L.home)}. Ask each vendor to confirm support for your PMS version.`],
    ["Are there alternatives to Zentist?", `Yes. InsideDesk and Lassie, compared on this page, both offer EOB collection and payment reconciliation${src(I.remit, L.home)}. In OpenDev's ${study("study of 32 AI answers")}, AI tools also often named Vyne Dental (${vyne.total} of 32 answers) and DentalXChange (${dxc.total} of 32). OpenDev's <a href="${up}${RECON}">reconciliation guide</a> compares 12 tools and its <a href="${up}${POSTING}">payment posting guide</a> compares 10 vendors.`],
  ];

  const compare = table(["", "Zentist", "InsideDesk", "Lassie"], ROWS.map(([row, ...cells]) => [esc(row), ...cells]));

  const vendor = (id, name, site, intro, bullets, sources, note = "") => `
        <h3 id="${id}">${name}</h3>
        <p>${intro}</p>
        <ul>${bullets.map((b) => `<li>${b}</li>`).join("")}</ul>${note}
        <p class="r-source">Website: ${a(site, label(site))}. Sources: ${sources.map((s) => a(s, label(s))).join(", ")}, checked December 2026</p>`;

  const vendors = [
    vendor("zentist", "Zentist", Z.home,
      `<strong>Products:</strong> Remit AI (with AutoPosting AI), Caviar (also called Cavi AR) for denials and AR, Remit Go for smaller practices, and Zentist Verify for eligibility${src(Z.llms, Z.media)}.`,
      [
        `<strong>Remit AI:</strong> automated EOB/ERA delivery and reconciliation, AI parsing of EOBs and payment posting automation${src(Z.home)}.`,
        `<strong>Autoposting:</strong> posting agents autopost remittances into the PMS, flag exceptions for review, and follow posting rules ("Skills") the practice can see and change${src(Z.posting)}.`,
        `<strong>Caviar:</strong> tracks claim statuses, identifies denials and organises them into a prioritised workflow${src(Z.media)}.`,
        `<strong>Bank reconciliation:</strong> every EFT is matched to its remittance, using read-only bank access or emailed bank reports${src(Z.smb, Z.faq)}.`,
        `<strong>Onboarding:</strong> implementation typically takes 2–4 weeks, single-location pilots are supported, and ERA/EFT enrollment is included with Remit AI${src(Z.faq)}.`,
      ],
      [Z.home, Z.llms, Z.faq, Z.posting, Z.smb, Z.media],
      `
        <p>Zentist also publishes a blog post comparing itself with other RCM vendors, including InsideDesk and Lassie (${a(Z.blog, "zentist.io blog")}). That comparison is vendor-written, and OpenDev did not use it as a source for any other vendor.</p>`),
    vendor("insidedesk", "InsideDesk", I.home,
      `<strong>Products:</strong> InsideAssist, InsideRemit, InsideDial and InsideIQ${src(I.home)}.`,
      [
        `<strong>InsideAssist:</strong> pulls new claims from the PMS and payer portals, retrieves EOBs and sorts claims by status (denied, pending, paid or underpaid)${src(I.assist)}.`,
        `<strong>InsideRemit:</strong> automates EOB collection and matches EFT deposits to remittances with AI, with a bank statement upload option${src(I.remit)}.`,
        `<strong>InsideDial:</strong> an AI voice assistant calls payers for claim status and denial codes, and returns results in 48–72 business hours${src(I.dial)}.`,
        `<strong>InsideIQ:</strong> tracks denial trends, claim yield, AR aging and team productivity, and integrates with Power BI${src(I.home)}.`,
        `<strong>Who it serves:</strong> "dental groups of all sizes, from emerging dental groups to large enterprise DSOs"${src(I.lp)}.`,
      ],
      [I.home, I.lp, I.remit, I.assist, I.dial, I.about, I.pr2026, I.pr2023]),
    vendor("lassie", "Lassie", L.home,
      `<strong>Products:</strong> Lassie does not list separate product names; it describes one service that handles practice admin work${src(L.home)}.`,
      [
        `<strong>Enrollment:</strong> sets up and manages electronic payment (EFT) enrollments${src(L.home)}.`,
        `<strong>Reconciliation:</strong> matches payments to insurers, patients and claims${src(L.home)}.`,
        `<strong>Posting:</strong> records reconciled payments in the practice's PMS, and flags exceptions when something needs review${src(L.home)}.`,
        `<strong>Onboarding:</strong> usually one to two weeks for offices already on EFT, and up to about eight weeks for full auto-posting with paper checks${src(L.home)}.`,
        `<strong>Security:</strong> Lassie says it enters into HIPAA business associate agreements${src(L.home)}.`,
      ],
      [L.home, L.company, L.pr2026]),
  ].join("\n");

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("compare", "COMPARISON", "How do Zentist, InsideDesk and Lassie compare?", `
        <p><strong>All three automate parts of dental insurance payment work; they differ in who they say they serve, which PMS systems they name and how much they publish.</strong> Each cell links to the vendor page it came from. "${NP}" describes what the vendor publishes, not what the product can or cannot do.</p>
        <p class="r-scroll-hint">Scroll → to see all 3 vendors.</p>
        <div class="r-table-wide r-table-vs">${compare}</div>`),
    S("vendors", "VENDORS", "What does each vendor offer?", `
        <p>Vendors are listed in the same order as the table. OpenDev does not rank them. For more vendors, including outsourced billing services, see the <a href="${up}research/dental-rcm-software-for-dsos/">guide to dental RCM software and services for DSOs</a>.</p>
${vendors}`),
    S("ai-tools", "WHAT AI TOOLS SAY", "How often do AI tools recommend Zentist, InsideDesk and Lassie?", `
        <p><strong>In OpenDev's ${study("December 2026 study")}, ChatGPT, Google Gemini, Perplexity and Google AI Overviews named Zentist in ${z.total} of 32 answers, Lassie in ${las.total} of 32 and InsideDesk in ${ins.total} of 32.</strong></p>
        ${table(["Vendor", "Answers that named it (of 32)", "ChatGPT", "Gemini", "Perplexity", "Google AI Overviews"], [
          ["Zentist", String(z.total), String(z.ChatGPT), String(z.Gemini), String(z.Perplexity), String(z.Google)],
          ["Lassie", String(las.total), String(las.ChatGPT), String(las.Gemini), String(las.Perplexity), String(las.Google)],
          ["InsideDesk", String(ins.total), String(ins.ChatGPT), String(ins.Gemini), String(ins.Perplexity), String(ins.Google)],
        ])}
        <p>The study asked 8 US dental billing and RCM buyer questions once each, logged out: ChatGPT, Google Gemini and Perplexity on December 5, 2026, and Google AI Overviews on December 9, 2026. AI answers change over time, so these counts are a snapshot. The questions, method and full results are in the ${study("study")}.</p>`),
    S("choose", "HOW TO CHOOSE", "What should a DSO ask any dental RCM vendor?", `
        <p><strong>Ask every vendor the same questions, and ask for answers in writing.</strong></p>
        <ol>
          <li><strong>PMS support:</strong> Which practice management systems and versions do you support today, and do you post payments directly into them?</li>
          <li><strong>Multi-location reconciliation:</strong> How do you match deposits to remittances across several locations, TINs and bank accounts?</li>
          <li><strong>Posting accuracy:</strong> How do you measure posting accuracy, and can we see it for practices on our PMS?</li>
          <li><strong>Human review:</strong> Which payments go to an exception queue, and who reviews them: our team or yours?</li>
          <li><strong>Pricing:</strong> Is pricing per location, per claim, per payment or a share of collections, and are there setup fees?</li>
          <li><strong>Implementation time:</strong> How long does onboarding take for a group our size, and what do you need from us?</li>
        </ol>`),
  ];

  const quick = `
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="quickTitle">
          <h2 id="quickTitle">Short answer</h2>
          <p>Each line uses only who the vendor says it serves. OpenDev does not rank these vendors.</p>
          <ul>
            <li><strong>InsideDesk: best fit for large DSOs and multi-location groups</strong> that want separate tools for claims follow-up (InsideAssist), EOB collection and reconciliation (InsideRemit), AI payer calls (InsideDial) and reporting (InsideIQ)${src(I.lp, I.home)}.</li>
            <li><strong>Zentist: best fit for DSOs and dental groups</strong> using Remit AI, with Remit Go for smaller practices${src(Z.media)}.</li>
            <li><strong>Lassie: best fit for independent doctors' offices</strong> that want EFT enrollment, reconciliation and payment posting handled for them${src(L.pr2026, L.home)}.</li>
          </ul>
        </div>
      </section>`;

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / COMPARISON", kicker: "OpenDev Research · Published December 2026 · Last checked December 2026", h1: 'Zentist vs InsideDesk vs Lassie: <span class="title-accent">Dental RCM Software Compared</span> (2026)', lead: "An independent comparison by OpenDev (opendev.agency). No vendor paid to be included or reviewed this page." })}
${quick}
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(FAQS))}
${block(++n, "METHOD", "How we made this page", `
        <p><strong>Last checked: December 2026.</strong></p>
        <p>OpenDev read each vendor's own website and its own press releases in December 2026, and every vendor fact on this page links to the page it came from. Where a vendor's site did not say something, the page says "${NP}". Where a vendor's own pages gave different figures, such as customer counts, OpenDev left the figure out. OpenDev did not use one vendor's description of another vendor as a source, and did not try any of the products itself.</p>
        <p>The AI answer counts come from OpenDev's ${study("December 2026 study")}. OpenDev has no commercial relationship with Zentist, InsideDesk or Lassie, and no vendor paid to be included or reviewed this page.</p>`, "method")}
${block(++n, "ABOUT", "About OpenDev Research", `<p>OpenDev Research is the research arm of OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p>`)}
${cta(up)}`;

  const org = (name, href) => ({ "@type": "Organization", name, url: href });
  return {
    path: VS,
    nav: "research",
    title: "Zentist vs InsideDesk vs Lassie: Dental RCM Compared | OpenDev",
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "Zentist vs InsideDesk vs Lassie", path: VS }],
    jsonld: [{
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      mentions: [org("Zentist", Z.home), org("InsideDesk", I.home), org("Lassie", L.home)],
      author: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og/${VS.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(FAQS, url)],
    sitemap: { priority: "0.7", lastmod: MODIFIED },
    body,
  };
}
