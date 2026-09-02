#!/usr/bin/env node
/**
 * Automated fetcher for opportunitiesinfo.com
 * --------------------------------------------
 * Pulls scholarship / admissions / internship / fellowship / event / job
 * postings straight from opportunitiesinfo.com's public WordPress REST API
 * and merges every listing that has a real, parseable deadline into this
 * project's src/data/*.json files (the same files src/services/dataService.js
 * reads from).
 *
 * Why the REST API and not HTML scraping: the site is WordPress and exposes
 * `/wp-json/wp/v2/posts`, which returns clean structured JSON (title, full
 * content, featured image, category ids, publish date) without needing a
 * headless browser or fragile CSS selectors.
 *
 * Usage:
 *   node scripts/fetch-opportunities.js                     merge everything (default)
 *   node scripts/fetch-opportunities.js --dry-run            fetch + report only, write nothing
 *   node scripts/fetch-opportunities.js --category=scholarships,events
 *   node scripts/fetch-opportunities.js --include-expired    also keep listings whose deadline already passed
 *   node scripts/fetch-opportunities.js --limit=50           cap how many posts are fetched per category (testing)
 *
 * Re-running is safe: items already present (matched by id or by official
 * link) are skipped, so this only ever appends genuinely new listings.
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = "https://opportunitiesinfo.com";
const DATA_DIR = path.join(__dirname, "..", "src", "data");
const PER_PAGE = 100;

// Top-level WordPress category id -> our internal category key + data file.
const CATEGORY_MAP = {
  scholarships: { wpId: 17, file: "scholarships.json" },
  admissions: { wpId: 963, file: "admissions.json" },
  internships: { wpId: 22, file: "internships.json" },
  jobs: { wpId: 23, file: "jobs.json" },
  events: { wpId: 24, file: "events.json" },
  fellowships: { wpId: 28, file: "fellowships.json" },
};

const MONTHS = {
  jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3, apr: 4, april: 4,
  may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9,
  september: 9, oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12,
};

// ---------------------------------------------------------------------------
// CLI args
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const args = { dryRun: false, includeExpired: false, categories: null, limit: null };
  for (const arg of argv) {
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--include-expired") args.includeExpired = true;
    else if (arg.startsWith("--category=")) args.categories = arg.split("=")[1].split(",").map((s) => s.trim());
    else if (arg.startsWith("--limit=")) args.limit = Number(arg.split("=")[1]);
  }
  return args;
}

// ---------------------------------------------------------------------------
// HTML helpers
// ---------------------------------------------------------------------------
const ENTITY_MAP = {
  amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " ",
  "#8217": "’", "#8216": "‘", "#8220": "“", "#8221": "”", "#8211": "–",
  "#8212": "—", "#8230": "…", hellip: "…", rsquo: "’", lsquo: "‘",
  rdquo: "”", ldquo: "“", ndash: "–", mdash: "—",
};

function decodeEntities(str) {
  return String(str || "").replace(/&(#?\w+);/g, (match, code) => {
    if (ENTITY_MAP[code] !== undefined) return ENTITY_MAP[code];
    if (code[0] === "#") {
      const num = code[1] === "x" || code[1] === "X" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      if (!Number.isNaN(num)) return String.fromCodePoint(num);
    }
    return match;
  });
}

function stripTags(html) {
  return decodeEntities(
    String(html || "")
      .replace(/<br\s*\/?>/gi, ", ")
      .replace(/<\/(p|li|div|tr|h[1-6])>/gi, "\n")
      .replace(/<[^>]+>/g, "")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n")
    .trim();
}

function stripTagsInline(html) {
  return stripTags(html).replace(/\n/g, " ").replace(/\s+/g, " ").trim();
}

// ---------------------------------------------------------------------------
// Content extraction
// ---------------------------------------------------------------------------
function extractTableFields(html) {
  const tableMatch = html.match(/<table[\s\S]*?<\/table>/i);
  if (!tableMatch) return {};
  const rows = [...tableMatch[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)];
  const fields = {};
  for (const row of rows) {
    const cells = [...row[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((m) => stripTagsInline(m[1]));
    if (cells.length < 2) continue;
    const label = cells[0].toLowerCase();
    const value = cells.slice(1).join(", ").trim();
    if (!value) continue;
    if (/deadline/.test(label)) fields.deadlineRaw = value;
    else if (/country/.test(label)) fields.country = value;
    else if (/(institute|university|organi[sz]ation|offered by|host)/.test(label)) fields.organization = value;
    else if (/(course level|degree|level)/.test(label)) fields.level = value;
    else if (/(financial|funding|value|coverage|salary)/.test(label)) fields.funding = value;
    else if (/eligible/.test(label)) fields.eligibleWho = value;
  }
  return fields;
}

function extractListAfterHeading(html, keywordRegex) {
  const headingRegex = /<h[2-4][^>]*>([\s\S]*?)<\/h[2-4]>/gi;
  let match;
  while ((match = headingRegex.exec(html))) {
    const headingText = stripTagsInline(match[1]);
    if (!keywordRegex.test(headingText)) continue;
    const rest = html.slice(headingRegex.lastIndex);
    // Stop at the next heading so we don't run into an unrelated list.
    const nextHeadingIdx = rest.search(/<h[2-4][^>]*>/i);
    const scope = nextHeadingIdx === -1 ? rest : rest.slice(0, nextHeadingIdx);
    const listMatch = scope.match(/<ul[^>]*>([\s\S]*?)<\/ul>/i);
    if (!listMatch) continue;
    const items = [...listMatch[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
      .map((li) => stripTagsInline(li[1]))
      .filter(Boolean);
    if (items.length) return items;
  }
  return [];
}

function extractOfficialLink(html, fallback) {
  const matches = [...html.matchAll(/<a[^>]*href="([^"]+)"[^>]*>\s*<span[^>]*class="[^"]*td_btn[^"]*"[^>]*>([^<]*)<\/span>/gi)];
  for (const m of matches) {
    if (/announcement|official|apply|website/i.test(m[2])) return m[1];
  }
  if (matches.length) return matches[matches.length - 1][1];
  return fallback;
}

function parseDeadlineToISO(raw) {
  if (!raw) return null;
  const cleaned = raw.replace(/(\d+)\s*(st|nd|rd|th)\b/gi, "$1");

  // "15 January 2027" / "15 Jan 2027"
  let m = cleaned.match(/\b(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})\b/);
  if (m) {
    const month = MONTHS[m[2].toLowerCase()];
    if (month) return isoDate(Number(m[3]), month, Number(m[1]));
  }

  // "January 15, 2027" / "January 15 2027"
  m = cleaned.match(/\b([A-Za-z]{3,})\s+(\d{1,2}),?\s+(\d{4})\b/);
  if (m) {
    const month = MONTHS[m[1].toLowerCase()];
    if (month) return isoDate(Number(m[3]), month, Number(m[2]));
  }

  // "2027-01-15"
  m = cleaned.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (m) return isoDate(Number(m[1]), Number(m[2]), Number(m[3]));

  // "15/01/2027" or "15-01-2027" (day/month/year)
  m = cleaned.match(/\b(\d{1,2})[/-](\d{1,2})[/-](\d{4})\b/);
  if (m) return isoDate(Number(m[3]), Number(m[2]), Number(m[1]));

  return null;
}

function isoDate(year, month, day) {
  const d = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function cleanDescription(excerptHtml) {
  let text = stripTagsInline(excerptHtml);
  text = text.replace(/\[[….]+\]\s*$/, "…").trim();
  // Strip filler intros like "KTH Scholarships Overview:", "XYZ Details:", "Hello Friends!"
  text = text
    .replace(/^[A-Za-z0-9\s'’.-]{0,80}\b(overview|details)\s*:\s*/i, "")
    .replace(/^(hello friends!?\s*)/i, "");
  return text.trim();
}

