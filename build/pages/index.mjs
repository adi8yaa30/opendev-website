// Registry of generated content pages and generated text files (sitemap, robots, llms).
import { servicePages } from "./services.mjs";
import { companyPages } from "./company.mjs";
import { resourcePages } from "./resources.mjs";
import { researchPages } from "./research.mjs";
import { crawlerFiles } from "./crawl.mjs";

export const extraPages = () => [...servicePages(), ...companyPages(), ...resourcePages(), ...researchPages()];
export const extraFiles = (pages) => crawlerFiles(pages);
