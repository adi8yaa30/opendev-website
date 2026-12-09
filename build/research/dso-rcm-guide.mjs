// /research/dental-rcm-software-for-dsos/ — buyer's guide to RCM software and services for US DSOs.
// Every vendor fact comes from that vendor's own website, documentation or press release, checked on REVIEWED,
// and links to its source. eAssist facts come from dentalbilling.com pages as indexed by search on REVIEWED,
// because dentalbilling.com blocked automated access. Anything not found is written as NP.
// Neutral: vendors are alphabetical, no ranking, no ratings, no Review or AggregateRating schema.
// AI answer counts are computed from the study dataset, not typed in.
import { SITE } from "../site.mjs";
import { esc, block, faqHTML, faqNode, hero, cta, table, ORG_ID } from "../lib.mjs";
import { STUDY, ANSWERS, TOOL_LABEL } from "./dental-rcm-2026.mjs";
import { GUIDE as RECON } from "./payment-reconciliation-guide.mjs";
import { POSTING } from "./payment-posting-guide.mjs";
import { VS } from "./rcm-vendor-comparison.mjs";

export const DSO_GUIDE = "research/dental-rcm-software-for-dsos/";
const STUDY_PATH = "research/ai-dental-rcm-software-2026/";
const PUBLISHED = "2026-12-08";
const REVIEWED = "2026-12-08";
const REVIEWED_LABEL = "December 8, 2026";
const MODIFIED = "2026-12-09"; // AI counts updated with Google AI Overviews
const NP = "Not published on the vendor's site (checked Dec 2026)";

const ext = (href, text) => `<a href="${href}" rel="nofollow noopener">${text}</a>`;
const short = (href) => href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");
const src = (...hrefs) => ` <span class="r-cite">(${hrefs.map((h) => ext(h, esc(short(h)))).join("; ")})</span>`;

