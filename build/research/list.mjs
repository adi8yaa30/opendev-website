// The research pages, newest first, for the homepage "Latest research" section.
import { GUIDE } from "./payment-reconciliation-guide.mjs";
import { POSTING } from "./payment-posting-guide.mjs";
import { AD_TOOLS, RENDER_EXPLAINER } from "./ai-ad-tools-guide.mjs";
import { VS } from "./rcm-vendor-comparison.mjs";
import { DSO_GUIDE } from "./dso-rcm-guide.mjs";

const STUDY = "research/ai-dental-rcm-software-2026/";

export const RESEARCH_LIST = [
  { href: DSO_GUIDE, name: "Dental RCM software and services for DSOs (2026)", line: "11 RCM software platforms and billing services for multi-location groups, compared on claims, AR, denials and posting." },
  { href: VS, name: "Zentist vs InsideDesk vs Lassie (2026)", line: "A neutral, sourced comparison of three dental RCM vendors on posting, reconciliation and AR follow-up." },
  { href: AD_TOOLS, name: "AI tools that make and run ads (2026)", line: "5 AI ad tools for US small businesses, compared on ad platforms, approval controls and pricing." },
  { href: RENDER_EXPLAINER, name: "What is Render AI (tryrender.ai)?", line: "What Render (tryrender.ai) does and costs, and how it differs from Render.com." },
  { href: POSTING, name: "Dental insurance payment posting automation (2026)", line: "How ERA and EOB posting automation works for US DSOs, with 10 vendors compared." },
  { href: GUIDE, name: "Dental payment reconciliation software (2026)", line: "12 reconciliation tools for US DSOs, compared using each vendor's own website." },
  { href: STUDY, name: "Best Dental RCM Software in 2026", line: "32 answers from ChatGPT, Gemini, Perplexity and Google AI Overviews to US dental billing questions." },
];
