// Notifies IndexNow (Bing, Yandex, Seznam.cz and other participating search
// engines) about every URL on the site, so they can prioritize crawling
// them instead of waiting to discover changes on their own schedule.
//
// Run this manually after adding new listings or changing existing pages:
//   node scripts/submit-indexnow.mjs           # submit every route
//   node scripts/submit-indexnow.mjs url1 url2 # submit just specific URLs
//
// The key file (public/<key>.txt) must already be deployed and match the
// key below — IndexNow verifies ownership by fetching it before accepting
// a submission.
import { getAllRoutes } from "./routes.js";

const SITE_URL = process.env.SITE_URL || "https://opporise.vercel.app";
const HOST = new URL(SITE_URL).host;
const INDEXNOW_KEY = "02a46e325eab4fc5b7d028184214e86a";
const KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`;

const explicitUrls = process.argv.slice(2);
const urlList = explicitUrls.length > 0 ? explicitUrls : getAllRoutes().map((path) => `${SITE_URL}${path}`);

// IndexNow accepts up to 10,000 URLs per submission, so one request is
// plenty even as this site's route count grows well beyond where it is now.
const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const body = await res.text();
console.log(`[indexnow] Submitted ${urlList.length} URL(s) — HTTP ${res.status}`);
if (body) console.log(`[indexnow] Response: ${body}`);

if (res.status !== 200 && res.status !== 202) {
  console.error("[indexnow] Non-success status — see https://www.indexnow.org/documentation for response codes.");
  process.exit(1);
}
