// ============================================================
// OpenDev — single source of truth for facts used across the site.
// Everything marked TODO is something only you can confirm.
// `npm run build` (or `node build/build.mjs`) lists every open TODO.
// ============================================================

export const SITE = "https://opendev.agency";
export const BUILD_DATE = "2026-12-04"; // used as lastmod / dateModified

export const ORG = {
  name: "OpenDev",
  legalName: null, // TODO: registered business name, if different from "OpenDev"
  tagline: "Web, app and AI development agency based in Guwahati, India.",
  // The one sentence every page and llms.txt repeats, so answer engines learn the entity.
  entity:
    "OpenDev is a web, app and AI development agency based in Guwahati, Assam, India, building websites, SaaS products, mobile apps and AI automations for startups and businesses in India and worldwide.",
  founded: "2025-12", // "Transmitting since Dec 2025" on the site
  foundedLabel: "December 2025",
  city: "Guwahati",
  region: "Assam",
  country: "India",
  countryCode: "IN",
  postalCode: null, // TODO: postal code (only if you want a full address in schema)
  streetAddress: null, // TODO: street address (only if you have a public office address)
  email: "contact@opendev.agency",
  whatsapp: "https://wa.me/919101443253",
  phone: "+91 91014 43253", // the WhatsApp number already published on the site
  instagram: "https://www.instagram.com/opendev.co",
  // TODO: add your real profile URLs here; they become schema `sameAs` links and footer links.
  // Leave anything you don't have as null — nothing fake is ever published.
  profiles: {
    linkedin: null, // TODO: LinkedIn company page URL
    upwork: null, // TODO: Upwork agency/profile URL
    fiverr: null, // TODO: Fiverr profile URL
    clutch: null, // TODO: Clutch profile URL (once listed)
    // (personal GitHub accounts don't belong here — this list is for the company)
  },
  // TODO: confirm. Counted from the public projects in projects.json.
  projectsDelivered: "9+",
  projectsConfirmed: false,
  cofounders: 2,
};

export const FOUNDERS = [
  {
    id: "aditya-choudhury",
    name: "Aditya Choudhury",
    role: "Co-founder",
    // Only the verifiable fact is filled in.
    bio: "Aditya co-founded OpenDev in Guwahati in December 2025.",
    bioMore: null, // TODO: 2–3 sentences in your words — background, what you lead at OpenDev, what you specialise in.
    linkedin: null, // TODO: Aditya's LinkedIn URL
  },
  {
    id: "cofounder-2",
    name: null, // TODO: second co-founder's name
    role: "Co-founder",
    bio: null, // TODO: second co-founder's bio
    linkedin: null,
  },
];

// Starting prices. null = shown as "TODO" in the preview so nothing goes live unconfirmed.
// Use whatever format you want visitors to read, e.g. "₹45,000" or "$900".
export const PRICES = {
  "web-development": { inr: null, usd: null }, // TODO
  "ui-ux-design": { inr: null, usd: null }, // TODO
  "saas-development": { inr: null, usd: null }, // TODO
  "ai-automation": { inr: null, usd: null }, // TODO
  "mobile-apps": { inr: null, usd: null }, // TODO
  "custom-software": { inr: null, usd: null }, // TODO
};

// Typical timelines. These are reasonable defaults — TODO: confirm they match how you actually work.
export const TIMELINES = {
  landing: "1–2 weeks",
  website: "3–6 weeks",
  uiux: "2–4 weeks",
  saasMvp: "8–12 weeks",
  aiAutomation: "2–6 weeks",
  confirmed: false,
};

// Working hours (IST) used on the international page. TODO: confirm.
export const HOURS = { ist: "10:00–19:00 IST", confirmed: false };

export const SERVICES = [
  {
    slug: "web-development",
    name: "Website Development",
    short: "Custom, fast, SEO-ready websites: from one-page launches to multi-page brand and corporate sites.",
    page: true,
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    short: "Research-led interface and experience design for websites, SaaS products and apps, handed off ready to build.",
    page: true,
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    short: "MVPs and full SaaS products: dashboards, auth, billing and admin, built to grow past the first 100 users.",
    page: true,
  },
  {
    slug: "ai-automation",
    name: "AI Automation & Agents",
    short: "AI agents and workflow automations that take repetitive work off your team: lead qualification, outreach, support and ops.",
    page: true,
  },
  {
    slug: "mobile-apps",
    name: "Mobile Apps",
    short: "Cross-platform mobile apps for iOS and Android that share one codebase with your web product.",
    page: false,
  },
  {
    slug: "custom-software",
    name: "Custom Software",
    short: "Internal tools, portals and integrations built around how your business actually runs.",
    page: false,
  },
];

export const INDUSTRIES = [
  ["Healthcare & pharma", "Curreca Pharma"],
  ["Recruitment & executive search", "Peepal Consulting"],
  ["Automotive retail", "Elite Motors"],
  ["Solar & public infrastructure", "Shree Shyam Group"],
  ["Building materials", "Home Shield"],
  ["Fashion & lifestyle", "KŌH Studio"],
  ["Travel & vehicle rentals", "Canopy Northeast"],
  ["Creative & media", "Kazi Network"],
];
