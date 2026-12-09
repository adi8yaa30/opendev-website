// /research/ hub and research articles. Every number comes from the study dataset
// (build/research/dental-rcm-2026.mjs); vendor descriptions were checked against vendor sites.
import { SITE } from "../site.mjs";
import { esc, block, answer, linkCards, table, faqHTML, faqNode, hero, cta, ORG_ID } from "../lib.mjs";
import { STUDY, ANSWERS, VENDORS, TOOLS, count, groupTop } from "../research/dental-rcm-2026.mjs";
import { guidePage, GUIDE } from "../research/payment-reconciliation-guide.mjs";
import { postingPage, POSTING } from "../research/payment-posting-guide.mjs";
import { adToolsPage, AD_TOOLS, RENDER_EXPLAINER } from "../research/ai-ad-tools-guide.mjs";
import { renderExplainerPage } from "../research/render-explainer.mjs";
import { vendorComparisonPage, VS } from "../research/rcm-vendor-comparison.mjs";
import { dsoGuidePage, DSO_GUIDE } from "../research/dso-rcm-guide.mjs";

const PUBLISHED = "2026-12-05";
const MODIFIED = "2026-12-09";
const HUB_MODIFIED = "2026-12-09";
const ART = "research/ai-dental-rcm-software-2026/";
const N = ANSWERS.length; // 32

const pct = (n, d) => `${Math.round((n / d) * 100)}%`;
const c = (name) => count(name);
const list = (arr) => arr.length > 1 ? `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}` : arr[0];
const topNames = (qs, min) => groupTop(qs).filter(([, n]) => n >= min).map(([v, n]) => `${v} (${n} of ${ANSWERS.filter((a) => qs.includes(a.q)).length})`);

