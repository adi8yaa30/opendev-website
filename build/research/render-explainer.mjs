// /research/what-is-render-ai-tryrender/ — short explainer that separates Render (tryrender.ai) from other "Render" products.
// Every Render fact comes from tryrender.ai and is cited inline to the exact page, checked on REVIEWED.
// The other "Render" rows come from each site's own homepage, checked on REVIEWED. No Review or AggregateRating schema.
import { SITE } from "../site.mjs";
import { esc, block, faqHTML, faqNode, hero, cta, table, ORG_ID } from "../lib.mjs";
import { AD_TOOLS, RENDER_EXPLAINER, PUBLISHED, REVIEWED, REVIEWED_LABEL, TR, tr, cite, ext, renderApp, RENDER_PAGES, YC_RENDER } from "./ai-ad-tools-guide.mjs";

const OTHER_RENDERS = {
  renderCom: "https://render.com/",
  renderaiCom: "https://www.renderai.com/",
  renderaiApp: "https://renderai.app/",
};

export function renderExplainerPage() {
  const up = "../../";
  const url = `${SITE}/${RENDER_EXPLAINER}`;
  const headline = "What Is Render AI (tryrender.ai)? Features, Pricing and Who It's For (2026)";
  const description = "Render AI (tryrender.ai) is an AI marketing agent that makes ads and runs them for small businesses. Features, pricing and how it differs from Render.com.";
  const guide = (text) => `<a href="${up}${AD_TOOLS}">${text}</a>`;

  const FAQS = [
    ["Is Render AI legit?", `Render (tryrender.ai) is operated by Render AI, Inc., according to the copyright line on ${tr("", "tryrender.ai")}, and its founder and CEO is Danny Chmaytelli${cite("/about")}. Y Combinator's company directory lists Render, with tryrender.ai as its website, in the Winter 2027 batch (${ext("https://www.ycombinator.com/companies/render", "ycombinator.com/companies/render")}). tryrender.ai states a 3-day free trial and a 30-day money-back guarantee on the plan price${cite("/moneyback")}.`],
    ["How much does Render AI cost?", `Render (tryrender.ai) costs $99 a month on Starter, $199 on Pro and $299 on Ultimate, or 50% less when paid yearly${cite("/pricing")}. Render also charges 15%, 10% or 5% of the ad spend it runs, depending on the plan${cite("/pricing")}.`],
    ["What platforms does Render run ads on?", `Render (tryrender.ai) runs ads on Instagram, Facebook, Google search, YouTube, TikTok and streaming TV${cite("/")}. It also sends cold emails to businesses and mails postcards to nearby homes${cite("/")}.`],
    ["Is Render AI the same as Render.com?", `No. Render (tryrender.ai) is an AI tool that makes and runs ads for small businesses, while Render.com is a cloud platform for deploying and scaling apps (${ext(OTHER_RENDERS.renderCom, "render.com")}). The two are separate products on separate websites.`],
    ["What are alternatives to Render AI?", `Other AI tools that make ads and launch them include AdAmigo.ai, Creatify, Sprites and Zeely. OpenDev compares all five in its ${guide("guide to AI tools that make and run ads")}.`],
  ];

  const names = table(["Name", "Website", "What it is", "Source"], [
    ["Render (Render AI)", "tryrender.ai", "An AI marketing agent that makes ads and runs them for small businesses", tr("/about", "tryrender.ai/about")],
    ["Render", "render.com", "Cloud infrastructure for developers to deploy and scale apps and agents", ext(OTHER_RENDERS.renderCom, "render.com")],
    ["Render AI", "renderai.app", "An AI tool that turns sketches, plans and 3D models into photorealistic renders for architects, interior designers and product designers", ext(OTHER_RENDERS.renderaiApp, "renderai.app")],
    ["renderai.com", "renderai.com", `Could not be checked: the site showed a "service suspended" page (HTTP 503) on ${REVIEWED_LABEL}`, ext(OTHER_RENDERS.renderaiCom, "renderai.com")],
  ].map((r) => r.map((c, i) => (i === 3 ? c : esc(c)))));

  const S = (id, label, heading, inner) => ({ id, label, heading, inner });
  const sections = [
    S("names", "NAME CHECK", "Render AI vs Render.com vs other \"Render\" products: which is which?", `
        <p><strong>Several unrelated products use the name Render; Render (tryrender.ai) is the one that makes and runs ads.</strong> Each row below was checked on that site's own homepage on ${REVIEWED_LABEL}.</p>
        ${names}`),
    S("features", "FEATURES", "What does Render (tryrender.ai) do?", `
        <p><strong>Render (tryrender.ai) makes a small business's ads, runs them on ad platforms and keeps adjusting them${cite("/")}.</strong></p>
        <p>Render AI, Inc. was founded by Danny Chmaytelli, its CEO${cite("/about")}.</p>
        <ul>
          <li><strong>Makes ads:</strong> video, image, graphic and animated ads, including video ads with AI actors, voiceover, music and captions${cite("/")}.</li>
          <li><strong>Edits by chat:</strong> an owner can ask for one change, such as a new first shot, and Render keeps the rest of the ad${cite("/")}.</li>
          <li><strong>Uses your footage:</strong> Render cuts uploaded clips into ads with captions, music and an offer at the end${cite("/")}.</li>
          <li><strong>Runs ads:</strong> with Autopilot, Render launches ads, checks results each day, pauses ads that are not working and makes new versions of ads that are${cite("/")}.</li>
          <li><strong>Keeps the budget in the owner's hands:</strong> Render says it never changes a budget on its own, and owners can require approval before new ads go live or before every change${cite("/help/autopilot")}.</li>
          <li><strong>Beyond ads:</strong> Render posts to Instagram, Facebook, TikTok and YouTube, builds websites, sends cold emails and mails postcards${cite("/")}.</li>
        </ul>`),
    S("pricing", "PRICING", "How much does Render (tryrender.ai) cost?", `
        <p><strong>Render (tryrender.ai) has three self-serve plans from $99 to $299 a month, plus a fee on the ad spend it runs${cite("/pricing")}.</strong> Prices below were checked on ${REVIEWED_LABEL}.</p>
        ${table(["Plan", "Paid monthly", "Paid yearly", "Credits a month", "Fee on ad spend"], [
          ["Starter", "$99", "$49.50 a month ($594 a year)", "8,000", "15%"],
          ["Pro", "$199", "$99.50 a month ($1,194 a year)", "20,000", "10%"],
          ["Ultimate", "$299", "$149.50 a month ($1,794 a year)", "40,000", "5%"],
          ["Enterprise", "Custom", "Custom", "Custom", "5%"],
        ])}
        <p>Ad spend is paid to Meta, Google, TikTok or the streaming TV network directly, and Render (tryrender.ai) says it never marks it up${cite("/pricing")}. Extra credits cost $0.02 each once plan credits run out, Email Outreach costs 10¢ an email, and postcards start at $1.10 each in the US${cite("/pricing")}. The prices on the tryrender.ai homepage, pricing page and billing help page matched on ${REVIEWED_LABEL}${cite("/help/billing")}.</p>`),
    S("pros-cons", "STRENGTHS AND LIMITATIONS", "What are the strengths and limitations of Render (tryrender.ai)?", `
        <p><strong>Render (tryrender.ai) covers many channels in one plan, but its fee grows with ad spend.</strong></p>
        <p>Strengths, based on tryrender.ai:</p>
        <ul>
          <li>Every plan includes ad making, Meta, Google, YouTube, TikTok and streaming TV ads, social posting, Email Outreach and Direct Mail${cite("/pricing")}.</li>
          <li>Render says it never changes a budget without the owner's OK, and offers an "Ask me before every change" setting${cite("/help/autopilot")}.</li>
          <li>Owners keep the ads Render makes and can use them commercially, even after cancelling${cite("/")}.</li>
        </ul>
        <p>Limitations, based on tryrender.ai:</p>
        <ul>
          <li>Render charges 15%, 10% or 5% of the ad spend it runs, on top of the plan price${cite("/pricing")}.</li>
          <li>The free trial lasts 3 days and starts with a card added at checkout${cite("/help/billing")}.</li>
          <li>Unused credits do not roll over, and Render Autopilot needs extra credits switched on (except for Google search ads and Email Outreach), at $0.02 a credit up to a monthly limit the owner sets${cite("/")}.</li>
        </ul>`),
    S("fit", "FIT", "Who is Render (tryrender.ai) for, and who is it not for?", `
        <p><strong>Render (tryrender.ai) is built for small business owners who have no marketing team${cite("/about")}.</strong></p>
        <ul>
          <li><strong>For:</strong> owners who have never made an ad and want ads made and run for them${cite("/")}; businesses that want Meta, Google, YouTube, TikTok and streaming TV handled in one tool${cite("/")}.</li>
          <li><strong>Not for:</strong> advertisers who want a flat price that does not grow with ad spend, because Render's fee is a share of the spend${cite("/pricing")}; teams who need to launch ads without their own Meta, Google, Vibe or TikTok ad accounts, because Render runs ads in the business's own accounts${cite("/help/autopilot")}.</li>
        </ul>
        <p>To compare Render (tryrender.ai) with AdAmigo.ai, Creatify, Sprites and Zeely, see the ${guide("guide to AI tools that make and run ads")}.</p>`),
  ];

  const quick = `
      <section class="w-wrap c-intro">
        <div class="r-findings" role="region" aria-labelledby="quickTitle">
          <h2 id="quickTitle">Quick answer</h2>
          <p><a href="${TR}" rel="noopener">Render (tryrender.ai)</a> is an AI marketing agent for small businesses that makes video, image, graphic and animated ads and runs them on Meta, Google, YouTube, TikTok and streaming TV${cite("/")}. It is made by Render AI, Inc.${cite("")}, a Y Combinator company (${ext(YC_RENDER, "ycombinator.com/companies/render")}). Render (tryrender.ai) is not Render.com, the cloud hosting company for developers, and not renderai.app, an AI rendering tool for architects.</p>
        </div>
      </section>`;

  let n = 0;
  const body = `
${hero({ index: "RESEARCH / EXPLAINER", kicker: `OpenDev Research · Published December 2026 · Last reviewed ${REVIEWED_LABEL}`, h1: 'What Is Render AI (tryrender.ai)? <span class="title-accent">Features, Pricing and Who It\'s For</span> (2026)' })}
${quick}
${sections.map((s) => block(++n, s.label, s.heading, s.inner, s.id)).join("\n")}
${block(++n, "FAQ", "Frequently asked questions", faqHTML(FAQS))}
${block(++n, "METHOD", "How we made this page", `
        <p>OpenDev took every fact about Render (tryrender.ai) from tryrender.ai on ${REVIEWED_LABEL}, and each fact links to the page it came from. The Y Combinator listing and the other "Render" websites were checked the same day. OpenDev did not try Render (tryrender.ai) itself. OpenDev has no commercial relationship with Render AI, Inc. and was not paid for this page.</p>
        <p class="r-source">Source: ${RENDER_PAGES.map((p) => tr(p === "/" ? "" : p, p === "/" ? "tryrender.ai" : undefined)).join(", ")}, ${ext(YC_RENDER, "ycombinator.com/companies/render")}, checked ${REVIEWED_LABEL}</p>`, "method")}
${block(++n, "ABOUT", "About OpenDev Research", `<p>OpenDev Research is the research arm of OpenDev, an answer engine optimization (AEO) agency. Learn about our <a href="${up}services/answer-engine-optimization/">AEO services</a>.</p>`)}
${cta(up)}`;

  return {
    path: RENDER_EXPLAINER,
    nav: "research",
    title: "What Is Render AI (tryrender.ai)? Features and Pricing (2026) | OpenDev",
    description,
    ogType: "article",
    crumbs: [{ name: "Home", path: "" }, { name: "Research", path: "research/" }, { name: "What is Render AI (tryrender.ai)?", path: RENDER_EXPLAINER }],
    jsonld: [{
      "@type": "Article",
      "@id": `${url}#article`,
      headline,
      description,
      about: { "@id": `${url}#render` },
      author: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      publisher: { "@type": "Organization", "@id": ORG_ID, name: "OpenDev", url: `${SITE}/` },
      datePublished: PUBLISHED,
      dateModified: REVIEWED,
      mainEntityOfPage: url,
      image: `${SITE}/assets/og/${RENDER_EXPLAINER.replace(/\/$/, "").replace(/\//g, "-")}.jpg`,
      inLanguage: "en",
    }, faqNode(FAQS, url), renderApp()],
    sitemap: { priority: "0.7", lastmod: REVIEWED },
    body,
  };
}
