// /research/dental-payment-reconciliation-software/ — buyer's guide.
// Every vendor fact below was checked on the vendor's own website on REVIEWED (see `source` per vendor).
// If a fact is not stated publicly, it is written as "Not stated publicly" or left out. Do not add facts from memory.
import { SITE } from "../site.mjs";
import { esc, block, faqHTML, faqNode, hero, cta, table, ORG_ID } from "../lib.mjs";

export const GUIDE = "research/dental-payment-reconciliation-software/";
const STUDY_PATH = "research/ai-dental-rcm-software-2026/";
const POSTING_PATH = "research/dental-insurance-payment-posting-automation/";
const PUBLISHED = "2026-12-06";
const REVIEWED = "2026-12-06";
const REVIEWED_LABEL = "December 6, 2026";

const ext = (href, text) => `<a href="${href}" rel="nofollow noopener">${text}</a>`;
const NS = "Not stated publicly";

// Alphabetical, to stay neutral.
const VENDORS = [
  {
    id: "dentable",
    short: "Dentable",
    name: "Dentable",
    company: "Dentable",
    source: "https://www.dentable.ai/",
    summary: "Dentable is EOB and ERA payment posting software for US dental practices.",
    facts: [
      "Dentable reads 835 ERAs, payer portal EOBs, scanned or forwarded PDF EOBs and one-time virtual card payments, then posts line by line with write-offs into Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental or Fuse.",
      "Dentable checks that each posted batch adds up to its check or EFT, and holds uncertain items in a review queue with the reason.",
      "Dentable charges one flat monthly fee agreed on a call, with no percentage of collections; no price is published.",
    ],
    bestFor: "Independent and small group dental practices that want EOB posting handled inside their existing practice management system.",
    consider: "you want a flat monthly price rather than a percentage of collections.",
    notIdeal: "you need documented DSO or multi-location features, because dentable.ai does not describe them.",
    row: ["Dental practices", "Yes: ERAs, payer portals, scanned EOBs", "Yes: batch-to-check/EFT matching", "Yes: Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental, Fuse", "No (flat monthly fee, quoted)"],
  },
  {
    id: "dentalrobot",
    short: "Dentalrobot",
    name: "Dentalrobot payment posting",
    company: "Dentalrobot, Inc.",
    source: "https://www.dentalrobot.ai/payment-posting",
    summary: "Dentalrobot payment posting, from Dentalrobot, Inc., is AI payment posting automation for US DSOs and multi-location dental practices.",
    facts: [
      "Dentalrobot extracts EOB data from payer portals and payer phone systems (IVRs) and posts to patient ledgers in Open Dental, Denticon or Dentrix Enterprise.",
      "Dentalrobot lists bank reconciliation through a partnership with Autonomy, without describing how deposit matching works.",
      "Dentalrobot publishes payment posting pricing from $0.50 per patient, including EOB extraction.",
    ],
    bestFor: "DSOs on Open Dental, Denticon or Dentrix Enterprise that receive most remittances as payer portal EOBs.",
    consider: "published per-patient pricing matters to your budget process.",
    notIdeal: "your practice management system is not one of the three named, or if you need documented bank deposit matching.",
    row: ["DSOs and multi-location practices", "Yes: payer portals and IVRs", "Via partner (Autonomy); method not stated", "Yes: Open Dental, Denticon, Dentrix Enterprise", "Yes: from $0.50 per patient"],
  },
  {
    id: "dentalxchange",
    short: "ERAConnect",
    name: "DentalXChange ERAConnect",
    company: "DentalXChange",
    source: "https://www.dentalxchange.com/product/era",
    summary: "ERAConnect, from DentalXChange, is an ERA enrollment and management service from a US dental clearinghouse and revenue cycle platform.",
    facts: [
      "DentalXChange enrolls practices for ERAs with payers, delivers them in one place, and matches each ERA to its claim with an automatic status update.",
      "DentalXChange makes ERAs available on its dashboard or through the practice management software, and lists Reconcile AI, a claim-to-payment matching product, as coming soon.",
      "DentalXChange does not describe bank deposit matching or paper EOB collection on its ERA page; pricing is sent on request.",
    ],
    bestFor: "Dental practices and DSOs that need dependable 835 ERA enrollment and delivery as the base for payment posting.",
    consider: "your practice management system already auto-posts ERAs; the Open Dental manual names DentalXChange ClaimConnect for automatic ERA download.",
    notIdeal: "you need payer portal EOB collection or bank deposit matching, because neither is described.",
    row: ["Practices, DSOs, payers", "ERA enrollment and delivery", NS, "ERAs available in the PMS; posting " + NS.toLowerCase(), "No (quote on request)"],
  },
  {
    id: "dentistry-automation",
    short: "Dentistry Automation",
    name: "Dentistry Automation payment posting",
    company: "Dentistry Automation",
    source: "https://dentistryautomation.com/payment-posting/",
    summary: "Dentistry Automation, based in Minnetonka, Minnesota, offers AI dental payment posting with human support for US dental practices and DSOs.",
    facts: [
      "Dentistry Automation combines ERA data, digital EOBs and payer portal remittances in one workflow and writes back to Denticon, Open Dental, Dentrix, Eaglesoft and other systems where the PMS connection allows.",
      "Dentistry Automation routes uncertain matches and unusual adjustments to staff exception queues, and states that bank deposit matching depends on access to settlement data.",
      "CLEAR RCM, named on dentistryautomation.com, is a book about the dental revenue cycle, not the posting product; pricing is a written quote.",
    ],
    bestFor: "Multi-location dental groups that want payment posting automation combined with human-supported revenue cycle services.",
    consider: "you want PMS and payer scope confirmed in a discovery phase before go-live.",
    notIdeal: "you need bank deposit matching guaranteed from day one, because the vendor describes it as conditional.",
    row: ["Practices and DSOs", "Yes: ERAs, digital EOBs, payer portals", "Conditional on settlement data access", "Yes, where supported: Denticon, Open Dental, Dentrix, Eaglesoft", "No (written quote)"],
  },
  {
    id: "elva",
    short: "Elva",
    name: "Elva",
    company: "Elva Health Technologies",
    source: "https://www.elva.ai/insurance/deposit-reconciliation/",
    sources: ["https://www.elva.ai/insurance/"],
    summary: "Elva, from Elva Health Technologies, is an AI workspace for US dental practices that includes insurance payment posting and deposit reconciliation.",
    facts: [
      "Elva collects EOBs from payer portals and paper (fax, upload or photo), reads payments to the claim line, and posts to Dentrix, Dentrix Ascend, Open Dental, Eaglesoft, Curve Dental, Denticon and CareStack.",
      "Elva matches electronic deposits by trace number and amount, and paper checks by amount and date, from an uploaded bank statement file.",
      "Elva also handles calls, scheduling, recall and forms, and sends staff only the items it could not finish; no price is published.",
    ],
    bestFor: "Dental practices that want front-office AI and insurance payment posting in one product.",
    consider: "you want posting and deposit reconciliation without giving the vendor bank login access; Elva works from statement uploads.",
    notIdeal: "you only want a standalone payment posting tool, because Elva is sold as a wider front-office workspace.",
    row: ["Solo practices, groups, DSOs", "Yes: payer portals, paper EOBs; ERAs via your clearinghouse", "Yes: by trace number and amount", "Yes: Dentrix, Dentrix Ascend, Open Dental, Eaglesoft, Curve Dental, Denticon, CareStack", "No"],
  },
  {
    id: "fincura",
    short: "Fincura",
    name: "Fincura",
    company: "Fincura Technologies, Inc.",
    source: "https://fincura.ai/",
    summary: "Fincura, from Fincura Technologies, is EOB and ERA payment posting and deposit reconciliation software for US healthcare practices, including dental practices and DSOs.",
    facts: [
      "Fincura ingests 835 ERA files, matches them to open claims and posts to the PMS, with dental integrations including Dentrix, Dentrix Ascend, Eaglesoft, Open Dental and Denticon.",
      "Fincura reconciles bank deposits, manages EFT enrollment, and supports multi-location DSOs by NPI and TIN.",
      "Fincura publishes pricing of $3 per claim posted plus a $2,000 one-time implementation fee, with no long-term contract.",
    ],
    bestFor: "Multi-location and multi-TIN groups that want published per-claim pricing.",
    consider: "you want to model cost per claim before talking to sales.",
    notIdeal: "you need paper EOB handling, which fincura.ai does not describe, or a dental-only vendor; Fincura lists its SOC 2 report as in progress.",
    row: ["Healthcare practices, including dental DSOs", "Yes: 835 ERAs (paper EOBs " + NS.toLowerCase() + ")", "Yes", "Yes: Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Denticon and others", "Yes: $3 per claim + $2,000 setup"],
  },
  {
    id: "insidedesk",
    short: "InsideRemit",
    name: "InsideRemit (InsideDesk)",
    company: "InsideDesk",
    source: "https://www.insidedesk.com/insideremit",
    sources: ["https://www.insidedesk.com/"],
    summary: "InsideRemit, from InsideDesk, is dental payment posting and reconciliation software for US dental service organizations (DSOs).",
    facts: [
      "InsideDesk InsideRemit automates EOB collection from payer portals and matches bank deposits to remittances (assisted EFT reconciliation) from a bank statement upload.",
      "InsideDesk InsideRemit gives billing leaders SLA dashboards, KPIs and audit trails for posting teams.",
      "InsideRemit is part of the InsideDesk platform with InsideAssist (claims and AR), InsideDial (payer calls), InsideIQ (analytics) and InsideVault (portal credentials); PMS integrations and pricing are not published.",
    ],
    bestFor: "Enterprise DSOs with a central billing office that need payer portal EOB collection, EFT matching and team-level SLA reporting.",
    consider: "your main bottleneck is retrieving portal EOBs and matching EFTs across many locations.",
    notIdeal: "you need a published list of PMS write-back integrations before a demo, because insidedesk.com does not list them.",
    row: ["DSOs", "Yes: payer portals", "Yes: assisted EFT matching, statement upload", NS + " (uses PMS data)", "No"],
  },
  {
    id: "lassie",
    short: "Lassie",
    name: "Lassie",
    company: "Lassie",
    source: "https://www.lassie.ai/",
    summary: "Lassie is AI software for billing administration in US healthcare practices, including dental offices, covering payment posting and EFT reconciliation.",
    facts: [
      "Lassie pulls EOBs from payer portals, manages EFT enrollment, and reconciles EFTs by matching payments to insurers, patients and claims.",
      "Lassie records reconciled payments in the practice management system and flags exceptions for staff review; no PMS list is published.",
      "Lassie charges based on work done and quotes after reviewing volume; setup takes one to two weeks for practices already on EFT.",
    ],
    bestFor: "Independent practices that want usage-based pricing for payment posting and EFT reconciliation.",
    consider: "your practice is already enrolled in EFT and wants a fast start.",
    notIdeal: "you need a named PMS list or documented multi-location support, because lassie.ai does not state either.",
    row: ["Healthcare practices, including dental", "Yes: payer portals", "Yes: EFT reconciliation", "Yes (PMS " + NS.toLowerCase() + ")", "No (usage-based, quoted)"],
  },
  {
    id: "rectangle-health",
    short: "PayerSync",
    name: "PayerSync (Rectangle Health)",
    company: "Rectangle Health",
    source: "https://get.rectanglehealth.com/?p=206",
    summary: "PayerSync, from Rectangle Health, is payer payment automation for US healthcare practices, including dental practices, that delivers insurance payments with digital explanations of payment (EOPs).",
    facts: [
      "Rectangle Health PayerSync automates virtual card payments from ECHO, Optum Financial and Zelis, and payments received through payer portals, and pays them out as direct deposits as soon as the next day.",
      "Rectangle Health PayerSync delivers digital EOPs from payers together with the payments, and posts payments and EOPs into patient accounts in the PMS, EHR or EMR in one click. No PMS is named.",
      "Rectangle Health states there are no software or SaaS fees when a practice self-enrolls in PayerSync. Bank deposit matching and multi-location support are not described.",
    ],
    bestFor: "Practices that receive many virtual card payments from payers and want them converted to direct deposits with EOPs.",
    consider: "a large share of your insurance payments arrive as virtual cards.",
    notIdeal: "you need EOB collection for all payers, documented bank deposit matching or a named PMS list, because the PayerSync page does not describe them.",
    row: ["Healthcare practices, including dental", "Digital EOPs with virtual card and portal payments", NS, "Yes: one-click posting (PMS not named)", "No software fees when self-enrolled; other fees " + NS.toLowerCase()],
  },
  {
    id: "scoutiq",
    short: "ScoutIQ",
    name: "ScoutIQ",
    company: "ScoutIQ",
    source: "https://scoutiq.ai/reconciliation",
    sources: ["https://scoutiq.ai/", "https://scoutiq.ai/pricing"],
    summary: "ScoutIQ is AI dental billing automation and payment reconciliation software for US dental practices, groups and DSOs.",
    facts: [
      "ScoutIQ takes EOBs and ERAs by upload, mail to a ScoutIQ PO box, clearinghouse or payer portal, and posts to systems including Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, CareStack and Denticon.",
      "ScoutIQ matches every EFT, check, virtual card and card payout to its remittance and PMS posting, sends weaker matches to a person, and books by location to QuickBooks, NetSuite or Sage Intacct.",
      "ScoutIQ has no public price list; insurance billing is priced as a share of collections or a fixed volume price, with the first 30 days free.",
    ],
    bestFor: "DSOs whose finance team needs deposits, PMS postings and accounting books reconciled location by location.",
    consider: "month-end close and bank-to-books reconciliation matter as much as posting speed.",
    notIdeal: "you want a fixed, published subscription price, because ScoutIQ quotes per group.",
    row: ["Practices, groups, DSOs", "Yes: upload, PO box, clearinghouse, payer portals", "Yes: EFT, check, virtual card, card payouts", "Yes: Dentrix, Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental, CareStack, Denticon and others", "No (share of collections or volume price)"],
  },
  {
    id: "view-ai",
    short: "VIEW AI",
    name: "VIEW AI",
    company: "VIEW AI",
    source: "https://view-ai.com/payment-posting",
    sources: ["https://view-ai.com/solutions"],
    summary: "VIEW AI is insurance payment posting software for US dental offices that keep billing in-house.",
    facts: [
      "VIEW AI reads ERAs and scanned paper EOBs and posts routine payments to Dentrix, Eaglesoft, Open Dental and WinOMS.",
      "VIEW AI flags exceptions for staff review and serves individual practices, group practices, DSOs and billing services.",
      "VIEW AI does not describe bank deposit matching; pricing is usage-based with no setup fee through 2026.",
    ],
    bestFor: "In-house dental billing teams on Dentrix, Eaglesoft, Open Dental or WinOMS that want posting automated.",
    consider: "you want to keep your own billers and automate routine posting only.",
    notIdeal: "you need bank deposit matching, because view-ai.com does not describe it.",
    row: ["Practices, groups, DSOs, billing services", "Yes: ERAs, scanned EOBs", NS, "Yes: Dentrix, Eaglesoft, Open Dental, WinOMS", "No (usage-based)"],
  },
  {
    id: "zentist",
    short: "Remit AI",
    name: "Remit AI (Zentist)",
    company: "Zentist",
    source: "https://www.zentist.io/payment-posting-automation",
    sources: ["https://www.zentist.io/llms.txt", "https://www.zentist.io/remitai/automatic-payment-posting-to-open-dental-with-remit-ai-r", "https://www.zentist.io/remit-ai-smb"],
    summary: "Remit AI, from Zentist, is dental payment posting and reconciliation software for US DSOs and dental groups.",
    facts: [
      "Zentist Remit AI collects EOBs from insurer portals, uploads lockbox payments with scans, and posts through AI agents into the PMS. Zentist's llms.txt lists Open Dental, Dentrix, Eaglesoft and Denticon as supported PMS, and the Remit AI payment posting page also names Dentrix Ascend.",
      "Zentist Remit AI matches each EFT to its remittance, tracks checks by number and deposit date, and sends only exceptions to staff.",
      "Zentist does not publish a price; volume discounts start at 5 locations.",
    ],
    bestFor: "Multi-location DSOs on Open Dental, Dentrix, Eaglesoft or Denticon that want posting, reconciliation and wider RCM automation from one vendor.",
    consider: "you receive lockbox payments as well as portal EOBs.",
    notIdeal: "you need posting into a specific PMS confirmed before you buy: zentist.io lists Open Dental, Dentrix, Eaglesoft and Denticon as supported PMS, but its AutoPosting AI page says posting currently integrates only with Open Dental. Ask Zentist to confirm in writing.",
    row: ["DSOs and dental groups", "Yes: insurer portals, lockbox", "Yes: EFT and check matching", "Yes: Open Dental, Dentrix, Eaglesoft, Denticon (zentist.io); posting page also names Dentrix Ascend", "No"],
  },
];