function article() {
  const up = "../../";
  const url = `${SITE}/${ART}`;
  const headline = "Best Dental RCM Software in 2026: What ChatGPT, Gemini, Perplexity and Google AI Recommend";
  const description = "We asked ChatGPT, Gemini, Perplexity and Google AI Overviews 8 dental RCM buyer questions. Every vendor they named, how often, and the sources they cited.";
  const z = c("Zentist"), cs = c("CareStack");

  const pp = (v) => ANSWERS.filter((a) => [6, 7].includes(a.q) && VENDORS[v].re.test(a.vendors)).length;
  const findings = [
    `Zentist and CareStack were each named in ${z.total} of ${N} answers (${pct(z.total, N)}) across ChatGPT, Google Gemini, Perplexity and Google AI Overviews, the most of any US dental revenue cycle management (RCM) vendor.`,
    `Vyne Dental (${c("Vyne Dental").total} of ${N} answers), DentalXChange (${c("DentalXChange").total}) and Dentrix (${c("Dentrix").total}) were the next most-named dental billing and RCM vendors.`,
    `Dental insurance payment posting and reconciliation questions produced fragmented AI answers: 8 answers named 29 different vendors, and only Zentist (${pp("Zentist")} of 8) and Dentrix (${pp("Dentrix")} of 8) appeared in more than half.`,
    `Most sources cited by AI tools were published by companies that sell software or billing services: 22 of 29 ChatGPT source domains, while Capterra was the only review site among Google Gemini's 11 source labels. Google AI Overviews mostly cited "best of" lists and vendor product pages.`,
    `Each AI tool recommended differently: ChatGPT named iCoreConnect in ${c("iCoreConnect").ChatGPT} of 8 answers while Google Gemini and Perplexity never named it, Google Gemini named Dentistry Automation (CLEAR RCM) in ${c("Dentistry Automation").Gemini} of 8 answers while ChatGPT and Perplexity never named it, and Google AI Overviews named CareStack in all ${cs.Google} of its answers.`,
    `InsideDesk was named in ${c("InsideDesk").total} of ${N} answers, both by ChatGPT.`,
  ];

  // Most-named first; ties keep this order.
  const tableVendors = ["Zentist", "CareStack", "Vyne Dental", "DentalXChange", "Dentrix", "Open Dental", "Curve Dental", "Denticon", "eAssist", "Dentistry Automation", "Needletail AI", "Medusind", "iCoreConnect", "Dental Claim Support", "Eaglesoft", "Lassie", "InsideDesk"];
  const resultsTable = table(["Vendor", `Answers naming it (of ${N})`, ...TOOLS.map((t) => `${{ Gemini: "Gemini", Google: "AI Overviews" }[t] || t} (of 8)`)],
    tableVendors.map((v) => { const r = c(v); return [esc(VENDORS[v].label), `${r.total} (${pct(r.total, N)})`, ...TOOLS.map((t) => r[t])]; }));

  // Chart: every vendor named in 6 or more answers (the 10th place is a four-way tie at 6).
  const top = tableVendors.filter((v) => c(v).total >= 6);
  const chart = `<figure class="r-chart">
          <figcaption>Vendors named in 6 or more of ${N} answers by ChatGPT, Google Gemini, Perplexity and Google AI Overviews for US dental billing and RCM questions (December 5 and 9, 2026)</figcaption>
          <ol class="r-bars">${top.map((v) => { const n = c(v).total; return `<li><span class="r-bar-name">${esc(v)}</span><span class="r-bar-track" aria-hidden="true"><span class="r-bar" style="width:${((n / N) * 100).toFixed(1)}%"></span></span><span class="r-bar-val">${n} of ${N}</span></li>`; }).join("")}</ol>
        </figure>`;

  const questions = `<ol class="r-questions">${STUDY.questions.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>`;

  const sources = table(["Who published the source", "Domains ChatGPT showed", "Count (of 29)"], [
    ["Dental software and RCM software vendors", "zentist.io, lassie.ai, needletailai.com, scoutiq.ai, view-ai.com, carestack.com, dentrix.com, dentimax.com, docs.teero.com, getaron.ai, xentrios.com, identalsoft.com, dentalmanager.myarassoftware.com, medixdental.com", "14"],
    ["Dental and medical billing service companies", "withwisdom.com, annexmed.com, siriussolutionsglobal.com, cecomputech.com, dentalbillingassist.com", "5"],
    ["General business software vendors", "lucid.now, bill.com, ustechautomations.com", "3"],
    ["Software list and market research sites", "gitnux.org, zipdo.co, worldmetrics.org, comparisoft.com", "4"],
    ["Independent dental technology blogs", "dentistdecoded.com, digitaldentistry.dev", "2"],
    ["Not classified", "certifyhealth.com", "1"],
  ]);

  const faqs = [
    ["Which dental RCM software does ChatGPT recommend most?", `In OpenDev's December 2026 study, ChatGPT named Zentist, Vyne Dental and CareStack most often, each in ${c("Zentist").ChatGPT} of 8 answers to US dental billing and RCM questions. Across all four AI tools in the study, Zentist and CareStack were each named in ${z.total} of ${N} answers.`],
    ["Which software automates dental insurance payment posting, according to AI tools?", `For dental insurance payment posting and reconciliation questions, the four AI tools named Zentist in ${pp("Zentist")} of 8 answers, Dentrix in ${pp("Dentrix")} of 8 and DentalXChange in ${pp("DentalXChange")} of 8. The 8 answers named 29 different vendors in total, so AI recommendations for payment posting software were highly fragmented.`],
    ["What is the best RCM platform for US DSOs according to AI tools?", `For questions about US dental groups, DSOs and multi-location practices, AI tools most often named ${list(topNames([3, 8], 5))}. ChatGPT once recommended InsideDesk or CareStack specifically for large DSOs with 20 or more locations.`],
    ["Why do AI tools recommend different dental billing software?", `ChatGPT, Google Gemini, Perplexity and Google AI Overviews search different sources and summarise them differently. In this study, Google Gemini and Perplexity never named iCoreConnect, which ChatGPT named in ${c("iCoreConnect").ChatGPT} of 8 answers, and Google AI Overviews named CareStack in all ${cs.Google} of its answers.`],
    ["How was this study conducted?", "OpenDev asked ChatGPT, Google Gemini and Perplexity the same 8 US dental billing and RCM buyer questions on December 5, 2026, logged out in a private browser window with a new chat per question. Google AI Overviews were checked for the same 8 questions on December 9, 2026, logged out on google.com. Each vendor named in each of the 32 answers was recorded, with its order and the sources shown."],
    ["Do AI recommendations for dental software change over time?", "Yes. AI answers vary between runs and change as AI tools update their models and sources. This study is a snapshot from December 5 and 9, 2026, with one run per question."],
  ];

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("why", "WHY IT MATTERS", "Why do AI recommendations matter for dental software buyers?", `
        <p>AI assistants are now part of how US dental practices and DSOs research software. A practice manager can ask ChatGPT, Google Gemini or Perplexity, or search Google, for the best dental billing software and get a short list of vendors in seconds.</p>
        <p>In this study, each AI answer named between 4 and 15 vendors, with a median of 7. A dental RCM vendor that is missing from an AI answer is missing from that buyer's first short list.</p>
        <p>This study records which dental billing and RCM vendors ChatGPT, Google Gemini, Perplexity and Google AI Overviews named for 8 typical US buyer questions, and which sources those answers relied on. It reports what the AI tools said. It does not rate or endorse any vendor.</p>`),
    S("method", "METHOD", "How did we run the study?", `
        <p>OpenDev asked 3 AI tools (ChatGPT, Google Gemini and Perplexity) the same 8 dental billing and RCM questions on December 5, 2026. On December 9, 2026, OpenDev added a fourth AI tool, Google AI Overviews, for the same 8 questions. That produced 32 answers.</p>
        <p>The 8 questions, word for word:</p>
        ${questions}
        <ul>
          <li><strong>Setup:</strong> logged out, in a private browser window, with a new chat for every question.</li>
          <li><strong>Runs:</strong> one run per question per AI tool, all on December 5, 2026.</li>
          <li><strong>Location wording:</strong> every question specified a US dental practice, group or DSO.</li>
          <li><strong>What we recorded:</strong> every vendor named in each answer, the order vendors appeared in, and the sources each AI tool showed.</li>
          <li><strong>Counting rule:</strong> a vendor counts as "named" if it appears anywhere in an answer. Product names are grouped under the vendor, for example Dentrix Ascend and Dentrix eClaims under Dentrix, Vyne Trellis under Vyne Dental, and Planet DDS under Denticon.</li>
          <li><strong>Google AI Overviews:</strong> checked on December 9, 2026, in a private browser window, logged out, on google.com with <code>gl=us&amp;hl=en</code>. The searcher was located outside the US, so results may differ slightly from a US search. There was one run per question, and an AI Overview appeared for all 8 questions.</li>
          <li><strong>Evidence:</strong> screenshots of all 32 answers were kept.</li>
        </ul>`),
    S("results", "RESULTS", "Which dental billing and RCM vendors did AI recommend most?", `
        <p>Zentist and CareStack were each named in ${z.total} of ${N} answers (${pct(z.total, N)}) across ChatGPT, Google Gemini, Perplexity and Google AI Overviews. Vyne Dental was named in ${c("Vyne Dental").total} answers, and DentalXChange and Dentrix in ${c("DentalXChange").total} each.</p>
        ${chart}
        <div class="r-table-6">${resultsTable}</div>
        <p>Perplexity named Zentist, Dentrix and Curve Dental most often, each in ${z.Perplexity} of 8 answers. Google Gemini named Vyne Dental in ${c("Vyne Dental").Gemini} of 8 answers, its most-named vendor. Google AI Overviews named CareStack in all ${cs.Google} of its answers.</p>
        <!-- SCREENSHOT: ChatGPT answer to Q1 "What is the best dental revenue cycle management software for US dental practices?" (December 5, 2026). Save as assets/research/dental-rcm-2026/chatgpt-q1.png -->`),
    S("google", "GOOGLE AI OVERVIEWS", "What did Google AI Overviews say?", `
        <p>Google AI Overviews named CareStack in all ${cs.Google} answers, more than any other vendor. Dentrix came next (${c("Dentrix").Google} of 8), followed by Zentist, Vyne Dental and DentalXChange (${c("Zentist").Google} of 8 each).</p>
        <p>Google's AI Overviews mostly cited "best of" lists and vendor product pages. Several of the lists were published in November or December 2026. The lists came from sites such as lucid.now, Elva AI, avized.com, SoftwareSuggest, mConsent and Sirius Solutions Global, and the vendor pages included CareStack, Vyne Dental, Zentist, Dentrix and DentalXChange.</p>
        <p>For the dental payment reconciliation question (question 6), Google AI Overviews focused on patient card payment tools rather than insurance EFT reconciliation. It named mConsent (mPayr), CareStack, Dentrix Pay, Curve Dental, Pearly, Weave and NexHealth.</p>`),
    S("full-cycle", "FULL-CYCLE RCM", "Which full-cycle dental RCM software do AI tools recommend?", `
        <p>For full-cycle dental revenue cycle management (questions 1 and 3), AI tools most often named ${list(topNames([1, 3], 5))}.</p>
        <p>Zentist was named first by Google Gemini and Perplexity for question 1, the general question about the best dental RCM software for US practices, and Google AI Overviews named Vyne Dental first. ChatGPT named 12 vendors for question 1, the longest list of any answer to that question.</p>
        <p>eAssist appeared in 5 of these 8 answers. The same answers also named outsourced dental billing companies such as Medusind, so AI tools mixed RCM software and billing services in one list.</p>`),
    S("claims", "CLAIMS", "Which dental insurance claims software and clearinghouses do AI tools recommend?", `
        <p>For dental insurance claims software (question 2), all four AI tools named Vyne Dental (Vyne Trellis), DentalXChange, Dentrix and CareStack.</p>
        <p>Vyne Dental describes its products as dental revenue cycle management and billing solutions for claims processing and attachments. DentalXChange describes itself as a dental RCM platform; ChatGPT named its ClaimConnect product.</p>
        <p>Perplexity named 10 vendors for question 2, more than ChatGPT (7), Google Gemini (9) or Google AI Overviews (7).</p>`),
    S("pms", "PRACTICE MANAGEMENT", "Which practice management systems with built-in billing do AI tools recommend?", `
        <p>For dental billing software and insurance payment management (questions 4 and 5), AI tools most often named practice management systems: ${list(topNames([4, 5], 6))}.</p>
        <p>Open Dental and Curve Dental were named in all 8 answers to these two questions. Open Dental and Curve Dental both describe their products as dental practice management software.</p>
        <p>Google Gemini gave the longest single answer in the study for question 4, naming 15 vendors.</p>`),
    S("posting", "PAYMENT POSTING", "Which software do AI tools recommend for dental insurance payment posting and reconciliation?", `
        <p>For dental insurance payment posting and reconciliation (questions 6 and 7), AI tools most often named Zentist (${pp("Zentist")} of 8 answers), Dentrix (${pp("Dentrix")} of 8) and DentalXChange (${pp("DentalXChange")} of 8). No other vendor appeared in more than 3 of the 8 answers.</p>
        <p>Payment posting answers were fragmented. The 8 answers named 29 different vendors, including Elva, Fincura, Zeldent, Kato, Rectangle Health, Dentable, ScoutIQ, Dentalrobot.ai, Toothy AI, DentRec, PatientXpress, Posted Dental, mConsent and Pearly.</p>
        <p>ChatGPT, Google Gemini and Google AI Overviews all named Zentist's Remit AI product when asked for software to automate dental insurance payment posting (question 7).</p>
        <p>For a vendor-by-vendor comparison, see our <a href="${up}${GUIDE}">guide to dental payment reconciliation software for DSOs</a>.</p>
        <p>For how posting automation works and which vendors automate it, see our <a href="${up}${POSTING}">guide to dental insurance payment posting automation</a>.</p>
        <h3>Other tools built for this need that AI tools rarely named</h3>
        <p>InsideDesk offers InsideRemit, a dental payment posting and reconciliation product for DSOs. According to insidedesk.com, InsideRemit automates EOB collection from payer portals and matches EFT bank deposits to remittances, with SLA and KPI dashboards for posting teams. No AI tool named InsideDesk or InsideRemit for questions 6 or 7.</p>
        <!-- SCREENSHOT: Google Gemini answer to Q7 "Best software to automate dental insurance payment posting for a US dental practice" (December 5, 2026). Save as assets/research/dental-rcm-2026/gemini-q7.png -->`),
    S("dso", "DSOs", "Which billing software do AI tools recommend for DSOs and multi-location dental practices?", `
        <p>For US dental groups, DSOs and multi-location practices (questions 3 and 8), AI tools most often named ${list(topNames([3, 8], 5))}.</p>
        <p>Several vendors named for multi-location practices are outsourced dental billing companies rather than software. Medusind and Dental Claim Support (DCS), which both describe themselves as dental billing and RCM providers, were named for question 8.</p>
        <p>ChatGPT once recommended "InsideDesk or CareStack" for large DSOs with 20 or more locations, in its answer to question 1. ChatGPT also listed InsideDesk among other vendors worth including in an RFP for question 3. Google Gemini, Perplexity and Google AI Overviews did not name InsideDesk.</p>
        <p>InsideDesk describes itself on insidedesk.com as revenue cycle management software for DSOs. Its products include InsideAssist for claims and AR follow-up, InsideRemit for EOB collection and payment reconciliation, InsideDial for automated payer phone calls and InsideIQ for revenue cycle reporting.</p>
        <p>Comparing specific vendors? See <a href="${up}${VS}">Zentist vs InsideDesk vs Lassie</a>.</p>
        <p>For a vendor-by-vendor guide to RCM software and billing services for DSOs, see <a href="${up}${DSO_GUIDE}">Best Dental RCM Software and Services for US DSOs</a>.</p>
        <!-- SCREENSHOT: ChatGPT answer to Q3 "Best RCM platform for US dental groups and DSOs" (December 5, 2026). Save as assets/research/dental-rcm-2026/chatgpt-q3.png -->`),
    S("sources", "SOURCES", "Which sources do AI tools rely on for dental software recommendations?", `
        <p>Most sources cited by ChatGPT, Google Gemini and Perplexity for dental billing questions were published by companies that sell dental software or billing services. 22 of the 29 source domains ChatGPT showed belong to software vendors or billing service companies.</p>
        ${sources}
        <p>Google Gemini showed 11 source labels: Dentistry Automation, Sirius Solutions Global, CareStack, Capterra, DentalManager (Myaras), BILL, Experion Technologies, Oryx Dental Software, Xentrios, CEC and eBridge RCM. Capterra, a software review site, was the only one that is not a company website.</p>
        <p>Perplexity cited Zentist in several answers. At least 13 of the 20 sources Perplexity cited were vendor websites, including Zentist, Needletail AI, Autumn, Planet DDS, Henry Schein One, Dentrix Ascend, Curve Dental, CareStack and Archy.</p>
        <p>Vendor websites that publish clear, quotable "best software" comparisons are easy for AI tools to cite. Our guide <a href="${up}resources/what-is-aeo/">What is AEO?</a> explains how answer engines choose sources.</p>
        <p>Source owners were classified from each domain's own homepage on December 6, 2026.</p>`),
    S("buyers", "FOR BUYERS", "What does this mean for dental software buyers?", `
        <ul>
          <li><strong>Treat an AI short list as a starting point.</strong> ChatGPT, Google Gemini and Perplexity often cite vendor-written comparisons, so check each vendor's claims directly.</li>
          <li><strong>Ask more than one AI tool.</strong> The four tools named different vendors for the same dental billing question.</li>
          <li><strong>Ask about your exact workflow.</strong> Specific questions, such as ERA/EOB payment posting for a DSO, produced different vendors than general "best dental RCM software" questions.</li>
          <li><strong>Separate software from services.</strong> AI answers mixed dental RCM software, practice management systems and outsourced billing companies in the same lists.</li>
        </ul>`),
    S("limits", "LIMITATIONS", "What are the limitations of this study?", `
        <ul>
          <li>The ChatGPT, Google Gemini and Perplexity answers were collected on December 5, 2026, and the Google AI Overviews on December 9, 2026.</li>
          <li>Each question was asked once per AI tool. AI answers vary between runs and change over time.</li>
          <li>Every question specified the United States. Answers for other countries would differ.</li>
          <li>The answers were collected from India using US-specific wording, logged out; Google AI Overviews used US search settings (<code>gl=us</code>). Location and account history can affect AI answers.</li>
          <li>One ChatGPT answer (question 5) continued beyond what was captured, so it may have named more vendors.</li>
        </ul>`),
  ];

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / STUDY", kicker: "OpenDev Research · Published December 2026 · Data collected December 5 and 9, 2026", h1: 'Best Dental RCM Software in 2026: <span class="title-accent">What ChatGPT, Gemini, Perplexity and Google AI Recommend</span>', lead: "An independent study by OpenDev (opendev.agency). No vendor paid to be included.<br>Updated December 9, 2026: added Google AI Overviews." })}
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="findingsTitle">
          <h2 id="findingsTitle">Key findings</h2>
          <ul>${findings.map((f) => `<li>${f}</li>`).join("")}</ul>
        </div>
      </section>
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(faqs))}
${block(++n, "ABOUT", "About this research", `<p>This study was conducted by OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p><p>The raw data, including all 32 answers and screenshots, is available on request through our <a href="${up}contact/">contact page</a>.</p>`)}
${cta(up)}`;

  return {
    path: ART,
    nav: "research",
    title: "Best Dental RCM Software 2026: What AI Tools Recommend | OpenDev",
    ogTitle: headline,
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "Best Dental RCM Software 2026 (AI study)", path: ART }],
    jsonld: [{
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      author: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      datePublished: PUBLISHED,
      dateModified: MODIFIED,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og/${ART.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(faqs, url)],
    sitemap: { priority: "0.8", lastmod: MODIFIED },
    body,
  };
}

function hub() {
  const up = "../";
  return {
    path: "research/",
    nav: "research",
    title: "Research — How AI Recommends Software | OpenDev",
    description: "Original OpenDev research on which software AI tools like ChatGPT, Google Gemini and Perplexity recommend, with full data and method.",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }],
    pageType: "CollectionPage",
    sitemap: { priority: "0.7", lastmod: HUB_MODIFIED },
    body: `