// ---------------------------------------------------------------------------
// Fetching
// ---------------------------------------------------------------------------
async function fetchAllPosts(wpId, limit) {
  const posts = [];
  let page = 1;
  const fields = "id,date,link,slug,title,content,excerpt,jetpack_featured_media_url,categories";
  for (;;) {
    const url = `${SITE}/wp-json/wp/v2/posts?categories=${wpId}&per_page=${PER_PAGE}&page=${page}&orderby=date&order=desc&_fields=${fields}`;
    const res = await fetch(url, { headers: { "User-Agent": "opportunityhub-fetcher/1.0" } });
    if (!res.ok) {
      if (res.status === 400 && page > 1) break; // WP returns 400 past the last page
      throw new Error(`Failed to fetch ${url}: ${res.status}`);
    }
    const batch = await res.json();
    posts.push(...batch);
    const totalPages = Number(res.headers.get("x-wp-totalpages") || "1");
    if (limit && posts.length >= limit) return posts.slice(0, limit);
    if (page >= totalPages || batch.length === 0) break;
    page += 1;
  }
  return posts;
}

function toListing(post, categoryKey) {
  const html = post.content?.rendered || "";
  const table = extractTableFields(html);
  const deadline = parseDeadlineToISO(table.deadlineRaw);
  if (!deadline) return null; // no parseable deadline -> not an actionable listing

  const benefits = extractListAfterHeading(html, /benefit/i);
  const documents = extractListAfterHeading(html, /document/i);
  let requirements = extractListAfterHeading(html, /eligib|requirement/i);
  if (!requirements.length && table.eligibleWho) requirements = [`Open to: ${table.eligibleWho}`];

  const listing = {
    id: post.slug,
    title: decodeEntities(post.title?.rendered || "").trim(),
    organization: table.organization || "Opportunities Info",
    category: categoryKey,
    country: table.country || "Global",
    funding: table.funding || "See official website",
    deadline,
    featured: false,
    verified: true,
    level: table.level || "See official website",
    link: extractOfficialLink(html, post.link),
    description: cleanDescription(post.excerpt?.rendered || ""),
    source: "opportunitiesinfo.com",
    sourceUrl: post.link,
  };
  if (post.jetpack_featured_media_url) listing.thumbnail = post.jetpack_featured_media_url;
  if (benefits.length) listing.benefits = benefits;
  if (requirements.length) listing.requirements = requirements;
  if (documents.length) listing.documents = documents;
  return listing;
}