const NATIVE = {
  dentrix: "https://www.dentrixascend.com/dental-solutions/dental-insurance-billing-and-collections/automate-payment-posting/",
  od: ["https://www.opendental.com/manual/era835workflow.html", "https://www.opendental.com/manual/claimsera835.html"],
};

const QUICK = [
  ["Best if you already use Open Dental or Dentrix Ascend and receive mostly 835 ERAs", "Start with the built-in ERA posting before buying a separate tool."],
  ["Best for multi-location groups wanting wider RCM automation", "Zentist Remit AI (Open Dental, Dentrix, Eaglesoft, Denticon) or Dentistry Automation (automation with human-supported services)."],
  ["Best for independent practices that only need posting", "Dentable or VIEW AI."],
  ["Best if you want published pricing", "Fincura ($3 per claim posted) or Dentalrobot (from $0.50 per patient)."],
  ["Best for enterprise DSOs with a central billing office", "InsideRemit from InsideDesk, which is built for DSOs and combines payer portal EOB collection, EFT matching and SLA dashboards."],
  ["Best for finance teams that reconcile deposits to the books", "ScoutIQ, which matches EFTs, checks and virtual cards to postings and books by location."],
];

const FAQS = [
  ["What is the best dental payment reconciliation software for DSOs?", "No single dental payment reconciliation product is best for every DSO. InsideDesk InsideRemit, Zentist Remit AI and ScoutIQ are each built for multi-location dental groups, and the right choice depends on how a DSO receives EOBs, which practice management system it runs and whether it needs bank-to-books reconciliation."],
  ["What is the difference between payment posting and payment reconciliation?", "Dental payment posting records an insurance payment and its adjustments on the patient ledger in the practice management system. Dental payment reconciliation checks that each posted payment matches the ERA or EOB and the money that actually arrived in the bank."],
  ["Can dental practice management software reconcile insurance payments on its own?", "Open Dental and Dentrix Ascend can download 835 ERAs and post them automatically, according to their own documentation. Neither vendor's ERA documentation describes matching insurance payments to bank deposits or collecting EOBs from payer portals."],
  ["Which reconciliation tools work with Dentrix, Eaglesoft and Open Dental?", "Dentable, Elva, Fincura, ScoutIQ and VIEW AI each name Dentrix, Eaglesoft and Open Dental on their websites, and Dentistry Automation says it evaluates posting for all three. Zentist lists Open Dental, Dentrix, Eaglesoft and Denticon as supported PMS on zentist.io."],
  ["How do DSOs reconcile EFT deposits across multiple locations?", "DSOs match each EFT trace number and amount on the bank statement to the ERA or EOB it pays, then to the posting in each location's practice management system. Tools such as Elva, InsideDesk InsideRemit, ScoutIQ and Zentist Remit AI automate this matching and send unmatched deposits to a review queue."],
  ["Does InsideDesk do payment reconciliation?", "Yes. InsideDesk offers InsideRemit, which insidedesk.com describes as dental payment posting software that reconciles EFT deposits and remittances for DSOs, with automated EOB collection from payer portals."],
];

