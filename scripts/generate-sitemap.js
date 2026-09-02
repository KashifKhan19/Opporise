// Auto-generates public/sitemap.xml from your live data before every build.
// Runs automatically via the "prebuild" npm script — no manual step needed.
import { writeFileSync, readFileSync, mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

// TODO: update once you have a custom domain
const SITE_URL = process.env.SITE_URL || "https://opporise.vercel.app";

const CATEGORIES = ["scholarships", "admissions", "internships", "jobs", "events", "fellowships", "resources"];

const STATIC_ROUTES = [
  "/",
  "/scholarships",
  "/admissions",
  "/internships",
  "/jobs",
  "/events",
  "/fellowships",
  "/resources",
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

const urls = [...STATIC_ROUTES];

for (const category of CATEGORIES) {
  try {
    const items = loadJSON(`${category}.json`);
    for (const item of items) {
      urls.push(`/opportunity/${category}/${item.id}`);
    }
  } catch (err) {
    console.warn(`[sitemap] Skipping ${category}.json — ${err.message}`);
  }
}

const today = new Date().toISOString().split("T")[0];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${today}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

mkdirSync(path.join(ROOT, "public"), { recursive: true });
writeFileSync(path.join(ROOT, "public", "sitemap.xml"), xml);

console.log(`[sitemap] Generated sitemap.xml with ${urls.length} URLs`);
