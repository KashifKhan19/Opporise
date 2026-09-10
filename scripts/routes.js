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
  "/donate",
  "/privacy-policy",
  "/terms",
  // Note: /search is intentionally excluded — it's marked noindex in SEO.jsx
];

function loadJSON(file) {
  const filePath = path.join(ROOT, "src", "data", file);
  return JSON.parse(readFileSync(filePath, "utf-8"));
}

// Mirrors src/utils/countrySlug.js — duplicated here (rather than imported)
// because this file is a plain Node script with no bundler, and the slug
// logic is a one-liner that isn't worth a shared-module dance for.
function countrySlug(country) {
  return (country || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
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

  // Government Jobs also gets one browsable page per country (entries group
  // there as more get added over time) — generate those from the same file.
  try {
    const govJobs = loadJSON("government-jobs.json");
    const slugs = new Set(govJobs.map((item) => countrySlug(item.country)).filter(Boolean));
    for (const slug of slugs) {
      urls.push(`/government-jobs/${slug}`);
    }
  } catch (err) {
    console.warn(`[routes] Skipping government-jobs country pages — ${err.message}`);
  }

  return urls;
}