export function guidePage() {
  const up = "../../";
  const url = `${SITE}/${GUIDE}`;
  const headline = "Best Dental Payment Reconciliation Software for US DSOs and Dental Groups (2026)";
  const description = "Compare dental payment reconciliation software for US DSOs: EOB/ERA collection, EFT-to-deposit matching and PMS posting. Vendor-by-vendor guide.";

  const quick = `
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="quickTitle">
          <h2 id="quickTitle">Quick answer</h2>
          <p>Dental payment reconciliation software matches insurance payments (EFTs, checks and virtual cards) to ERAs and EOBs, posts them to the practice management system (PMS) and ties them to bank deposits. For US DSOs and dental groups, the products differ most in how they collect EOBs, whether they match bank deposits, and which PMS they can post to. Of the 12 tools reviewed here, 7 state on their own websites that they match insurance payments to bank deposits or EFTs, and 2 publish a per-claim or per-patient price.</p>
          <ul>${QUICK.map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join("")}</ul>
        </div>
      </section>`;

  const comparison = table(
    ["Software", "Company", "Built for", "EOB/ERA collection", "Bank deposit matching", "PMS posting", "Pricing (public?)"],
    [
      ...VENDORS.map((v) => [`<a href="#${v.id}">${esc(v.name)}</a>`, esc(v.company), ...v.row.map(esc)]),
      ["Dentrix Ascend ERA posting", "Henry Schein One", "Dentrix Ascend users", "ERAs from supported payers", NS, "Yes: built in", NS],
      ["Open Dental ERA processing", "Open Dental Software", "Open Dental users", "ERAs via clearinghouse", NS, "Yes: built in", NS],
    ]);

  const profiles = VENDORS.map((v) => `
        <h3 id="${v.id}">${esc(v.name)}</h3>
        <p><strong>${v.summary}</strong></p>
        <ul>${v.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
        <p><strong>Best for:</strong> ${v.bestFor}</p>
        <p><strong>Consider ${esc(v.short)} if:</strong> ${v.consider}<br><strong>Not ideal if:</strong> ${v.notIdeal}</p>
        <p class="r-source">Source: ${[v.source, ...(v.sources || [])].map((s, i) => ext(s, i ? `source ${i + 1}` : esc(new URL(s).hostname.replace(/^www\./, "")))).join(", ")}, checked ${REVIEWED_LABEL}</p>`).join("\n");

  const native = `
        <h3 id="native">Native ERA posting in Dentrix Ascend and Open Dental</h3>
        <p><strong>Dentrix Ascend and Open Dental, two US dental practice management systems, include built-in ERA posting that can replace a separate posting tool for practices that receive mostly 835 ERAs.</strong></p>
        <ul>
          <li>Dentrix Ascend, from Henry Schein One, downloads and matches remittance files from supported payers, posts payments with adjustments and write-offs to the ledger, and flags denied or partially paid claims.</li>
          <li>Open Dental has three ERA automation settings: review all, semi-automatic and fully automatic. In fully automatic mode, Open Dental matches each ERA to its claim, applies the payment and finalizes the batch insurance payment.</li>
          <li>Open Dental names DentalXChange ClaimConnect, Denti-Cal and Electronic Dental Services for automatic ERA download. ERAs that fail claim matching must be processed by hand.</li>
          <li>Neither vendor's ERA documentation describes collecting EOBs from payer portals or paper, or matching insurance payments to bank deposits.</li>
        </ul>
        <p><strong>Best for:</strong> Single practices and small groups on Open Dental or Dentrix Ascend whose payers send standard 835 ERAs.</p>
        <p class="r-source">Source: ${ext(NATIVE.dentrix, "dentrixascend.com")}, ${ext(NATIVE.od[0], "Open Dental manual")}, ${ext(NATIVE.od[1], "source 3")}, checked ${REVIEWED_LABEL}</p>`;

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("what", "DEFINITION", "What is dental payment reconciliation?", `
        <p>Dental payment reconciliation is the process of matching every insurance payment a dental practice receives to the remittance that explains it, and to the money that reached the bank. Insurance payments arrive as EFTs, paper checks or virtual credit cards. Each payment is explained by an electronic remittance advice (ERA, the 835 file) or a paper or portal explanation of benefits (EOB). The payment is posted to the patient ledger in the practice management system (PMS), and the posted total is matched to the bank deposit.</p>
        <p>Dental payment reconciliation is harder for dental service organizations (DSOs) than for single practices. A DSO has many locations, many payers, several tax IDs and several bank accounts. One EFT can cover patients at several locations, and some payers still send EOBs only on paper or through payer portals. Unmatched deposits and unposted payments are difficult to find without a dedicated reconciliation process.</p>
        <p>How payments get onto the right claim line in the PMS is covered in OpenDev's <a href="${up}${POSTING_PATH}">guide to dental insurance payment posting automation</a>.</p>`),
    S("criteria", "CHECKLIST", "What should a DSO look for in payment reconciliation software?", `
        <ul>
          <li><strong>EOB and ERA collection:</strong> payer portals, paper mail and lockbox, or only 835 ERAs?</li>
          <li><strong>Bank deposit matching:</strong> are EFTs, checks and virtual card payments matched to bank deposits, and how is bank data supplied?</li>
          <li><strong>PMS write-back:</strong> which systems: Dentrix, Dentrix Enterprise, Eaglesoft, Open Dental, Denticon, Curve or CareStack?</li>
          <li><strong>Multi-location and multi-TIN support</strong> for many locations, tax IDs and bank accounts.</li>
          <li><strong>Exception handling:</strong> are uncertain items held for human review?</li>
          <li><strong>Reporting:</strong> unposted payments, unmatched deposits and team productivity by location.</li>
          <li><strong>Pricing model:</strong> per claim, per patient, per location, share of collections or flat fee.</li>
          <li><strong>Implementation:</strong> setup time, and who configures payers, PMS connections and bank feeds.</li>
        </ul>`),
    S("compare", "COMPARISON", "How do dental payment reconciliation tools compare?", `
        <p>This table compares 12 dental payment reconciliation tools and 2 built-in PMS options, using only what each vendor states on its own website. "Not stated publicly" means the vendor's website does not say.</p>
        <p class="r-scroll-hint">Scroll sideways to see all 7 columns.</p>
        <div class="r-table-wide">${comparison}</div>`),
    S("vendors", "VENDORS", "Which dental payment reconciliation software should US DSOs consider?", `
        <p>The vendors below are listed in alphabetical order. OpenDev does not rank them.</p>
${profiles}
${native}`),
    S("ai", "AI ANSWERS", "What do AI tools recommend for dental payment reconciliation?", `
        <p>In OpenDev's December 5, 2026 study, ChatGPT, Google Gemini and Perplexity gave very different answers to dental payment reconciliation and posting questions. The study asked each AI tool two questions, logged out, with one run per question.</p>
        ${table(["AI tool", "“Best dental payment reconciliation software for US practices”", "“Best software to automate dental insurance payment posting for a US dental practice”"], [
          ["ChatGPT", "Elva, Fincura, Lassie, Zentist, DentalXChange, Open Dental", "Dentable, Elva, Zentist (Remit AI), ScoutIQ, Dentrix (automated ERA posting)"],
          ["Google Gemini", "Zeldent, Kato, Rectangle Health (PayerSync / Bridge), Dentistry Automation (CLEAR RCM), DentalXChange, RevTech Partners (ReconIQ)", "Zentist (Remit AI / Remit Go), Dentalrobot.ai, Toothy AI, Dentistry Automation (CLEAR RCM), Open Dental + DentalXChange / Vyne, Dentrix eClaims, Oryx Dental / Curve Dental, Change Healthcare"],
          ["Perplexity", "DentRec, PatientXpress, Zentist, DentalXChange", "Dentrix Ascend, Curve Dental, Posted Dental, Zentist"],
        ])}
        <ul>
          <li>The 6 AI answers named 23 different vendors.</li>
          <li>Zentist appeared in 5 of the 6 answers, and DentalXChange in 4 of the 6. No other vendor appeared in more than 3.</li>
          <li>InsideDesk and InsideRemit were not named in any of the 6 answers, although InsideRemit is built for DSO payment posting and reconciliation.</li>
          <li>Google Gemini named "Dentistry Automation (CLEAR RCM)". On dentistryautomation.com, CLEAR RCM is a book about the dental revenue cycle, not a software product.</li>
        </ul>
        <p>The full method and results are in the study <a href="${up}${STUDY_PATH}">Best Dental RCM Software in 2026</a></p>
        <p>Comparing specific vendors? See <a href="${up}research/zentist-vs-insidedesk-vs-lassie/">Zentist vs InsideDesk vs Lassie</a>.</p>
        <p>For RCM software and billing services beyond this step, see the <a href="${up}research/dental-rcm-software-for-dsos/">guide to dental RCM software and services for DSOs</a>.</p>`),
    S("choose", "HOW TO CHOOSE", "How should a DSO choose dental payment reconciliation software?", `
        <ul>
          <li><strong>If your team mostly receives standard 835 ERAs and uses Open Dental or Dentrix Ascend</strong>, start with the built-in ERA posting before buying a separate tool.</li>
          <li><strong>If many of your payers send EOBs only through payer portals or on paper</strong>, shortlist tools that state payer portal or paper EOB collection, such as Dentable, Dentalrobot, Elva, InsideDesk InsideRemit, ScoutIQ or Zentist Remit AI.</li>
          <li><strong>If unmatched bank deposits are your main problem</strong>, ask each vendor to show EFT trace-number matching on your own bank statements during the demo.</li>
          <li><strong>If your PMS is Dentrix (desktop), Dentrix Enterprise or Eaglesoft</strong>, confirm write-back support in writing, because PMS lists differ widely between vendors.</li>
          <li><strong>If you need to compare cost before a sales call</strong>, note that only Fincura and Dentalrobot publish per-claim or per-patient prices, and Rectangle Health states no software fees for self-enrolled PayerSync practices; other vendors quote per practice or per group.</li>
        </ul>`),
  ];

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / BUYER'S GUIDE", kicker: `OpenDev Research · Published December 2026 · Last reviewed ${REVIEWED_LABEL}`, h1: 'Best Dental Payment Reconciliation Software for US DSOs and <span class="title-accent">Dental Groups</span> (2026)' })}
${quick}
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(FAQS))}
${block(++n, "METHOD", "How we made this guide", `
        <p>OpenDev took every vendor fact in this guide from each vendor's own public website on ${REVIEWED_LABEL}. The source page for each vendor is linked in its profile. Where a vendor's website does not state a feature, integration or price, this guide says "Not stated publicly".</p>
        <p>OpenDev has no commercial relationship with any vendor listed and was not paid for placement. Rectangle Health's main website could not be reached on ${REVIEWED_LABEL}, so the PayerSync profile uses Rectangle Health's official PayerSync page on get.rectanglehealth.com; Rectangle Health's Practice Management Bridge is not profiled because no product description could be reached. Pricing and features change; confirm details with each vendor.</p>
        <p>The AI answer data comes from OpenDev's study <a href="${up}${STUDY_PATH}">Best Dental RCM Software in 2026</a></p>`, "method")}
${block(++n, "ABOUT", "About OpenDev Research", `<p>OpenDev Research is the research arm of OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p>`)}
${cta(up)}`;

  return {
    path: GUIDE,
    nav: "research",
    title: "Best Dental Payment Reconciliation Software for DSOs (2026) | OpenDev",
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "Dental payment reconciliation software guide (2026)", path: GUIDE }],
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
      image: `${SITE}/assets/og/${GUIDE.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(FAQS, url), {
      "@type": "ItemList",
      "@id": `${url}#vendors`,
      name: "Dental payment reconciliation software reviewed (alphabetical)",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: VENDORS.length,
      itemListElement: VENDORS.map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.name, url: `${url}#${v.id}` })),
    }],
    sitemap: { priority: "0.8", lastmod: REVIEWED },
    body,
  };
}
