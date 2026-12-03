// Registry of generated content pages and generated text files (sitemap, robots, llms).
import { servicePages } from "./services.mjs";

export const extraPages = () => [...servicePages()];
export const extraFiles = () => [];
