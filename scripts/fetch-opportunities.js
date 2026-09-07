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
 *   node scripts/fetch-opportunities.js --from-export=chat.md  pull posts referenced in a WhatsApp/Telegram export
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
  const args = {
    dryRun: false,
    includeExpired: false,
    categories: null,
    limit: null,
    regenerateDescriptions: false,
    fromExport: null,
  };
  for (const arg of argv) {
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--include-expired") args.includeExpired = true;
    else if (arg === "--regenerate-descriptions") args.regenerateDescriptions = true;
    else if (arg.startsWith("--category=")) args.categories = arg.split("=")[1].split(",").map((s) => s.trim());
    else if (arg.startsWith("--limit=")) args.limit = Number(arg.split("=")[1]);
    else if (arg.startsWith("--from-export=")) args.fromExport = arg.split("=").slice(1).join("=");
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
      // Drop "Click here"-style leftover link text (the href is gone once tags
      // are stripped, so it reads as a dangling non-sequitur) and FAQ-prompt
      // items ("Is any more paperwork needed?") that aren't real list content.
      .map((text) => text.replace(/\s*(click here\.?|read more\.?|learn more\.?)\s*$/i, "").trim())
      .filter((text) => Boolean(text) && !/\?\s*$/.test(text));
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

// A source posted a "Deadline" field, but not one of the standard date formats
// parseDeadlineToISO understands. Rather than discard a real listing just
// because it has a rolling/ongoing cycle, map the common phrasings onto the
// same free-text deadline conventions already used elsewhere in this app's
// data (see e.g. internships.json's "Varies"/"Ongoing" entries) — getDeadlineStatus()
// in src/utils/dateUtils.js already treats these as always-open. Genuinely
// unrecognized text ("TBA", "coming soon" — i.e. not actually open yet) still
// returns null so the listing is skipped rather than guessed at.
function normalizeVagueDeadline(raw) {
  const text = String(raw || "").toLowerCase();
  if (/roll/.test(text)) return "Rolling";
  if (/ongoing|open all year|open now|no deadline|until filled|not applicable/.test(text)) return "Ongoing";
  if (/vary|varies|different|multiple round|different (deadline|date)/.test(text)) return "Varies";
  if (/(tba|to be (confirmed|announced)|coming soon|announced soon|not disclosed)/.test(text)) return null;
  return null;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function formatDeadlineHuman(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// Category-flavoured phrasing used when synthesizing an original description
// from plain facts (org/country/level/funding/deadline) — see
// buildOriginalDescription(). Nothing here is derived from the source site's
// wording; it's assembled fresh per listing from the structured table fields.
const CATEGORY_PHRASING = {
  scholarships: { verb: "apply" },
  admissions: { verb: "submit an application" },
  internships: { verb: "apply for the internship" },
  jobs: { verb: "apply for the role" },
  events: { verb: "register" },
  fellowships: { verb: "apply for the fellowship" },
};

function closingSentence(deadline, verb) {
  if (ISO_DATE.test(deadline)) return `The deadline to ${verb} is ${formatDeadlineHuman(deadline)}.`;
  const text = deadline.toLowerCase();
  if (text === "rolling") return "Applications are accepted on a rolling basis.";
  if (text === "varies") return "Deadlines vary by round — check the official page for the current one.";
  return "This one accepts applications on an ongoing basis — check the official page for the current cycle.";
}

function isMeaningful(value) {
  return Boolean(value) && !/see official website/i.test(value);
}

// The raw WP title is full of SEO bait ("| Apply Online", "[Fully Funded]")
// that reads as broken/redundant when embedded mid-sentence — strip it for
// use inside generated prose (the card/heading still shows the full title).
function shortTitleForProse(title) {
  return title
    .replace(/\s*\|.*$/, "")
    .replace(/\s*\[[^\]]*\]\s*$/, "")
    .trim();
}

const DESCRIPTION_TEMPLATES = [
  (c) => `${c.organization} is inviting ${c.levelPhrase} to apply for ${c.title}${c.countryClause}${c.fundingSuffix}. ${c.closing}`,
  (c) => `${c.title} is currently open through ${c.organization}${c.countryClause}, for ${c.levelPhrase}${c.fundingSuffix}. ${c.closing}`,
  (c) => `Hosted by ${c.organization}${c.countryClause}, ${c.title} is open to ${c.levelPhrase}${c.fundingSuffix}. ${c.closing}`,
  (c) => `${c.organization} has opened ${c.title} to ${c.levelPhrase}${c.fundingSuffix}.${c.countryClause ? ` It's based${c.countryClause}.` : ""} ${c.closing}`,
  (c) => `Now open: ${c.title}, run by ${c.organization} for ${c.levelPhrase}${c.countryClause ? ` with ties${c.countryClause}` : ""}${c.fundingSuffix}. ${c.closing}`,
  (c) => `${c.title} offers ${c.levelPhrase} the chance to take part through ${c.organization}${c.countryClause}${c.fundingSuffix}. ${c.closing}`,
];

function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) hash = (hash * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

// Builds a description from plain facts rather than the source's own
// sentences — same real program, original wording. Deliberately template-
// based (not one bespoke sentence per listing) so it scales to hundreds of
// listings without manual writing, while still varying by hashing the id
// against several templates so entries don't all read identically.
function buildOriginalDescription({ id, title, organization, country, level, funding, deadline, category }) {
  const phrasing = CATEGORY_PHRASING[category] || CATEGORY_PHRASING.scholarships;
  const shortTitle = shortTitleForProse(title);
  const countryKnown = isMeaningful(country) ? country : "multiple countries";
  // Skip repeating the country if the title already names it (e.g. "... in Canada")
  const countryClause = shortTitle.toLowerCase().includes(countryKnown.toLowerCase()) ? "" : ` in ${countryKnown}`;
  const ctx = {
    title: shortTitle,
    organization: isMeaningful(organization) ? organization : "The program host",
    countryClause,
    levelPhrase: isMeaningful(level) ? `${level} applicants` : "students worldwide",
    fundingSuffix: isMeaningful(funding) ? `, offered on a ${funding.toLowerCase()} basis` : "",
    closing: closingSentence(deadline, phrasing.verb),
  };
  const template = DESCRIPTION_TEMPLATES[hashString(id) % DESCRIPTION_TEMPLATES.length];
  return template(ctx).replace(/\s+/g, " ").trim();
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
  if (!table.deadlineRaw) return null; // no deadline field at all -> not an opportunity posting (e.g. a listicle article)
  const deadline = parseDeadlineToISO(table.deadlineRaw) || normalizeVagueDeadline(table.deadlineRaw);
  if (!deadline) return null; // couldn't confidently parse a date or a recognizable rolling/ongoing pattern

  const benefits = extractListAfterHeading(html, /benefit/i);
  const documents = extractListAfterHeading(html, /document/i);
  let requirements = extractListAfterHeading(html, /eligib|requirement/i);
  if (!requirements.length && table.eligibleWho) requirements = [`Open to: ${table.eligibleWho}`];

  const title = decodeEntities(post.title?.rendered || "").trim();
  // Roundup/listicle articles ("Top 10 Fully Funded Scholarships...", "Best
  // Paying Masters Degrees") sometimes carry a loose "Deadline: Varies" line
  // even though they're not a single, applicable opportunity — filter by
  // title pattern rather than trust the deadline field alone for these.
  if (/(^|\|\s*)(top\s*\d+|best\s*\d+|\d+\s*(best|top)\b)|^(how to|guide to|highest paid)/i.test(title)) return null;
  const organization = table.organization || "Opportunities Info";
  const country = table.country || "Global";
  const funding = table.funding || "See official website";
  const level = table.level || "See official website";

  const listing = {
    id: post.slug,
    title,
    organization,
    category: categoryKey,
    country,
    funding,
    deadline,
    featured: false,
    verified: true,
    level,
    link: extractOfficialLink(html, post.link),
    description: buildOriginalDescription({ id: post.slug, title, organization, country, level, funding, deadline, category: categoryKey }),
    source: "opportunitiesinfo.com",
    sourceUrl: post.link,
  };
  if (post.jetpack_featured_media_url) listing.thumbnail = post.jetpack_featured_media_url;
  if (benefits.length) listing.benefits = benefits;
  if (requirements.length) listing.requirements = requirements;
  if (documents.length) listing.documents = documents;
  return listing;
}

// Lets you point the fetcher at a WhatsApp/Telegram chat export (or any text
// file) that forwards opportunitiesinfo.com posts — pulls every unique post
// slug mentioned, fetches each directly from the WP API by slug (regardless
// of which category-listing page it currently shows up on, or whether it's
// aged out of the site's own pagination), and runs it through the exact same
// extraction/description pipeline as a normal category fetch. This is how
// this project discovered ~370 real postings a plain category crawl missed.
function extractSlugsFromExport(filePath) {
  const text = fs.readFileSync(filePath, "utf8");
  const slugs = new Set();
  for (const match of text.matchAll(/https?:\/\/opportunitiesinfo\.com\/([a-z0-9-]+)\/?/gi)) {
    slugs.add(match[1].toLowerCase());
  }
  return [...slugs];
}

async function fetchPostBySlug(slug) {
  const fields = "id,date,link,slug,title,content,excerpt,jetpack_featured_media_url,categories";
  const url = `${SITE}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_fields=${fields}`;
  const res = await fetch(url, { headers: { "User-Agent": "opportunityhub-fetcher/1.0" } });
  if (!res.ok) return null;
  const posts = await res.json();
  return posts[0] || null;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runFromExport(exportPath, args, todayISO) {
  const slugs = extractSlugsFromExport(exportPath);

  // Skip slugs we already have (post.slug becomes the item's id everywhere in
  // this pipeline) so re-running against the same or an updated export only
  // does network work for genuinely new postings.
  const existingIds = new Set();
  for (const config of Object.values(CATEGORY_MAP)) {
    const filePath = path.join(DATA_DIR, config.file);
    if (!fs.existsSync(filePath)) continue;
    for (const item of JSON.parse(fs.readFileSync(filePath, "utf8"))) existingIds.add(item.id);
  }
  const newSlugs = slugs.filter((slug) => !existingIds.has(slug));

  console.log(
    `Found ${slugs.length} unique post(s) referenced in ${path.basename(exportPath)} ` +
      `— ${newSlugs.length} not already in src/data/.\n`
  );

  const wpIdToCategory = new Map(Object.entries(CATEGORY_MAP).map(([key, cfg]) => [cfg.wpId, key]));
  const perCategoryListings = {};
  let notFound = 0;
  let noCategoryMatch = 0;
  let noDeadline = 0;

  for (const [i, slug] of newSlugs.entries()) {
    process.stdout.write(`\rFetching ${i + 1}/${newSlugs.length}...`);
    const post = await fetchPostBySlug(slug);
    if (!post) {
      notFound += 1;
      continue;
    }
    const matchedCategories = (post.categories || [])
      .map((wpId) => wpIdToCategory.get(wpId))
      .filter(Boolean);
    if (!matchedCategories.length) {
      noCategoryMatch += 1;
      continue;
    }
    for (const categoryKey of matchedCategories) {
      const listing = toListing(post, categoryKey);
      if (!listing) {
        noDeadline += 1;
        continue;
      }
      const isFixedDeadline = ISO_DATE.test(listing.deadline);
      if (!args.includeExpired && isFixedDeadline && listing.deadline < todayISO) continue;
      (perCategoryListings[categoryKey] ||= []).push(listing);
    }
    await sleep(150); // stay polite to the source server across ~370 individual requests
  }
  console.log("\n");

  let totalAdded = 0;
  for (const [categoryKey, listings] of Object.entries(perCategoryListings)) {
    const config = CATEGORY_MAP[categoryKey];
    const { existing, added } = mergeIntoFile(config.file, listings);
    totalAdded += added.length;
    console.log(`${categoryKey.padEnd(12)} ${added.length} new (file now has ${existing.length})`);
    added.forEach((item) => console.log(`   + [${item.deadline}] ${item.title}`));
    if (!args.dryRun && added.length) {
      fs.writeFileSync(path.join(DATA_DIR, config.file), JSON.stringify(existing, null, 2) + "\n", "utf8");
    }
  }

  console.log(
    `\nDone. ${totalAdded} new listing(s) ${args.dryRun ? "found" : "added"} from the export. ` +
      `${notFound} slug(s) no longer exist on the site, ${noCategoryMatch} didn't match a tracked category, ` +
      `${noDeadline} had no parseable deadline.`
  );
  if (args.dryRun) console.log("Dry run — no files were written.");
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
// Rewrites the `description` of every already-saved listing that came from
// this scraper (source === "opportunitiesinfo.com") using the current
// buildOriginalDescription() templates, from the facts already stored on the
// item — no network access needed. Useful whenever the templates change, or
// (as originally written) to fix descriptions that were still built from the
// source site's own excerpt text before this generator existed.
function regenerateDescriptions(categoryKeys) {
  let updated = 0;
  for (const key of categoryKeys) {
    const config = CATEGORY_MAP[key];
    const filePath = path.join(DATA_DIR, config.file);
    if (!fs.existsSync(filePath)) continue;
    const items = JSON.parse(fs.readFileSync(filePath, "utf8"));
    let changed = false;
    for (const item of items) {
      if (item.source !== "opportunitiesinfo.com") continue;
      const next = buildOriginalDescription({
        id: item.id,
        title: item.title,
        organization: item.organization,
        country: item.country,
        level: item.level,
        funding: item.funding,
        deadline: item.deadline,
        category: key,
      });
      if (next !== item.description) {
        item.description = next;
        changed = true;
        updated += 1;
      }
    }
    if (changed) fs.writeFileSync(filePath, JSON.stringify(items, null, 2) + "\n", "utf8");
  }
  console.log(`[regenerate] Rewrote ${updated} description(s).`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const categoryKeys = args.categories && args.categories.length ? args.categories : Object.keys(CATEGORY_MAP);

  if (args.regenerateDescriptions) {
    regenerateDescriptions(categoryKeys);
    return;
  }

  const todayISO = new Date().toISOString().slice(0, 10);

  if (args.fromExport) {
    await runFromExport(args.fromExport, args, todayISO);
    return;
  }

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
      const isFixedDeadline = ISO_DATE.test(listing.deadline);
      if (!args.includeExpired && isFixedDeadline && listing.deadline < todayISO) {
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
