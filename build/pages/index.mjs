// Registry of generated content pages and generated text files (sitemap, robots, llms).
import { servicePages } from "./services.mjs";
import { companyPages } from "./company.mjs";

export const extraPages = () => [...servicePages(), ...companyPages()];
export const extraFiles = () => [];