// ---------- Vendors, alphabetical ----------
// row: [Built for, Claims & AR, Denials, Posting & reconciliation, PMS named, Multi-location reporting, Pricing public?]
const VENDORS = [
  {
    id: "carestack",
    name: "CareStack",
    company: "Good Methods Global Inc.",
    type: "Software + service",
    sources: ["https://carestack.com/who-we-serve/groups-dsos", "https://carestack.com/dental-software/carerevenue", "https://carestack.com/pricing", "https://carestack.com/"],
    summary: "CareStack, from Good Methods Global Inc., is cloud dental practice management software with built-in revenue cycle tools, plus CareRevenue, an RCM service for dental practices and DSOs.",
    facts: [
      `CareStack says it is built for "growth-stage DSOs with 5 to 500+ locations", with centralized billing, claim scrubbing, ERA posting and "unified enterprise reporting" with customizable dashboards${src("https://carestack.com/who-we-serve/groups-dsos")}.`,
      `CareRevenue, CareStack's RCM service, covers eligibility and benefits verification, claims billing, follow-up every 30 days with denial resolution, and payment posting from EFTs or checks with reconciliation${src("https://carestack.com/dental-software/carerevenue")}.`,
      `CareStack publishes practice management plans starting at $829 a month (Essentials) and $1,299 a month (Intelligence); CareRevenue pricing is not published${src("https://carestack.com/pricing")}.`,
    ],
    bestFit: "DSOs that want to move every location onto one cloud practice management system with RCM built in, with the option of an RCM service on top.",
    ask: "Which parts of the revenue cycle does CareRevenue staff handle, and which stay with our central billing team?",
    row: ["DSOs and groups (5 to 500+ locations), practices", "Built-in claims; CareRevenue follow-up every 30 days", "Denial resolution (CareRevenue)", "ERA posting; CareRevenue posting and reconciliation", "CareStack is the PMS", "Unified enterprise reporting and dashboards", "PMS plans from $829/month; CareRevenue: not published"],
  },
  {
    id: "dental-claim-support",
    name: "Dental Claim Support (DCS)",
    company: "Dental Claim Support, Savannah, Georgia",
    type: "Service",
    sources: ["https://www.dentalclaimsupport.com/", "https://www.dentalclaimsupport.com/dcs-pricing", "https://www.dentalclaimsupport.com/about"],
    summary: "Dental Claim Support (DCS) is an outsourced dental insurance billing service for private practices, oral surgery groups and DSOs, founded in 2012 and based in Savannah, Georgia.",
    facts: [
      `Its insurance billing service lists claim submission, check and EFT posting, insurance A/R follow-up, appeals for denied claims, daily deposit reporting and monthly insurance metrics${src("https://www.dentalclaimsupport.com/dcs-pricing")}.`,
      `DCS publishes pricing: $1,400 a month per location for up to $40,000 of monthly insurance collections, then 3.5%, 3% or 2.5% by collections tier, a $399 one-time setup, and custom pricing for groups and DSOs${src("https://www.dentalclaimsupport.com/dcs-pricing")}.`,
      `DCS says its insurance verification works with most PMS systems, including Dentrix, Eaglesoft and Open Dental${src("https://www.dentalclaimsupport.com/about")}.`,
    ],
    bestFit: "Groups that want to outsource insurance billing, posting and A/R follow-up to a billing team, with a published price list to start from.",
    ask: "How is custom pricing for groups and DSOs calculated, and does it change as locations are added?",
    row: ["Private practices, oral surgery groups, DSOs", "Claim submission and insurance A/R follow-up", "Appeals for denied claims", "Check and EFT posting; deposit reconciliation", "Dentrix, Eaglesoft, Open Dental (for verification)", "Daily deposit reporting; monthly metrics", "Yes: from $1,400/month per location; groups and DSOs custom"],
  },
  {
    id: "dentalxchange",
    name: "DentalXChange",
    company: "EDI Health Group, dba DentalXChange",
    type: "Software + service",
    sources: ["https://www.dentalxchange.com/solutions/dsos", "https://www.dentalxchange.com/product/dental-billing-services", "https://www.dentalxchange.com/about-us"],
    summary: "DentalXChange, from EDI Health Group, is a dental RCM and clearinghouse platform for practices, DSOs, partners and payers, with an optional Dental Billing Services team.",
    facts: [
      `DentalXChange offers credentialing, eligibility and Eligibility AI, claims, attachments, claim status, ERAs and patient statements, and lists Reconcile AI as coming soon${src("https://www.dentalxchange.com/solutions/dsos")}.`,
      `For DSOs, DentalXChange describes itself as a "single connectivity hub" supporting revenue cycle processes across multiple locations${src("https://www.dentalxchange.com/solutions/dsos")}.`,
      `Its Dental Billing Services team handles benefit verification, claim submission, claim follow-up from 30 days until resolved, and daily payment posting with denial resolution${src("https://www.dentalxchange.com/product/dental-billing-services")}.`,
    ],
    bestFit: "DSOs that want one clearinghouse connection for claims, attachments and ERAs across locations, with the option to add a billing services team.",
    ask: "Which of our practice management systems does Dental Billing Services integrate with today, and how?",
    row: ["Practices, DSOs, partners, payers", "Claims, attachments, claim status; billing team follow-up", "Denial resolution (Dental Billing Services)", "ERAs; daily posting (Dental Billing Services); Reconcile AI coming soon", NP, NP, NP],
  },
  {
    id: "eassist",
    name: "eAssist",
    company: "eAssist (dentalbilling.com)",
    type: "Service",
    sources: ["https://dentalbilling.com/who-we-serve/", "https://dentalbilling.com/dental-accounting/eft-reconciliation/", "https://dentalbilling.com/pricing-dental-insurance-billing/", "https://dentalbilling.com/pricing-patient-billing/"],
    summary: "eAssist is an outsourced dental billing service whose billing specialists handle insurance billing, patient billing and related work for dentists, groups and DSOs.",
    facts: [
      `eAssist says it serves dentists, groups and DSOs, and offers DSOs customized solutions to help them collect what is due from dental insurance companies${src("https://dentalbilling.com/who-we-serve/")}.`,
      `Its listed services are insurance billing, patient billing, insurance verification, bookkeeping, EFT reconciliation and credentialing${src("https://dentalbilling.com/who-we-serve/", "https://dentalbilling.com/dental-accounting/eft-reconciliation/")}.`,
      `eAssist publishes single-location pricing based on the amount collected from insurance, and DSOs receive custom pricing${src("https://dentalbilling.com/pricing-dental-insurance-billing/", "https://dentalbilling.com/pricing-patient-billing/")}.`,
    ],
    bestFit: "Groups that want to hand insurance and patient billing to an outsourced team, including EFT reconciliation and bookkeeping.",
    ask: "How do you staff and report on billing for a DSO with many locations and several practice management systems?",
    row: ["Dentists, groups, DSOs", "Insurance billing service", NP, "EFT reconciliation", NP, NP, "Single-location pricing published; DSOs custom"],
  },
  {
    id: "icoreconnect",
    name: "iCoreConnect (iCore)",
    company: "iCore",
    type: "Software + service",
    sources: ["https://icoreconnect.com/solutions/dental-revenue-cycle-management", "https://icoreconnect.com/products/dental-insurance-billing", "https://icoreconnect.com/"],
    summary: "iCoreConnect (iCore) offers dental revenue cycle software for verification, insurance billing and patient billing, supported by a dedicated revenue cycle team.",
    facts: [
      `iCore says its billing automates claims, follow-ups and appeals, and that it integrates directly into the practice's practice management software${src("https://icoreconnect.com/products/dental-insurance-billing")}.`,
      `For DSOs, iCore says leadership can monitor the financial health of multiple locations from a single dashboard${src("https://icoreconnect.com/solutions/dental-revenue-cycle-management")}.`,
      `Its billing service includes a dedicated revenue cycle manager, weekly strategy calls and executive reporting${src("https://icoreconnect.com/products/dental-insurance-billing")}.`,
    ],
    bestFit: "Groups that want verification and billing automation plus a named revenue cycle manager and executive reporting.",
    ask: "Which practice management systems do you write back to, and which tasks does your revenue cycle team do by hand?",
    row: ["Dental practices and multi-location groups", "Claims automation, follow-ups", "Denial workflows and appeals", "Payment entry and reconciliations", NP, "Single dashboard across locations", NP],
  },
  {
    id: "insidedesk",
    name: "InsideDesk",
    company: "InsideDesk Inc.",
    type: "Software",
    sources: ["https://www.insidedesk.com/", "https://www.insidedesk.com/lp-revenue-cycle-management-solution", "https://www.insidedesk.com/insideassist", "https://www.insidedesk.com/insideremit", "https://www.insidedesk.com/insidedial"],
    summary: "InsideDesk, from InsideDesk Inc., is revenue cycle management software for multi-location dental organizations, sold as four products: InsideAssist, InsideRemit, InsideDial and InsideIQ.",
    facts: [
      `InsideDesk says it serves "dental groups of all sizes, from emerging dental groups to large enterprise DSOs"${src("https://www.insidedesk.com/lp-revenue-cycle-management-solution")}.`,
      `InsideAssist pulls new claims from the PMS and payer portals, retrieves EOBs and sorts claims by status, and InsideDial uses an AI voice assistant to call payers for claim status and denial codes${src("https://www.insidedesk.com/insideassist", "https://www.insidedesk.com/insidedial")}.`,
      `InsideRemit automates EOB collection and matches EFT deposits to remittances with AI${src("https://www.insidedesk.com/insideremit")}.`,
      `InsideIQ tracks denial trends, AR aging and team productivity across all offices and integrates with Power BI${src("https://www.insidedesk.com/")}.`,
    ],
    bestFit: "DSOs with a central billing team that want claims follow-up, payer calls, remittance matching and reporting as separate tools on one platform.",
    ask: "Which practice management systems does InsideAssist sync with, and does InsideRemit post payments into the PMS?",
    row: ["Multi-location groups and DSOs", "InsideAssist; InsideDial AI payer calls", "Denial tracking (InsideAssist); trends (InsideIQ)", "InsideRemit: EOB collection and EFT matching", NP, "InsideIQ across all offices", NP],
  },
  {
    id: "medusind",
    name: "Medusind",
    company: "Medusind",
    type: "Service",
    sources: ["https://www.medusind.com/dental-rcm-solutions", "https://www.medusind.com/", "https://www.medusind.com/about-medusind"],
    summary: "Medusind is an outsourced dental and medical revenue cycle management company that pairs dental-trained billing specialists with AI-enabled workflows for DSOs and dental groups.",
    facts: [
      `Medusind says it combines "AI-enabled workflow intelligence with dental-trained specialists" and works with DSOs and dental groups across the US${src("https://www.medusind.com/dental-rcm-solutions")}.`,
      `Its dental services include billing, insurance verification, fee schedule maintenance, A/R follow-up, payment posting and denial management, credentialing and its Dental QuickVerify verification tool${src("https://www.medusind.com/")}.`,
      `Medusind describes its RCM solutions as PMS agnostic, supporting more than 70 medical and dental practice management systems and EHRs${src("https://www.medusind.com/")}.`,
    ],
    bestFit: "DSOs that want to outsource most of the revenue cycle to a large billing team that works inside the PMS systems they already use.",
    ask: "Which of our practice management systems have you worked in, and how do you report results by location?",
    row: ["DSOs and dental groups", "A/R follow-up service", "Payment posting and denial management service", "Payment posting service", "PMS agnostic (70+ systems); none named", "Visibility across locations (AI-enabled workflows)", NP],
  },
  {
    id: "planet-dds",
    name: "Planet DDS (Denticon)",
    company: "Planet DDS, Irvine, California",
    type: "Software (built into the PMS)",
    sources: ["https://www.planetdds.com/revenue-cycle-management", "https://www.planetdds.com/", "https://www.planetdds.com/security-and-compliance", "https://www.planetdds.com/newsroom/planet-dds-announces-rcm-zero/"],
    summary: "Planet DDS makes Denticon, cloud practice management software for multi-location dental groups with revenue cycle management built in.",
    facts: [
      `Planet DDS describes "revenue cycle management built into your practice management system", including AutoEligibility, AI-assisted claims with auto-attached documentation and scrubbing, denial prevention, and 835 auto-posting in Denticon${src("https://www.planetdds.com/revenue-cycle-management")}.`,
      `Its RCM Zero announcement names partners including AirPay, DentalXChange, Sunbit and Zentist for eligibility, auto-posting and clearinghouse integration${src("https://www.planetdds.com/newsroom/planet-dds-announces-rcm-zero/")}.`,
      `Planet DDS states that every Planet DDS product is SOC 2 Type 2 certified${src("https://www.planetdds.com/security-and-compliance")}.`,
    ],
    bestFit: "DSOs that run, or plan to standardize on, Denticon and want RCM inside the practice management system.",
    ask: "Which RCM steps run natively in Denticon, and which depend on a partner product?",
    row: ["DSOs and multi-location groups", "AI-assisted claims; collections tracking", "Denial prevention and management", "835 auto-posting", "Denticon is the PMS (also Cloud 9 for orthodontics)", "Enterprise dashboards across locations", NP],
  },
  {
    id: "ventus-ai",
    name: "Ventus AI",
    company: "Ventus AI, San Mateo, California",
    type: "Software",
    sources: ["https://www.ventus.ai/", "https://www.ventus.ai/about/"],
    summary: "Ventus AI is AI agent software that verifies insurance, submits claims, follows up on payment and resolves denials for DSOs, MSOs and specialty groups.",
    facts: [
      `Ventus AI says its AI agents "verify insurance, submit claims, chase payment and resolve denials", and that it also calls payers for what portals leave out${src("https://www.ventus.ai/")}.`,
      `Ventus AI says it is an official partner of Dentrix, Open Dental and Denticon and works with more than 90 other PMS and EHR systems${src("https://www.ventus.ai/")}.`,
      `Ventus AI was founded in 2023 in San Mateo, California${src("https://www.ventus.ai/about/")}, and states SOC 2 Type II and HIPAA${src("https://www.ventus.ai/")}.`,
    ],
    bestFit: "DSOs with an in-house RCM team that want AI agents to take on verification, claims and payer follow-up across several practice management systems.",
    ask: "Which tasks do your agents finish end to end, and which come back to our team as exceptions?",
    row: ["DSOs, MSOs, specialty groups", "AI agents submit claims and chase payment; payer calls", "Resolves denials", NP, "Dentrix, Open Dental, Denticon (partner); 90+ others", NP, NP],
  },
  {
    id: "vyne-dental",
    name: "Vyne Dental (Vyne Trellis)",
    company: "Vyne Dental, part of the Vyne family",
    type: "Software",
    sources: ["https://vynedental.com/vyne-trellis/", "https://vynedental.com/", "https://vynedental.com/about-us/"],
    summary: "Vyne Dental's Vyne Trellis is a revenue acceleration platform for dental practices, built on Vyne Dental's clearinghouse, covering claims, attachments, eligibility and patient payments.",
    facts: [
      `Vyne Trellis offers unlimited electronic claims and attachments, batch and real-time eligibility verification, and patient payments and forms${src("https://vynedental.com/vyne-trellis/")}.`,
      `Vyne Dental describes a clearinghouse, revenue acceleration software and API offerings for providers, payers and partners${src("https://vynedental.com/")}.`,
      `FastAttach attachments are sold for "a flat subscription fee"; the amount is not published${src("https://vynedental.com/vyne-trellis/")}.`,
    ],
    bestFit: "Groups that want a clearinghouse-based platform for claims, attachments and eligibility alongside their existing practice management system.",
    ask: "What does Vyne Trellis offer for multi-location reporting and for insurance payment posting?",
    row: ["Dental practices", "Unlimited electronic claims and attachments", NP, NP, NP, NP, "Not published (FastAttach: flat subscription fee)"],
  },
  {
    id: "zentist",
    name: "Zentist",
    company: "Avicennas Group, Inc. dba Zentist",
    type: "Software",
    sources: ["https://www.zentist.io/", "https://www.zentist.io/media-kit", "https://www.zentist.io/agentic-payment-posting-automation", "https://www.zentist.io/llms.txt", "https://www.zentist.io/faq", "https://www.zentist.io/remit-ai-smb"],
    summary: "Zentist, from Avicennas Group, Inc., makes Remit AI, revenue cycle software for DSOs and dental groups that automates remittance collection, payment posting, reconciliation and denial follow-up.",
    facts: [
      `Zentist says Remit AI is built for "Enterprise DSOs & Dental Groups", and its Caviar module tracks claim statuses and denials in a prioritized workflow${src("https://www.zentist.io/media-kit")}.`,
      `Remit AI's posting agents autopost remittances into the PMS and flag exceptions for review, and each EFT is matched to its remittance${src("https://www.zentist.io/agentic-payment-posting-automation", "https://www.zentist.io/remit-ai-smb")}.`,
      `Zentist's pages describe PMS support differently: the posting page says it "works with Open Dental, Denticon, and Dentrix Ascend", llms.txt also names Dentrix and Eaglesoft, and the FAQ says Remit AI "operates independently of your practice management software"${src("https://www.zentist.io/agentic-payment-posting-automation", "https://www.zentist.io/llms.txt", "https://www.zentist.io/faq")}.`,
    ],
    bestFit: "DSOs and dental groups whose main need is remittance collection, payment posting, reconciliation and denial follow-up across locations.",
    ask: "Which of our practice management systems does autoposting write into today, in writing?",
    row: ["DSOs and dental groups; Remit Go for smaller practices", "Caviar claim status and follow-up", "AI denial categorization (Caviar)", "Remit AI autoposting and EFT matching", "Open Dental, Denticon, Dentrix Ascend; Dentrix and Eaglesoft in llms.txt", "Executive Dashboard, office to organization", "Not published (depends on size; volume discounts from 5 locations)"],
  },
];