${hero({ index: "RESEARCH", kicker: "OpenDev Research", h1: 'Original <span class="title-accent">research</span>', lead: "What AI tools actually recommend when buyers ask them for software." })}
      <section class="w-wrap c-intro">${answer(`<strong>OpenDev Research</strong> publishes studies on which products ChatGPT, Google Gemini and Perplexity recommend for real buyer questions, with the questions, method and full results on each page.`)}</section>
${block(1, "STUDIES", "Studies", linkCards([
      { href: ART, name: "Best Dental RCM Software in 2026: What ChatGPT, Gemini, Perplexity and Google AI Recommend", desc: "We asked ChatGPT, Gemini, Perplexity and Google AI Overviews 8 US dental billing questions. Zentist and CareStack were each named in 21 of 32 answers; payment posting answers named 29 different vendors." },
      { href: DSO_GUIDE, name: "Best Dental RCM Software and Services for US DSOs (2026)", desc: "A vendor-by-vendor guide to 11 dental RCM software platforms and billing services for DSOs and multi-location groups, compared on claims, AR, denials, posting and reporting." },
      { href: VS, name: "Zentist vs InsideDesk vs Lassie: Dental RCM Software Compared (2026)", desc: "A neutral, sourced comparison of Zentist, InsideDesk and Lassie on payment posting, reconciliation, AR follow-up, PMS integrations, pricing model and who each serves." },
      { href: GUIDE, name: "Best dental payment reconciliation software for US DSOs (2026)", desc: "A buyer's guide to 12 dental payment reconciliation tools, compared on EOB/ERA collection, bank deposit matching and PMS posting, using facts from each vendor's own website." },
      { href: POSTING, name: "Dental insurance payment posting automation for US DSOs (2026)", desc: "How ERA auto-posting and AI EOB posting work, what still needs a person, and 10 posting automation vendors compared using facts from each vendor's own website." },
    ], up))}
${block(2, "MARKETING", "Marketing & ad tools", linkCards([
      { href: AD_TOOLS, name: "AI tools that make and run ads for US small businesses (2026)", desc: "A research guide to 5 AI tools that create ads and launch them, compared on ad platforms, approval controls, fees and pricing, using facts from each vendor's own website." },
      { href: RENDER_EXPLAINER, name: "What is Render AI (tryrender.ai)? Features and pricing (2026)", desc: "What Render (tryrender.ai) does and costs, sourced from tryrender.ai, and how it differs from Render.com and other products called Render." },
    ], up))}
${cta(up)}`,
  };
}

export function researchPages() {
  return [hub(), article(), guidePage(), postingPage(), adToolsPage(), renderExplainerPage(), vendorComparisonPage(), dsoGuidePage()];
}