function normalizeLink(link) {
  return String(link || "").trim().toLowerCase().replace(/\/+$/, "");
}

function mergeIntoFile(file, newItems) {
  const filePath = path.join(DATA_DIR, file);
  const existing = fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, "utf8")) : [];
  const existingIds = new Set(existing.map((item) => item.id));
  const existingLinks = new Set(existing.map((item) => normalizeLink(item.link)));

  const added = [];
  for (const item of newItems) {
    if (existingIds.has(item.id)) continue;
    if (existingLinks.has(normalizeLink(item.link))) continue;
    existingIds.add(item.id);
    existingLinks.add(normalizeLink(item.link));
    added.push(item);
    existing.push(item);
  }
  return { existing, added };
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const args = parseArgs(process.argv.slice(2));
  const todayISO = new Date().toISOString().slice(0, 10);
  const categoryKeys = args.categories && args.categories.length ? args.categories : Object.keys(CATEGORY_MAP);

  console.log(`Fetching from ${SITE} — categories: ${categoryKeys.join(", ")}${args.dryRun ? " (dry run)" : ""}\n`);

  let totalAdded = 0;
  let totalSkippedNoDeadline = 0;
  let totalSkippedExpired = 0;

  for (const key of categoryKeys) {
    const config = CATEGORY_MAP[key];
    if (!config) {
      console.warn(`Unknown category "${key}", skipping.`);
      continue;
    }

    const posts = await fetchAllPosts(config.wpId, args.limit);
    const listings = [];
    for (const post of posts) {
      const listing = toListing(post, key);
      if (!listing) {
        totalSkippedNoDeadline += 1;
        continue;
      }
      if (!args.includeExpired && listing.deadline < todayISO) {
        totalSkippedExpired += 1;
        continue;
      }
      listings.push(listing);
    }

    const { existing, added } = mergeIntoFile(config.file, listings);
    totalAdded += added.length;

    console.log(
      `${key.padEnd(12)} fetched ${String(posts.length).padStart(4)} posts -> ` +
        `${String(listings.length).padStart(3)} with an open deadline -> ` +
        `${String(added.length).padStart(3)} new (file now has ${existing.length})`
    );
    added.forEach((item) => console.log(`   + [${item.deadline}] ${item.title}`));

    if (!args.dryRun && added.length) {
      const filePath = path.join(DATA_DIR, config.file);
      fs.writeFileSync(filePath, JSON.stringify(existing, null, 2) + "\n", "utf8");
    }
  }

  console.log(
    `\nDone. ${totalAdded} new listing(s) ${args.dryRun ? "found" : "added"}. ` +
      `Skipped ${totalSkippedNoDeadline} post(s) with no parseable deadline` +
      (args.includeExpired ? "" : ` and ${totalSkippedExpired} with an already-passed deadline`) +
      "."
  );
  if (args.dryRun) console.log("Dry run — no files were written.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
