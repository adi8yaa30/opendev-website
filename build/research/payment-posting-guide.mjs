// /research/dental-insurance-payment-posting-automation/ — buyer's guide.
// Every vendor and PMS fact below was checked on that vendor's own website on REVIEWED (see `source` per vendor).
// If a fact is not stated publicly, it is written as "Not stated publicly" or left out. Do not add facts from memory.
// Eaglesoft and Denticon are left out of the native posting section: no vendor documentation on ERA posting could be reached.
import { SITE } from "../site.mjs";
import { esc, block, faqHTML, faqNode, hero, cta, table, ORG_ID } from "../lib.mjs";
import { GUIDE as RECON } from "./payment-reconciliation-guide.mjs";

export const POSTING = "research/dental-insurance-payment-posting-automation/";
const STUDY_PATH = "research/ai-dental-rcm-software-2026/";
const PUBLISHED = "2026-12-06";
const REVIEWED = "2026-12-06";
const REVIEWED_LABEL = "December 6, 2026";

const ext = (href, text) => `<a href="${href}" rel="nofollow noopener">${text}</a>`;
const NS = "Not stated publicly";
const host = (s) => esc(new URL(s).hostname.replace(/^www\./, ""));

// Alphabetical by company, to stay neutral.
const VENDORS = [
  {
    id: "dentable",
    name: "Dentable",
    company: "Dentable",
    source: "https://www.dentable.ai/",
    summary: "Dentable is EOB and ERA payment posting software for US dental practices.",
    facts: [
      "Dentable posts 835 ERAs from the clearinghouse, payer portal PDFs, EOBs scanned at the front desk, one-time virtual card payments and bulk checks that cover many claims.",
      "Dentable posts clean EOBs line by line and holds short payments, denials and claims it cannot find in a review queue, with the reason written out.",
      "Dentable names Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental and Fuse as supported practice management systems.",
      "Dentable charges one flat monthly price that is agreed on a call; the amount is not published.",
    ],
    bestFor: "Independent dental practices that receive a mix of ERAs, scanned paper EOBs and payer portal EOBs.",
    row: ["Dental practices", "Yes: scanned at the desk", "Yes", "Review queue with reason", "Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental, Fuse", "No (flat monthly fee, quoted)"],
  },
  {
    id: "dentalrobot",
    name: "Dentalrobot payment posting",
    company: "Dentalrobot, Inc.",
    source: "https://www.dentalrobot.ai/payment-posting",
    summary: "Dentalrobot payment posting, from Dentalrobot, Inc., is AI payment posting for US DSOs and multi-location dental practices.",
    facts: [
      "Dentalrobot extracts EOB data from more than 300 payer portals and 300 payer phone systems (IVRs) and posts within 24 business hours.",
      "Dentalrobot's payment posting page names Open Dental, Denticon and Dentrix Enterprise as supported practice management systems.",
      "Dentalrobot describes its payment posting as human supported; a review queue and 835 ERA handling are not described.",
      "Dentalrobot publishes payment posting pricing from $0.50 per patient, including EOB extraction, or a flat fee per office.",
    ],
    bestFor: "DSOs on Open Dental, Denticon or Dentrix Enterprise whose payers send most EOBs through payer portals.",
    row: ["DSOs and multi-location practices", NS, NS, "Human supported (method " + NS.toLowerCase() + ")", "Open Dental, Denticon, Dentrix Enterprise", "Yes: from $0.50 per patient"],
  },
  {
    id: "dentistry-automation",
    name: "Dentistry Automation payment posting",
    company: "Dentistry Automation",
    source: "https://dentistryautomation.com/payment-posting/",
    sources: ["https://dentistryautomation.com/"],
    summary: "Dentistry Automation, based in Minnetonka, Minnesota, offers AI payment posting with human support for US dental practices and DSOs.",
    facts: [
      "Dentistry Automation maps 835 ERA and payer portal remittance data to claims, service lines and adjustments; support for paper EOBs and checks is confirmed during a discovery phase.",
      "Dentistry Automation writes clean items back to the PMS where the connection allows, and routes uncertain matches, unusual adjustments, denials and missing remittances to exception queues worked by staff.",
      "Dentistry Automation's payment posting page names Denticon, Open Dental, Dentrix and Eaglesoft; its homepage lists more systems, including Dentrix Ascend and Dentrix Enterprise, with configuration confirmed in discovery.",
      "Dentistry Automation prices by written quote, based on the PMS, the number of locations and the workflows automated.",
    ],
    bestFor: "Multi-location dental groups that want posting automation combined with human-supported revenue cycle services.",
    row: ["Practices and DSOs", "Confirmed in discovery", "Yes", "Exception queues worked by staff", "Denticon, Open Dental, Dentrix, Eaglesoft; more listed, confirmed in discovery", "No (written quote)"],
  },
  {
    id: "elva",
    name: "Elva",
    company: "Elva Health Technologies",
    source: "https://www.elva.ai/insurance/payment-posting/",
    summary: "Elva, from Elva Health Technologies, is an AI workspace for US dental practices that includes insurance payment posting.",
    facts: [
      "Elva posts ERA payments read from the practice management system, paper EOBs uploaded to its Document Center and virtual card payments. Elva does not receive ERAs itself and works alongside the existing clearinghouse.",
      "Elva checks payer portals and payer phone lines when an ERA is incomplete, and asks staff a single question about an unusual payment only after trying every channel.",
      "Elva reverses any posting that fails its read-back check and returns it to staff with the reason.",
      "Elva names Dentrix, Dentrix Ascend, Open Dental, Eaglesoft, Curve Dental, Denticon and CareStack; no price is published.",
    ],
    bestFor: "Solo practices, groups and DSOs that want insurance payment posting and front-office AI in one product.",
    row: ["Solo practices, groups, DSOs", "Yes: Document Center upload", "Yes: ERAs read from the PMS", "One question to staff; failed postings reversed", "Dentrix, Dentrix Ascend, Open Dental, Eaglesoft, Curve Dental, Denticon, CareStack", "No"],
  },
  {
    id: "insidedesk",
    name: "InsideRemit (InsideDesk)",
    company: "InsideDesk",
    source: "https://www.insidedesk.com/insideremit",
    sources: ["https://www.insidedesk.com/"],
    summary: "InsideRemit, from InsideDesk, is dental payment posting software for US dental service organizations (DSOs) that reconciles EFT deposits and remittances.",
    facts: [
      "InsideDesk InsideRemit collects EOBs from payer portals automatically and keeps remittances in one workspace for the DSO posting team.",
      "InsideDesk InsideRemit matches bank deposits to remittances with assisted, AI-driven EFT matching, using a bank statement upload.",
      "InsideDesk InsideRemit gives billing leaders SLA dashboards, KPIs and audit trails for posting teams; exception queues are not described.",
      "insidedesk.com says InsideRemit connects EFT deposits, remittances and PMS data, but names no practice management system and publishes no price.",
    ],
    bestFor: "Enterprise DSOs with a central billing office that need payer portal EOB collection, EFT matching and team-level SLA reporting.",
    row: ["DSOs", NS, NS, NS + " (offers SLA dashboards, KPIs and audit trails)", NS + " (uses PMS data)", "No"],
  },
  {
    id: "lassie",
    name: "Lassie",
    company: "Lassie",
    source: "https://www.lassie.ai/",
    summary: "Lassie is AI billing administration software for US healthcare practices, including dental offices, that posts insurance payments and reconciles EFTs.",
    facts: [
      "Lassie pulls EOBs from payer portals, enrolls practices in electronic payments, matches payments to insurers, patients and claims, and records them in the PMS.",
      "Lassie states that 98% of its posting is handled autonomously, and that exceptions are flagged for staff review.",
      "Lassie publishes no list of supported practice management systems; an example on its homepage mentions Dentrix.",
      "Lassie is paid for work done and quotes after reviewing volume. Setup takes one to two weeks for practices already on EFT, and up to about eight weeks for practices still receiving paper checks.",
    ],
    bestFor: "Practices that want usage-based pricing and are moving insurance payments from paper checks to EFT.",
    row: ["Healthcare practices, including dental", "Paper checks moved to EFT", NS, "Exceptions flagged for staff", "Not named", "No (usage-based, quoted)"],
  },
  {
    id: "posted-dental",
    name: "Posted Dental",
    company: "Posted Dental",
    source: "https://www.posteddental.com/",
    summary: "Posted Dental, based in Denver, Colorado, is EOB and ERA posting software for US dental practices that run Open Dental.",
    facts: [
      "Posted Dental reads payer portal PDFs, scanned paper EOBs and 835 files, and installs on the server that already runs Open Dental.",
      "Posted Dental sends any item it is not certain about to a waiting row instead of the ledger, and staff approve each posting with one click.",
      "Posted Dental publishes pricing of $199 per month per location, with unlimited claims, no setup fee, no contract and the first 30 days free.",
    ],
    bestFor: "Open Dental practices that want published per-location pricing.",
    row: ["Open Dental practices", "Yes: scanned", "Yes: 835 files", "Waiting row; one-click approval", "Open Dental", "Yes: $199/month per location"],
  },
  {
    id: "scoutiq",
    name: "ScoutIQ",
    company: "ScoutIQ",
    source: "https://scoutiq.ai/insurance-billing",
    sources: ["https://scoutiq.ai/integrations", "https://scoutiq.ai/pricing"],
    summary: "ScoutIQ is AI dental billing automation for US dental practices, groups and DSOs that posts insurance payments and reconciles them to deposits.",
    facts: [
      "ScoutIQ receives EOBs and ERAs by upload, through a ScoutIQ PO box for paper, from the clearinghouse or from payer portals, and processes virtual card payments with the card fee booked separately.",
      "ScoutIQ posts insurance payments and adjustments to the PMS ledger and updates claim notes and statuses; staff see underpayments and denials with the reason.",
      "ScoutIQ states that it connects to 59 practice management systems, including Dentrix, Eaglesoft, Open Dental, Curve Dental and CareStack, and that practices go live in 48 hours.",
      "ScoutIQ has no public price list; insurance billing is priced as a share of collections or as a fixed volume price.",
    ],
    bestFor: "Groups and DSOs that want posting and deposit reconciliation from one vendor across many types of PMS.",
    row: ["Practices, groups, DSOs", "Yes: upload or PO box", "Yes", "Underpayments and denials sent to staff with reason", "59 PMS, including Dentrix, Eaglesoft, Open Dental, Curve Dental, CareStack", "No"],
  },
  {
    id: "view-ai",
    name: "VIEW AI",
    company: "VIEW AI",
    source: "https://view-ai.com/payment-posting",
    sources: ["https://view-ai.com/pricing", "https://view-ai.com/solutions"],
    summary: "VIEW AI is insurance payment posting software for US dental offices that keep billing in-house.",
    facts: [
      "VIEW AI reads ERAs and scanned paper EOBs and posts routine payments to Dentrix, Eaglesoft, Open Dental and WinOMS.",
      "VIEW AI flags partial payments and denials for staff, who handle follow-up and appeals.",
      "VIEW AI serves individual practices, group practices, DSOs and billing services.",
      "VIEW AI charges per EOB read and per payment posted, with no per-seat fee and no setup fee for practices that start by December 31, 2026; groups and DSOs get custom pricing.",
    ],
    bestFor: "In-house billing teams on Dentrix, Eaglesoft, Open Dental or WinOMS that want routine posting automated.",
    row: ["Practices, groups, DSOs, billing services", "Yes: scanned", "Yes", "Partial payments and denials flagged for staff", "Dentrix, Eaglesoft, Open Dental, WinOMS", "Usage-based model; rates " + NS.toLowerCase()],
  },
  {
    id: "zentist",
    name: "Remit AI and AutoPosting AI (Zentist)",
    company: "Zentist",
    source: "https://www.zentist.io/payment-posting-automation",
    sources: ["https://www.zentist.io/llms.txt", "https://www.zentist.io/remitai/automatic-payment-posting-to-open-dental-with-remit-ai-r", "https://www.zentist.io/remit-ai-smb"],
    summary: "Remit AI, from Zentist, is payment posting and remittance automation for US DSOs and dental groups, and AutoPosting AI is the Zentist posting product for Open Dental built on Remit AI.",
    facts: [
      "Zentist Remit AI handles ERA/835 files, EOBs collected from payer portals, paper EOBs and lockbox check uploads, and its posting agents post remittances into the PMS.",
      "Zentist Remit AI flags exceptions for staff review, and posting rules are set up as if/then rules with a history of who changed each rule.",
      "Zentist's llms.txt lists Open Dental, Dentrix, Eaglesoft and Denticon as supported PMS, and the Remit AI posting page names Open Dental, Denticon and Dentrix Ascend. The AutoPosting AI page says it currently integrates only with Open Dental, and llms.txt says it connects through the native Open Dental API.",
      "Zentist does not publish a price. Its llms.txt says Remit AI is not sold as a fully standalone product, and volume discounts start at 5 locations.",
    ],
    bestFor: "DSOs and dental groups that want payment posting as part of a wider Zentist RCM platform; confirm PMS support in writing.",
    row: ["DSOs and dental groups", "Yes", "Yes", "Exceptions flagged for review", "Open Dental, Dentrix, Eaglesoft, Denticon (llms.txt); posting page also names Dentrix Ascend", "No"],
  },
];

