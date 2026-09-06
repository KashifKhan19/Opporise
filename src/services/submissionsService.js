// Lightweight free "database" for user-submitted opportunities and reports,
// using JSONBin.io (free tier: https://jsonbin.io). No backend server needed —
// this runs entirely from the browser, which is why the setup below uses a
// read/write key SCOPED to one bin only, not your account's master key.
//
// SETUP (5 minutes, free):
// 1. Create a free account at https://jsonbin.io
// 2. Create three bins (Create Bin), each starting value `[]`: submissions,
//    reports, and newsletter signups.
// 3. For each bin, go to its settings and generate an "Access Key" scoped to
//    read+write on ONLY that bin (not your master key — master keys must
//    never go in frontend code, since anyone can view this file in the
//    browser).
// 4. Paste the bin IDs and access keys below.
//
// Until these are filled in, the Submit Opportunity form, the "Report a
// problem" button, and the homepage Newsletter box all fail gracefully
// (they show their own error state instead of pretending to succeed).

const SUBMISSIONS_BIN_ID = "YOUR_SUBMISSIONS_BIN_ID";
const SUBMISSIONS_ACCESS_KEY = "YOUR_SUBMISSIONS_ACCESS_KEY";

const REPORTS_BIN_ID = "YOUR_REPORTS_BIN_ID";
const REPORTS_ACCESS_KEY = "YOUR_REPORTS_ACCESS_KEY";

const NEWSLETTER_BIN_ID = "YOUR_NEWSLETTER_BIN_ID";
const NEWSLETTER_ACCESS_KEY = "YOUR_NEWSLETTER_ACCESS_KEY";

const BASE_URL = "https://api.jsonbin.io/v3/b";

async function readBin(binId, accessKey) {
  const res = await fetch(`${BASE_URL}/${binId}/latest`, {
    headers: { "X-Access-Key": accessKey },
  });
  if (!res.ok) throw new Error("Failed to read bin");
  const json = await res.json();
  return Array.isArray(json.record) ? json.record : [];
}

async function writeBin(binId, accessKey, records) {
  const res = await fetch(`${BASE_URL}/${binId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Access-Key": accessKey,
    },
    body: JSON.stringify(records),
  });
  if (!res.ok) throw new Error("Failed to write bin");
  return res.json();
}

// --- Submissions (new opportunities suggested by visitors) ---

export async function getSubmissions() {
  return readBin(SUBMISSIONS_BIN_ID, SUBMISSIONS_ACCESS_KEY);
}

export async function addSubmission(submission) {
  const existing = await readBin(SUBMISSIONS_BIN_ID, SUBMISSIONS_ACCESS_KEY);
  const record = {
    ...submission,
    id: `sub-${Date.now()}`,
    status: "pending", // pending | approved | rejected — you moderate manually
    submittedAt: new Date().toISOString(),
  };
  await writeBin(SUBMISSIONS_BIN_ID, SUBMISSIONS_ACCESS_KEY, [record, ...existing]);
  return record;
}

// --- Reports (visitors flagging a listing as wrong/expired/scam) ---

export async function addReport(report) {
  const existing = await readBin(REPORTS_BIN_ID, REPORTS_ACCESS_KEY);
  const record = {
    ...report,
    id: `report-${Date.now()}`,
    reportedAt: new Date().toISOString(),
  };
  await writeBin(REPORTS_BIN_ID, REPORTS_ACCESS_KEY, [record, ...existing]);
  return record;
}

// --- Newsletter signups (Newsletter.jsx on the homepage) ---
// Uses its own bin so subscriber emails never mix with submissions/reports.
export async function addNewsletterSignup(email) {
  const existing = await readBin(NEWSLETTER_BIN_ID, NEWSLETTER_ACCESS_KEY);
  const alreadyOn = existing.some((entry) => entry.email?.toLowerCase() === email.toLowerCase());
  if (alreadyOn) return { alreadySubscribed: true };

  const record = { email, subscribedAt: new Date().toISOString() };
  await writeBin(NEWSLETTER_BIN_ID, NEWSLETTER_ACCESS_KEY, [record, ...existing]);
  return record;
}
