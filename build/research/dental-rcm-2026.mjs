// Dataset: OpenDev Research, "Which dental billing & RCM software does AI recommend?"
// ChatGPT, Gemini and Perplexity collected December 5, 2026; Google AI Overviews ("Google") collected
// December 9, 2026. 8 questions × 4 AI tools = 32 answers. Vendors in the order named.
// "Named" = the vendor appears anywhere in the answer. This file is the only source of numbers.

export const TOOLS = ["ChatGPT", "Gemini", "Perplexity", "Google"];
export const TOOL_LABEL = { ChatGPT: "ChatGPT", Gemini: "Google Gemini", Perplexity: "Perplexity", Google: "Google AI Overviews" };

export const STUDY = {
  date: "2026-12-05",
  googleDate: "2026-12-09",
  questions: [
    "What is the best dental revenue cycle management software for US dental practices?",
    "Best dental insurance claims software for dental practices in the US",
    "Best RCM platform for US dental groups and DSOs",
    "Top dental billing software in 2026 for US dental offices",
    "What software do US dental offices use to manage insurance payments?",
    "Best dental payment reconciliation software for US practices",
    "Best software to automate dental insurance payment posting for a US dental practice",
    "What are the best dental billing companies or tools for a multi-location dental practice in the US?",
  ],
};

const raw = `1|ChatGPT|Dental Intelligence, Billing Solutions, Zentist, Vyne Dental (Trellis), iCoreConnect, CareStack, Autumn, Lassie, InsideDesk, Denticon, Open Dental, eAssist
1|Gemini|Zentist, Vyne Dental, Dentistry Automation (CLEAR RCM), RevTech Partners, CareStack, Ventus AI / Needletail AI
1|Perplexity|Zentist, Vyne Trellis, CareStack, Dentrix Ascend / Curve Dental / Open Dental, eAssist / Dental Claim Support, Autumn
2|ChatGPT|Vyne Dental (Trellis), DentalXChange (ClaimConnect), Dentrix eClaims, Electronic Dental Services (EDS), Office Ally, iCoreConnect, CareStack
2|Gemini|Vyne Dental (Trellis), DentalXChange, Dentistry Automation (CLEAR RCM), Zentist, Ventus AI / Needletail AI, CareStack, Dentrix Ascend, Curve Dental, Open Dental
2|Perplexity|Open Dental, Dentrix / ClaimCenter, Denticon, DentalXChange, Curve Dental, CareStack, Zentist, Lassie, Vyne Trellis, Teero
3|ChatGPT|Zentist, Denticon (Planet DDS), CareStack, Medusind, Vyne Dental, eAssist, DentalXChange, iCoreConnect, InsideDesk
3|Gemini|Vyne Trellis, DentalXChange, Zuub, Stratus, AirPay, Dynamic Dental Solutions, Medusind, eAssist, Pear Suite / pCare
3|Perplexity|Zentist, Planet DDS (Denticon), Needletail AI, eAssist
4|ChatGPT|Open Dental, Dentrix Ascend, Curve Dental, CareStack, Denticon, Eaglesoft, Vyne Dental, DentalXChange
4|Gemini|Curve Dental, CareStack, Denticon, Open Dental, DentalXChange, Vyne Dental, Weave / NexHealth, Pearly, Zentist, Dentistry Automation / Lassie, Wisdom, Ventus AI / Needletail AI, eAssist, Dental Claim Support, Capline
4|Perplexity|Dentrix Ascend, Open Dental, CareStack, Denticon, Curve Dental, DentalXChange, Vyne
5|ChatGPT|Dentrix, Eaglesoft, Open Dental, Curve Dental
5|Gemini|Dentrix / Dentrix Ascend, Eaglesoft, Open Dental, Curve Dental & Oryx Dental, DentalXChange, Vyne Dental, Tesia / Change Healthcare, Zuub & AirPay, Weave / NexHealth / Dental Intelligence, Speedy Claims
5|Perplexity|Dentrix, Dentrix Ascend, Open Dental, Eaglesoft, Curve Dental, CareStack, Denticon (Planet DDS), Archy Revenue
6|ChatGPT|Elva, Fincura, Lassie, Zentist, DentalXChange, Open Dental
6|Gemini|Zeldent, Kato, Rectangle Health (PayerSync / Bridge), Dentistry Automation (CLEAR RCM), DentalXChange, RevTech Partners (ReconIQ)
6|Perplexity|DentRec, PatientXpress, Zentist, DentalXChange
7|ChatGPT|Dentable, Elva, Zentist (Remit AI), ScoutIQ, Dentrix (automated ERA posting)
7|Gemini|Zentist (Remit AI / Remit Go), Dentalrobot.ai, Toothy AI, Dentistry Automation (CLEAR RCM), Open Dental + DentalXChange / Vyne, Dentrix eClaims, Oryx Dental / Curve Dental, Change Healthcare
7|Perplexity|Dentrix Ascend, Curve Dental, Posted Dental, Zentist
8|ChatGPT|Medusind, eAssist, Dental Claim Support, Dentalogic, Outsource Strategies International, Zentist, Vyne Dental, Denticon, CareStack, iCoreConnect
8|Gemini|eAssist, Dental ClaimSupport (DCS), Medusind, Zentist, Wisdom, Vyne Dental, CareStack (CareRevenue)
8|Perplexity|Zentist, Medix Dental, Needletail AI, DentalXChange, Curve Dental, Dentrix
1|Google|Vyne Dental (Vyne Trellis), iCoreConnect, Zentist, CareStack, Open Dental, tab32
2|Google|CareStack, Curve Dental, Dentrix / Dentrix Ascend, Vyne Trellis, DentalXChange, Elva, Rytsense Technologies
3|Google|Zentist (Remit AI), Medusind, Access Healthcare, CareStack (CareRevenue), Pearly, Accurio Health, DentalXChange
4|Google|CareStack, Curve Dental, Dentrix (Ascend/Enterprise), Open Dental, Denticon, Oryx Dental, Vyne Dental, DentalXChange, eAssist
5|Google|Dentrix & Dentrix Ascend, Open Dental, CareStack, Curve Dental, Eaglesoft, Denticon, Oryx, DentalXChange (ClaimConnect), Vyne Trellis, iCoreConnect (iCoreVerify), AirPay, Zentist (Remit AI), Dentrix Pay
6|Google|mConsent (mPayr), CareStack, Dentrix Pay, Curve Dental, Pearly, Weave, NexHealth
7|Google|Dentrix, CareStack, mConsent (mPayr), Zentist (Remit AI), dentalrobot, Needletail AI, Dentistry Automation
8|Google|Zentist, Medusind, eAssist, Dental ClaimSupport, Capline Dental Services, Denticon, CareStack (CareRevenue), Dentrix, Open Dental, DentalXChange, Vyne Dental, Weave, NexHealth`;