const NATIVE = {
  dentrix: "https://www.dentrix.com/dental-solutions/dental-insurance-billing-and-collections/automate-payment-posting/",
  ascend: "https://www.dentrixascend.com/dental-solutions/dental-insurance-billing-and-collections/automate-payment-posting/",
  od: ["https://www.opendental.com/manual/era835workflow.html", "https://www.opendental.com/manual/claimsera835.html"],
};

const FAQS = [
  ["What is dental insurance payment posting?", "Dental insurance payment posting is recording each insurance payment, with its adjustments and write-offs, against the correct claim line on the patient ledger in the practice management system (PMS). Payment posting is different from payment reconciliation, which checks posted payments against bank deposits."],
  ["Can dental insurance payments be posted automatically?", "Yes, in part. Dentrix, Dentrix Ascend and Open Dental state in their own documentation that they can auto-post standard 835 ERAs, and AI posting tools also read paper and payer portal EOBs. Denials, underpayments and unmatched payments still need human review."],
  ["What is the difference between ERA posting and EOB posting?", "An ERA (electronic remittance advice, the 835 file) is a standard electronic file that a practice management system can read and post automatically. An EOB (explanation of benefits) is a paper or PDF document that a person or AI software must read before the payment can be posted."],
  ["Which payment posting software works with Dentrix, Eaglesoft and Open Dental?", "Dentable, Elva, ScoutIQ and VIEW AI each name Dentrix, Eaglesoft and Open Dental on their own websites, and Dentistry Automation names all three on its payment posting page. Zentist lists all three in its llms.txt, but its AutoPosting AI page says it currently integrates only with Open Dental."],
  ["How do DSOs handle payment posting across many locations?", "Many DSOs post insurance payments from a central billing office that works ERAs and EOBs for every location. Posting automation vendors that describe DSO or multi-location support include Dentalrobot, Dentistry Automation, InsideDesk InsideRemit, ScoutIQ and Zentist Remit AI."],
  ["Does InsideDesk automate payment posting?", "InsideDesk describes InsideRemit as software that automates dental payment posting by connecting EFT deposits, remittances and PMS data, with automated EOB collection from payer portals. insidedesk.com does not name the practice management systems InsideRemit works with."],
];