// ---------- AI answer data (questions 1, 3 and 8 of the study) ----------
const QS = [1, 3, 8];
const AI_ROWS = [
  ["Zentist", /Zentist/], ["Vyne Dental", /Vyne/], ["eAssist", /eAssist/], ["CareStack", /CareStack/],
  ["Planet DDS (Denticon)", /Denticon|Planet DDS/], ["Medusind", /Medusind/], ["DentalXChange", /DentalXChange/],
  ["iCoreConnect", /iCoreConnect/], ["Dental Claim Support", /Dental Claim ?Support/], ["InsideDesk", /InsideDesk/],
];
const aiCount = (re) => {
  const rows = ANSWERS.filter((a) => QS.includes(a.q) && re.test(a.vendors));
  return { total: rows.length, list: rows.map((a) => `Q${a.q} ${a.tool === "Google" ? TOOL_LABEL.Google : a.tool}`) };
};
const N_AI = ANSWERS.filter((a) => QS.includes(a.q)).length;

const FAQS = [
  ["What is the best RCM software for dental DSOs?", `There is no single best option: the right fit depends on whether a DSO wants RCM built into its practice management system, a software platform its own billing team runs, or an outsourced billing service. OpenDev's guide compares 11 vendors across all three options without ranking them, using facts from each vendor's own website.`],
  ["What is the difference between dental RCM software and an outsourced dental billing company?", `Dental RCM software automates tasks such as eligibility checks, claim status, payment posting and reconciliation, while the DSO's own staff run the revenue cycle. An outsourced dental billing company supplies the billing staff and does the work for the DSO, usually for a monthly fee or a share of collections.`],
  ["How do DSOs manage revenue cycle across many locations?", `Most DSOs run the revenue cycle from a central billing office that works claims, AR, denials and payment posting for every location. They standardize workflows and KPIs across locations, and use software that can separate work and reporting by location and tax ID (TIN).`],
  ["Which dental RCM tools work with Dentrix, Eaglesoft, Open Dental and Denticon?", `Of the vendors in OpenDev's guide, Ventus AI names Dentrix, Open Dental and Denticon as partners, Zentist names Open Dental, Denticon and Dentrix Ascend for autoposting and also lists Dentrix and Eaglesoft, and Dental Claim Support names Dentrix, Eaglesoft and Open Dental for verification. Several other vendors say they work with any PMS without naming systems, so a DSO should ask for written confirmation for each PMS it runs.`],
  ["What does InsideDesk do?", `InsideDesk is revenue cycle management software for dental groups and DSOs, sold as InsideAssist (claims follow-up), InsideRemit (EOB collection and payment reconciliation), InsideDial (AI payer phone calls) and InsideIQ (revenue cycle reporting), according to insidedesk.com.`],
  ["What KPIs should a DSO track in its revenue cycle?", `Common dental revenue cycle KPIs are days in AR, the share of insurance AR older than 90 days, clean claim rate, denial rate by payer and reason, net collection rate, unposted payments and time to post, each tracked by location and by tax ID (TIN).`],
];

