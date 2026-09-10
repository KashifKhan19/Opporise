// Single source of truth for "every URL this site has" — shared by
// generate-sitemap.js (prebuild) and prerender.js (postbuild) so they can
// never drift apart the way sitemap/nav/router previously did for fellowships.
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

export const CATEGORIES = ["scholarships", "admissions", "internships", "jobs", "events", "fellowships", "resources", "government-jobs"];

export const STATIC_ROUTES = [
  "/",
  "/scholarships",
  "/admissions",
  "/internships",
  "/jobs",
  "/events",
  "/fellowships",
  "/resources",
  "/government-jobs",
  "/about",
  "/contact",
  "/submit-opportunity",
  "/privacy-policy",
  "/terms",
  // Note: /search is intentionally excluded — it's marked noindex in SEO.jsx
];

function loadJSON(file) {
  const filePath = path.join(ROOT, "src", "data", file);
  return JSON.parse(readFileSync(filePath, "utf-8"));
}

export function getAllRoutes() {
  const urls = [...STATIC_ROUTES];
  for (const category of CATEGORIES) {
    try {
      const items = loadJSON(`${category}.json`);
      for (const item of items) {
        urls.push(`/opportunity/${category}/${item.id}`);
      }
    } catch (err) {
      console.warn(`[routes] Skipping ${category}.json — ${err.message}`);
    }
  }
  return urls;
}