export function postingPage() {
  const up = "../../";
  const url = `${SITE}/${POSTING}`;
  const headline = "Dental Insurance Payment Posting Automation for US DSOs: How It Works and What to Buy (2026)";
  const description = "How US DSOs automate dental insurance payment posting: ERA vs paper EOB posting, exceptions, PMS write-back and the vendors that do it.";
  const reconLink = (text) => `<a href="${up}${RECON}">${text}</a>`;

  const quick = `
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="quickTitle">
          <h2 id="quickTitle">Quick answer</h2>
          <p>Dental insurance payment posting means recording each insurance payment and adjustment against the right claim line in the practice management system (PMS). Standard 835 ERAs can often be auto-posted by the PMS itself, as Dentrix, Dentrix Ascend and Open Dental describe in their own documentation. Most manual posting work remains in paper EOBs, payer portal EOBs and virtual card payments. US DSOs automate that work with AI posting tools that read EOBs, post routine payments and send exceptions to a person.</p>
        </div>
      </section>`;

  const eraVsAi = table(["", "ERA auto-posting", "AI EOB posting"], [
    ["Input type", "Standard 835 ERA files", "Paper EOBs, payer portal PDFs and ERAs; some tools also handle virtual card payments"],
    ["Which payers", "Payers that send ERAs and that the practice is enrolled with", "Any payer whose EOB can be scanned, downloaded or retrieved from a payer portal"],
    ["Setup", "ERA enrollment with each payer and the clearinghouse, then PMS settings", "PMS connection, payer portal access and posting rules, configured with the vendor"],
    ["Exceptions", "Claims that fail matching stay on the ERA for manual posting", "Uncertain items go to a review queue or to staff, with a reason"],
    ["Typical tool", "Native PMS feature plus a clearinghouse, for example Open Dental with DentalXChange ClaimConnect", "AI posting vendor, such as the vendors profiled in this guide"],
  ]);

  const summary = table(
    ["Software", "Company", "Built for", "Reads paper EOBs", "ERA posting", "Exception handling", "PMS write-back (named)", "Pricing public?"],
    VENDORS.map((v) => [`<a href="#${v.id}">${esc(v.name)}</a>`, esc(v.company), ...v.row.map(esc)]));

  const profiles = VENDORS.map((v) => `
        <h3 id="${v.id}">${esc(v.name)}</h3>
        <p><strong>${v.summary}</strong></p>
        <ul>${v.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
        <p><strong>Best for:</strong> ${v.bestFor}</p>
        <p class="r-source">Source: ${[v.source, ...(v.sources || [])].map((s, i) => ext(s, i ? `source ${i + 1}` : host(s))).join(", ")}, checked ${REVIEWED_LABEL}</p>`).join("\n");

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("what", "DEFINITION", "What is dental insurance payment posting?", `
        <p><strong>Dental insurance payment posting is the step where a dental practice records each insurance payment in its practice management system (PMS), line by line, against the claim the payment pays.</strong></p>
        <p>A payment is posted from its remittance: an electronic remittance advice (ERA, the 835 file) or a paper or payer portal explanation of benefits (EOB). For each procedure on the claim, the poster records the amount paid, the contractual adjustment or write-off, and the patient's share. Correct posting keeps the patient ledger, insurance AR and patient statements accurate.</p>
        <p>Payment posting is not the same as payment reconciliation. Posting puts the payment on the ledger. Reconciliation checks that posted payments match the EFTs, checks and virtual card payments that reached the bank. Bank matching is covered in OpenDev's ${reconLink("guide to dental payment reconciliation software")}.</p>`),
    S("dso", "DSO SCALE", "Why is payment posting harder for DSOs?", `
        <p><strong>Payment posting is harder for dental service organizations (DSOs) because the volume, the number of payers and the number of systems grow with every location.</strong></p>
        <ul>
          <li><strong>Many locations:</strong> a DSO posts payments for dozens of offices, often from a central billing office.</li>
          <li><strong>Multiple tax IDs:</strong> payers pay each TIN separately, and one payment can cover patients at several locations.</li>
          <li><strong>Many payers:</strong> each payer has its own remittance format, portal and enrollment rules.</li>
          <li><strong>Paper and portal EOBs:</strong> payers that do not send ERAs force staff to download portal PDFs or scan paper EOBs.</li>
          <li><strong>Posting backlogs:</strong> unposted payments make insurance AR look older than it is and delay correct patient statements.</li>
        </ul>`),
    S("era-vs-ai", "COMPARISON", "ERA auto-posting vs AI EOB posting: what is the difference?", `
        <p><strong>ERA auto-posting reads standard 835 files inside the PMS, while AI EOB posting reads paper and portal documents that a PMS cannot read on its own.</strong></p>
        ${eraVsAi}`),
    S("automation", "SCOPE", "What can and cannot be automated in dental payment posting?", `
        <p><strong>Routine, clean payments can be posted automatically, but payments that need a judgment still need a person.</strong></p>
        <p>Can be automated:</p>
        <ul>
          <li>Routine ERA lines that match a claim and pay as expected.</li>
          <li>Standard contractual adjustments and write-offs, following the practice's rules.</li>
          <li>Data extraction from paper, PDF and payer portal EOBs.</li>
        </ul>
        <p>Needs human review:</p>
        <ul>
          <li>Denials, which need follow-up or an appeal.</li>
          <li>Underpayments and overpayments against the expected fee.</li>
          <li>Bundled payments that cover several patients or claims.</li>
          <li>Payments that cannot be matched to a claim.</li>
        </ul>`),
    S("native", "NATIVE PMS", "Can your PMS auto-post insurance payments on its own?", `
        <p><strong>Dentrix, Dentrix Ascend and Open Dental each state in their own documentation that they can auto-post 835 ERAs; paper and payer portal EOBs still need another method.</strong></p>
        <p><strong>Dentrix:</strong> Dentrix, the desktop practice management system from Henry Schein One, states on dentrix.com that ERAs are matched to claims and posted automatically to the correct patient ledger. Dentrix flags denied or partially paid claims in the ledger for follow-up. The dentrix.com page does not describe a review mode or name the clearinghouse used.</p>
        <p><strong>Dentrix Ascend:</strong> Dentrix Ascend, the cloud practice management system from Henry Schein One, downloads and matches remittance files from supported payers. Dentrix Ascend posts payments with matching adjustments and write-offs to patient ledgers, and flags denied or partially paid claims.</p>
        <p><strong>Open Dental:</strong> Open Dental, from Open Dental Software, has three ERA automation modes: Review All, Semi-automatic and Fully-automatic. Automatic ERA download works through DentalXChange ClaimConnect, Denti-Cal and Electronic Dental Services, with the Open Dental Service running on the office server. ERAs with claims that fail matching, and claims with adjustment reason codes the office excludes, stay for manual processing.</p>
        <p>Eaglesoft and Denticon are not covered here, because OpenDev could not reach vendor documentation on their ERA posting.</p>
        <p class="r-source">Source: ${ext(NATIVE.dentrix, "dentrix.com")}, ${ext(NATIVE.ascend, "dentrixascend.com")}, ${ext(NATIVE.od[0], "Open Dental manual")}, ${ext(NATIVE.od[1], "source 4")}, checked ${REVIEWED_LABEL}</p>`),
    S("vendors", "VENDORS", "Which payment posting automation vendors should US DSOs consider?", `
        <p>The vendors below are listed in alphabetical order by company. OpenDev does not rank them.</p>
${profiles}`),
    S("summary", "SUMMARY", "How do dental payment posting tools compare?", `
        <p>This table compares 10 dental payment posting automation tools, using only what each vendor states on its own website. "Not stated publicly" means the vendor's website does not say.</p>
        <p class="r-scroll-hint">Scroll sideways to see all 8 columns.</p>
        <div class="r-table-wide r-table-8">${summary}</div>`),
    S("rollout", "ROLLOUT", "How should a DSO roll out posting automation?", `
        <p><strong>A DSO should measure its posting work first, pilot posting automation at a few locations, and expand once auto-post and error rates are stable.</strong></p>
        <ol>
          <li><strong>Measure the backlog.</strong> Count unposted payments and days behind, and the share of payments that arrive as ERAs versus paper or portal EOBs.</li>
          <li><strong>Pilot at 2 to 3 locations.</strong> Choose locations with different payers, and with each PMS the DSO runs.</li>
          <li><strong>Set exception rules.</strong> Decide which denials, underpayments, overpayments and write-offs above a threshold go to a person.</li>
          <li><strong>Track two rates.</strong> Measure the auto-post rate (payments posted without a person) and the error rate (postings later corrected).</li>
          <li><strong>Expand.</strong> Add locations in groups once both rates are stable, and reconcile posted totals to bank deposits as described in the ${reconLink("payment reconciliation guide")}.</li>
        </ol>`),
    S("ai", "AI ANSWERS", "What do AI tools recommend for dental payment posting?", `
        <p><strong>In OpenDev's December 5, 2026 study, ChatGPT, Google Gemini and Perplexity each named a different set of payment posting tools, and Zentist was the only vendor all three named.</strong> The study asked each AI tool the same question, logged out, with one run per question.</p>
        ${table(["AI tool", "“Best software to automate dental insurance payment posting for a US dental practice”"], [
          ["ChatGPT", "Dentable, Elva, Zentist (Remit AI), ScoutIQ, Dentrix (automated ERA posting)"],
          ["Google Gemini", "Zentist (Remit AI / Remit Go), Dentalrobot.ai, Toothy AI, Dentistry Automation (CLEAR RCM), Open Dental + DentalXChange / Vyne, Dentrix eClaims, Oryx Dental / Curve Dental, Change Healthcare"],
          ["Perplexity", "Dentrix Ascend, Curve Dental, Posted Dental, Zentist"],
        ])}
        <ul>
          <li>Zentist was the only vendor named by ChatGPT, Google Gemini and Perplexity.</li>
          <li>InsideDesk and InsideRemit were not named by any of the three AI tools.</li>
          <li>Google Gemini named "Dentistry Automation (CLEAR RCM)". On dentistryautomation.com, CLEAR RCM is a book about the dental revenue cycle, not a software product.</li>
        </ul>
        <p>The full method and results are in the study <a href="${up}${STUDY_PATH}">Best Dental RCM Software in 2026</a></p>
        <p>Comparing specific vendors? See <a href="${up}research/zentist-vs-insidedesk-vs-lassie/">Zentist vs InsideDesk vs Lassie</a>.</p>
        <p>For RCM software and billing services beyond this step, see the <a href="${up}research/dental-rcm-software-for-dsos/">guide to dental RCM software and services for DSOs</a>.</p>`),
  ];

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / BUYER'S GUIDE", kicker: `OpenDev Research · Published December 2026 · Last reviewed ${REVIEWED_LABEL}`, h1: 'Dental Insurance Payment Posting Automation for US DSOs: <span class="title-accent">How It Works and What to Buy</span> (2026)' })}
${quick}
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(FAQS))}
${block(++n, "METHOD", "How we made this guide", `
        <p>OpenDev took every vendor and PMS fact in this guide from each vendor's own public website or documentation on ${REVIEWED_LABEL}. The source pages are linked in each profile. Where a vendor's website does not state a feature, integration or price, this guide says "Not stated publicly".</p>
        <p>OpenDev has no commercial relationship with any vendor listed and was not paid for placement. Pricing and features change; readers should confirm details with each vendor.</p>
        <p>The AI answer data comes from OpenDev's study <a href="${up}${STUDY_PATH}">Best Dental RCM Software in 2026</a></p>`, "method")}
${block(++n, "ABOUT", "About OpenDev Research", `<p>OpenDev Research is the research arm of OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p>`)}
${cta(up)}`;

  return {
    path: POSTING,
    nav: "research",
    title: "Dental Insurance Payment Posting Automation for DSOs (2026) | OpenDev",
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "Dental insurance payment posting automation guide (2026)", path: POSTING }],
    jsonld: [{
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      author: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      datePublished: PUBLISHED,
      dateModified: REVIEWED,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og/${POSTING.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(FAQS, url), {
      "@type": "ItemList",
      "@id": `${url}#vendors`,
      name: "Dental payment posting automation software reviewed (alphabetical)",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: VENDORS.length,
      itemListElement: VENDORS.map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.name, url: `${url}#${v.id}` })),
    }],
    sitemap: { priority: "0.8", lastmod: REVIEWED },
    body,
  };
}