export function dsoGuidePage() {
  const up = "../../";
  const url = `${SITE}/${DSO_GUIDE}`;
  const headline = "Best Dental RCM Software and Services for US DSOs and Multi-Location Groups (2026)";
  const description = "Compare dental RCM software and billing services for US DSOs: claims, AR, denials, posting and multi-location reporting. Vendor-by-vendor guide.";
  const link = (path, text) => `<a href="${up}${path}">${text}</a>`;
  const z = aiCount(/Zentist/), ea = aiCount(/eAssist/), ins = aiCount(/InsideDesk/);

  const quick = `
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="quickTitle">
          <h2 id="quickTitle">Quick answer</h2>
          <p>A US dental service organization (DSO) has three ways to run its revenue cycle: use the RCM tools built into its practice management system (PMS), run an RCM software platform with its own billing team, or outsource billing to a dental billing service. Many DSOs combine them.</p>
          <ul>
            <li><strong>RCM built into the PMS: best for</strong> DSOs that run, or are moving every location onto, one practice management system and want eligibility, claims and posting in the same system.</li>
            <li><strong>RCM software platform: best for</strong> DSOs with a central billing office and several practice management systems that want automation and reporting across all locations.</li>
            <li><strong>Outsourced billing service: best for</strong> groups that do not want to hire and manage billing staff, or that need to clear an AR backlog quickly.</li>
          </ul>
          <p>This guide compares 11 vendors across all three options, in alphabetical order, using facts from each vendor's own website. OpenDev does not rank them.</p>
        </div>
      </section>`;

  const options = table(["", "Built into the PMS", "RCM software platform", "Outsourced billing service"], [
    ["Who does the work", "The DSO's own staff, inside the practice management system", "The DSO's own billing team, with automation", "The vendor's billing specialists"],
    ["Cost model", "Included in or added to the PMS subscription", "Software subscription; models vary by vendor", "Monthly fee per location, a percentage of collections, or both"],
    ["Control", "High: data and workflows stay in one system", "High: the DSO sets rules and priorities", "Shared: the vendor runs daily work and reports back"],
    ["Setup time", "Tied to the PMS rollout at each location", "Depends on PMS connections and payer enrollments", "Depends on system access, enrollments and handover"],
    ["Best fit", "DSOs standardized on one PMS", "DSOs with a central billing office and mixed PMS", "Groups short on billing staff or with an AR backlog"],
  ]);

  const compare = table(
    ["Vendor", "Company", "Type", "Built for", "Claims &amp; AR", "Denials", "Posting &amp; reconciliation", "PMS named", "Multi-location reporting", "Pricing public?"],
    VENDORS.map((v) => [`<a href="#${v.id}">${esc(v.name)}</a>`, esc(v.company), esc(v.type), ...v.row.map(esc)]));

  const profiles = VENDORS.map((v) => `
        <h3 id="${v.id}">${esc(v.name)} <span class="r-type">${esc(v.type)}</span></h3>
        <p><strong>${esc(v.summary)}</strong></p>
        <ul>${v.facts.map((f) => `<li>${f}</li>`).join("")}</ul>
        <p><strong>Best fit for:</strong> ${esc(v.bestFit)}</p>
        <p><strong>Worth asking about:</strong> ${esc(v.ask)}</p>
        <p class="r-source">Source: ${v.sources.map((s) => ext(s, esc(short(s)))).join(", ")}, checked ${REVIEWED_LABEL}</p>`).join("\n");

  const aiTable = table(["Vendor", `Answers that named it (of ${N_AI})`, "Which answers"],
    AI_ROWS.map(([name, re]) => [name, aiCount(re)]).sort((x, y) => y[1].total - x[1].total)
      .map(([name, c]) => [esc(name), String(c.total), esc(c.list.join(", "))]));

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("what", "DEFINITION", "What is dental revenue cycle management for a DSO?", `
        <p><strong>Dental revenue cycle management (RCM) is every step between booking a patient and collecting the full payment from the insurer and the patient.</strong></p>
        <ul>
          <li><strong>Eligibility and benefits:</strong> confirming coverage, frequencies and remaining maximums before the visit.</li>
          <li><strong>Claims:</strong> coding the treatment and sending a clean claim to the payer.</li>
          <li><strong>Attachments:</strong> sending x-rays, perio charts and narratives that payers require.</li>
          <li><strong>AR follow-up:</strong> chasing claims that are unpaid, through payer portals and phone calls.</li>
          <li><strong>Denials:</strong> finding the reason, then correcting, resubmitting or appealing.</li>
          <li><strong>Payment posting:</strong> recording each insurance payment against the right claim line in the PMS.</li>
          <li><strong>Reconciliation:</strong> matching posted payments to the deposits that reached the bank.</li>
          <li><strong>Patient billing:</strong> statements, payment plans and collecting the patient's share.</li>
          <li><strong>Reporting:</strong> tracking collections, AR and denials over time.</li>
        </ul>
        <p>A DSO with 20 or more locations runs the same steps at a different scale. Work usually moves to a central billing office, so the software must separate work queues and reports by location. Payers pay each tax ID (TIN) separately, and many DSOs have several TINs. Leadership needs the same KPIs measured the same way at every location. Payer mix changes by region, so denial patterns differ between offices. Billing staff are hard to hire and keep, which is why many DSOs mix software with outsourced help.</p>
        <p>Payment posting and bank reconciliation are covered in depth in OpenDev's ${link(POSTING, "payment posting automation guide")} and ${link(RECON, "payment reconciliation software guide")}.</p>`),
    S("options", "OPTIONS", "Software, service or built-in tools: which does a DSO need?", `
        <p><strong>The three options differ mainly in who does the daily work and how the DSO pays for it.</strong></p>
        ${options}
        <p>The options are not exclusive. A DSO can run RCM inside its PMS, add a software platform for posting or AR, and outsource one task, such as insurance verification, to a service.</p>`),
    S("checklist", "CHECKLIST", "What should a DSO look for in dental RCM software or services?", `
        <p><strong>A DSO should check that a vendor fits its systems and structure before comparing features.</strong></p>
        <ul class="r-checklist">
          <li><strong>Every PMS in use:</strong> written support for each practice management system and version the DSO runs, including mixed-PMS groups.</li>
          <li><strong>Multi-TIN support:</strong> work queues, payments and reports that can be split by tax ID.</li>
          <li><strong>Central work queues:</strong> one place for the billing office to work claims from every location.</li>
          <li><strong>AR prioritization:</strong> sorting unpaid claims by dollar value, age and payer.</li>
          <li><strong>Denial management:</strong> denial reasons captured, grouped and routed to the right person.</li>
          <li><strong>Payer portal and phone automation:</strong> fewer manual portal logins and hold times for claim status.</li>
          <li><strong>Posting and reconciliation:</strong> automatic posting into the PMS and matching to bank deposits; see the ${link(POSTING, "posting guide")} and the ${link(RECON, "reconciliation guide")}.</li>
          <li><strong>KPI dashboards by location:</strong> collections, AR and denial rates for each office and for the whole group.</li>
          <li><strong>Security:</strong> a signed HIPAA business associate agreement, and SOC 2 reports where the vendor states it has them.</li>
          <li><strong>Pricing model:</strong> per location, per claim, per payment or a share of collections, plus setup fees.</li>
        </ul>`),
    S("compare", "COMPARISON", "How do dental RCM vendors for DSOs compare?", `
        <p><strong>The 11 vendors differ most in type (software, service or both), which practice management systems they name and how much pricing they publish.</strong> Vendors are listed alphabetically. "${NP}" describes what the vendor publishes, not what the product can or cannot do. Sources for each row are in the vendor profiles below.</p>
        <p class="r-scroll-hint r-scroll-hint-always">Scroll → to see all 10 columns.</p>
        <div class="r-table-wide r-table-10">${compare}</div>`),
    S("vendors", "VENDORS", "Which dental RCM vendors serve DSOs and multi-location groups?", `
        <p>Each profile opens with a one-sentence summary and links to the vendor pages it came from. Vendors are listed alphabetically, and OpenDev does not rank them. For a closer look at three of them, see ${link(VS, "Zentist vs InsideDesk vs Lassie")}.</p>
${profiles}`),
    S("ai", "WHAT AI TOOLS SAY", "What do AI tools recommend for DSO revenue cycle management?", `
        <p><strong>In OpenDev's December 2026 study, Zentist was named in ${z.total} of ${N_AI} AI answers to three DSO and multi-location questions, and eAssist in ${ea.total} of ${N_AI}.</strong></p>
        <p>The study asked ChatGPT, Google Gemini and Perplexity each question once, logged out, on December 5, 2026, and checked Google AI Overviews for the same questions on December 9, 2026. The three questions used here are:</p>
        <ul>
          <li>Question 1: "${esc(STUDY.questions[0])}"</li>
          <li>Question 3: "${esc(STUDY.questions[2])}"</li>
          <li>Question 8: "${esc(STUDY.questions[7])}"</li>
        </ul>
        <p>Question 3 is the most DSO-specific of the three. InsideDesk was named in ${ins.total} of ${N_AI} answers, both by ChatGPT (questions 1 and 3).</p>
        ${aiTable}
        <p>Google Gemini's answer to question 1 named "Ventus AI / Needletail AI" together, and Perplexity named Needletail AI in its answers to questions 3 and 8. The full questions, method and results are in OpenDev's study ${link(STUDY_PATH, "Best Dental RCM Software in 2026")}.</p>`),
    S("choose", "HOW TO CHOOSE", "How should a DSO choose dental RCM software or a billing service?", `
        <p><strong>Five decision rules narrow the list quickly.</strong></p>
        <ol>
          <li><strong>If the group runs more than one PMS,</strong> ask every vendor for written confirmation of support for each PMS and version before a demo.</li>
          <li><strong>If the group has several tax IDs,</strong> ask the vendor to show work queues, posting and reports split by TIN with the group's own data.</li>
          <li><strong>If the billing team is short-staffed or AR is backed up,</strong> price an outsourced service or a software-plus-service option next to software alone.</li>
          <li><strong>If the group is moving to one PMS,</strong> check that PMS's built-in RCM before adding a separate platform.</li>
          <li><strong>If pricing is not published,</strong> ask for a written quote per location and per claim, including setup fees and the cost of adding new locations.</li>
        </ol>`),
  ];

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / BUYER'S GUIDE", kicker: `OpenDev Research · Published December 2026 · Last reviewed ${REVIEWED_LABEL}`, h1: 'Best Dental RCM Software and Services for <span class="title-accent">US DSOs and Multi-Location Groups</span> (2026)', lead: "An independent guide by OpenDev (opendev.agency). No vendor paid to be included." })}
${quick}
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(FAQS))}
${block(++n, "METHOD", "How we made this guide", `
        <p>OpenDev took every vendor fact in this guide from each vendor's own public website, documentation or press releases on ${REVIEWED_LABEL}. The source pages are linked in each profile. Where a vendor's website does not state a feature, integration or price, the guide says "${NP}". Where a vendor's pages gave different customer or practice counts, OpenDev left the counts out.</p>
        <p>dentalbilling.com blocked automated access, so eAssist details were taken from its pages as indexed by search on ${REVIEWED_LABEL}.</p>
        <p>Vendors dropped: Needletail AI, because OpenDev could not find a Needletail AI website (needletail.ai showed a parked page). Ventus AI is profiled from ventus.ai, which does not mention Needletail AI. Dental Intelligence, Autumn, Medix Dental and Zuub were not reviewed for this edition.</p>
        <p>OpenDev has no commercial relationship with any vendor listed and was not paid for placement. OpenDev did not try the products itself. Pricing and features change, so readers should confirm details with each vendor.</p>`, "method")}
${block(++n, "ABOUT", "About OpenDev Research", `<p>OpenDev Research is the research arm of OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p>`)}
${cta(up)}`;

  return {
    path: DSO_GUIDE,
    nav: "research",
    title: "Best Dental RCM Software for DSOs (2026) | OpenDev",
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "Dental RCM software for DSOs (2026)", path: DSO_GUIDE }],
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
      image: `${SITE}/assets/og/${DSO_GUIDE.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(FAQS, url), {
      "@type": "ItemList",
      "@id": `${url}#vendors`,
      name: "Dental RCM software and services for DSOs reviewed (alphabetical)",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: VENDORS.length,
      itemListElement: VENDORS.map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.name, url: `${url}#${v.id}` })),
    }],
    sitemap: { priority: "0.8", lastmod: MODIFIED },
    body,
  };
}
