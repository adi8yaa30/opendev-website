// FAQ bank. Answers lead with the direct answer (quotable), then the detail.
// Links are written relative to the site root and prefixed per page.
import { ORG, TIMELINES } from "../site.mjs";
import { todo } from "../lib.mjs";

export const timelineNote = () => (TIMELINES.confirmed ? "" : (todo("confirm typical timelines in build/site.mjs"), ""));

export const FAQ = (up) => ({
  whatIs: [
    "What does OpenDev do?",
    `OpenDev is a web, app and AI development agency based in Guwahati, India. We design and build websites, SaaS products, mobile apps, custom software and AI automations for startups and businesses in India and worldwide. See our <a href="${up}services/">services</a> and <a href="${up}work/">case studies</a>.`,
  ],
  where: [
    "Where is OpenDev based?",
    `OpenDev is based in ${ORG.city}, ${ORG.region}, India, and works remotely with clients anywhere. Clients in Guwahati and the Northeast can meet us in person; everyone else works with us over video calls, WhatsApp and email.`,
  ],
  cost: [
    "How much does a website cost in India?",
    `It depends on scope: a one-page landing page, a 5–10 page business website and a custom web app are very different builds. The main cost drivers are the number of pages and templates, custom design vs a theme, integrations (payments, booking, CRM), content and animation. At OpenDev, pricing is on request: we send a fixed written quote after a short call. Our <a href="${up}resources/website-cost-india/">website cost guide</a> breaks this down.`,
  ],
  websiteTime: [
    "How long does it take to build a website?",
    `A landing page typically takes ${TIMELINES.landing} and a multi-page business website ${TIMELINES.website}, depending on content readiness and how quickly feedback comes back. We share a dated plan before work starts.${timelineNote()}`,
  ],
  mvpTime: [
    "How long does a SaaS MVP take?",
    `A focused SaaS MVP — sign-up, one core workflow, a dashboard and billing — typically takes ${TIMELINES.saasMvp}. The fastest way to shorten that is to cut scope to the one problem your first users will pay for, then iterate. See <a href="${up}services/saas-development/">SaaS development</a>.${timelineNote()}`,
  ],
  agencyVsFreelancer: [
    "Why hire an Indian agency instead of a freelancer?",
    `A freelancer is often the right call for a small, well-defined task. An agency is better when you need design, development and AI in one place, someone accountable for the whole result, and continuity if a person is unavailable. Indian agencies usually cost less than US, UK or Australian agencies for comparable work. Our <a href="${up}resources/agency-vs-freelancer-vs-in-house/">agency vs freelancer vs in-house guide</a> compares all three honestly.`,
  ],
  international: [
    "Do you work with clients in the US, UK and Australia?",
    `Yes. We work fully remotely with clients outside India, with a daily overlap window for calls, written updates in between, and pricing in USD. Our page for <a href="${up}international-clients/">international clients</a> covers time zones, communication and payment.`,
  ],
  aiSmb: [
    "What is AI automation for small businesses?",
    `AI automation means using AI models and workflow tools to handle repetitive work your team does by hand: qualifying leads, replying to common enquiries, drafting outreach, sorting documents or updating your CRM. Done well, it saves hours each week without replacing the people who talk to customers. We built our own <a href="${up}work/opendev-lead-agent/">AI lead agent</a> that scores leads and runs email and Instagram outreach.`,
  ],
  onlyWebsites: [
    "Do you only build websites?",
    `No. Websites are one part of what we do. We also build SaaS products and dashboards, mobile apps, custom internal software and AI agents and automations. Many projects combine them, for example a website plus an owner dashboard that handles orders over WhatsApp.`,
  ],
  stack: [
    "What technologies does OpenDev use?",
    `We pick the stack per project. Our work so far includes hand-coded front ends with GSAP for motion and 3D, custom WordPress themes when a client's team needs to edit content, Supabase for databases and authentication, the WhatsApp Business API, and LLM APIs for AI agents.`,
  ],
  support: [
    "Do you offer ongoing support after launch?",
    `Yes. Some clients work with us on a retainer, for example Elite Motors, where we look after the website, social creatives and shoots. Others come back for specific updates. We agree the support model before launch so nothing is left hanging.`,
  ],
  seo: [
    "Will my website be SEO-friendly?",
    `Yes. Every site we build ships with technical SEO foundations: fast pages, clean semantic HTML that works without JavaScript, unique titles and descriptions, structured data (schema.org), a sitemap and image alt text. That's also what makes a site readable to AI assistants like ChatGPT and Perplexity.`,
  ],
  start: [
    "How do I start a project with OpenDev?",
    `Fill in the <a href="${up}contact/">enquiry form</a>, message us on <a href="${ORG.whatsapp}">WhatsApp</a>, or email <a href="mailto:${ORG.email}">${ORG.email}</a> with a few lines about your business and what you need. We reply with questions, then a short call, then a written proposal with scope, timeline and price.`,
  ],
});