export const ANSWERS = raw.split("\n").map((l) => { const [q, tool, vendors] = l.split("|"); return { q: Number(q), tool, vendors }; });

// Vendor groups: product names are grouped under the vendor (e.g. Dentrix Ascend, Dentrix Pay → Dentrix).
export const VENDORS = {
  "Zentist": { label: "Zentist", re: /Zentist/ },
  "Vyne Dental": { label: "Vyne Dental (Vyne Trellis)", re: /Vyne/ },
  "DentalXChange": { label: "DentalXChange (ClaimConnect)", re: /DentalXChange/ },
  "CareStack": { label: "CareStack", re: /CareStack/ },
  "Dentrix": { label: "Dentrix (incl. Dentrix Ascend, Dentrix eClaims)", re: /Dentrix/ },
  "Open Dental": { label: "Open Dental", re: /Open Dental/ },
  "Curve Dental": { label: "Curve Dental", re: /Curve Dental/ },
  "Denticon": { label: "Denticon (Planet DDS)", re: /Denticon/ },
  "eAssist": { label: "eAssist", re: /eAssist/ },
  "Dentistry Automation": { label: "Dentistry Automation (CLEAR RCM)", re: /Dentistry Automation/ },
  "Needletail AI": { label: "Needletail AI (incl. Ventus AI)", re: /Needletail/ },
  "Medusind": { label: "Medusind", re: /Medusind/ },
  "Lassie": { label: "Lassie", re: /Lassie/ },
  "iCoreConnect": { label: "iCoreConnect", re: /iCoreConnect/ },
  "Dental Claim Support": { label: "Dental Claim Support (DCS)", re: /Dental Claim ?Support/ },
  "Eaglesoft": { label: "Eaglesoft", re: /Eaglesoft/ },
  "Elva": { label: "Elva", re: /Elva/ },
  "InsideDesk": { label: "InsideDesk", re: /InsideDesk/ },
};

export function count(name) {
  const re = VENDORS[name].re;
  const r = { total: 0, ChatGPT: 0, Gemini: 0, Perplexity: 0, Google: 0 };
  for (const a of ANSWERS) if (re.test(a.vendors)) { r.total++; r[a.tool]++; }
  return r;
}

// [vendor, answers naming it] for the given questions, most-named first (ties keep VENDORS order)
export function groupTop(qs) {
  const rows = ANSWERS.filter((a) => qs.includes(a.q));
  return Object.keys(VENDORS)
    .map((v) => [v, rows.filter((a) => VENDORS[v].re.test(a.vendors)).length])
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);
}

// Sanity check against the totals counted by hand (24 answers on Dec 5, plus 8 Google AI Overviews on Dec 9).
const EXPECTED = { Zentist: 21, CareStack: 21, "Vyne Dental": 20, DentalXChange: 19, Dentrix: 19, "Open Dental": 16, "Curve Dental": 16, Denticon: 12, eAssist: 10, "Dentistry Automation": 6, "Needletail AI": 6, Medusind: 6, iCoreConnect: 6, "Dental Claim Support": 5, Eaglesoft: 5, Lassie: 4, InsideDesk: 2 };
for (const [v, n] of Object.entries(EXPECTED)) if (count(v).total !== n) throw new Error(`dental-rcm-2026: ${v} counted ${count(v).total}, expected ${n}`);
