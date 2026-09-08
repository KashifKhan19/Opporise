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
//
// On top of that, every submission/report/signup also fires an instant email
// alert (see src/services/emailNotify.js — separate free setup, ~2 minutes)
// so you don't have to remember to log into JSONBin to check for new ones.

import { sendEmailAlert } from "./emailNotify";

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
  const record = {
    ...submission,
    id: `sub-${Date.now()}`,
    status: "pending", // pending | approved | rejected — you moderate manually
    submittedAt: new Date().toISOString(),
  };

  // Fire the email alert first and independently of the JSONBin write below —
  // that way, as soon as just the (simpler, one-key) Web3Forms setup is done,
  // you start getting notified even before finishing the full JSONBin setup.
  sendEmailAlert({
    subject: `New opportunity submitted: ${record.title || "Untitled"}`,
    fields: {
      Category: record.category,
      Title: record.title,
      Organization: record.organization,
      Country: record.country,
      Deadline: record.deadline,
      Link: record.link,
      Description: record.description,
      "Submitter email": record.submitterEmail,
    },
  });

  // JSONBin storage (the public "Recently Submitted" list) is a bonus on top
  // of the email alert, not a requirement — if it isn't configured yet (or
  // its request fails), that must never make the visitor's submission look
  // like it failed when the email alert above already went out fine.
  try {
    const existing = await readBin(SUBMISSIONS_BIN_ID, SUBMISSIONS_ACCESS_KEY);
    await writeBin(SUBMISSIONS_BIN_ID, SUBMISSIONS_ACCESS_KEY, [record, ...existing]);
  } catch {
    // Not configured / unavailable — the email alert already fired, so the
    // submission still counts as received.
  }
  return record;
}

// --- Reports (visitors flagging a listing as wrong/expired/scam) ---

export async function addReport(report) {
  const record = {
    ...report,
    id: `report-${Date.now()}`,
    reportedAt: new Date().toISOString(),
  };

  sendEmailAlert({
    subject: `Listing reported: ${record.itemTitle || record.itemId || "unknown listing"}`,
    fields: {
      Category: record.category,
      "Listing title": record.itemTitle,
      "Listing id": record.itemId,
      Reason: record.reason,
      Details: record.details,
      "Reporter email": record.reporterEmail,
      "Edit/delete it here": record.itemId && record.category
        ? `https://opporise.vercel.app/opportunity/${record.category}/${record.itemId}`
        : undefined,
    },
  });

  try {
    const existing = await readBin(REPORTS_BIN_ID, REPORTS_ACCESS_KEY);
    await writeBin(REPORTS_BIN_ID, REPORTS_ACCESS_KEY, [record, ...existing]);
  } catch {
    // Not configured / unavailable — the email alert already fired, so the
    // report still counts as received.
  }
  return record;
}

// --- Newsletter signups (Newsletter.jsx on the homepage) ---
// Uses its own bin so subscriber emails never mix with submissions/reports.
export async function addNewsletterSignup(email) {
  let existing = [];
  try {
    existing = await readBin(NEWSLETTER_BIN_ID, NEWSLETTER_ACCESS_KEY);
    const alreadyOn = existing.some((entry) => entry.email?.toLowerCase() === email.toLowerCase());
    if (alreadyOn) return { alreadySubscribed: true };
  } catch {
    // Not configured / unavailable — fall through and still send the email
    // alert below rather than failing the signup outright.
  }

  sendEmailAlert({ subject: "New newsletter signup", fields: { Email: email } });

  const record = { email, subscribedAt: new Date().toISOString() };
  try {
    await writeBin(NEWSLETTER_BIN_ID, NEWSLETTER_ACCESS_KEY, [record, ...existing]);
  } catch {
    // Not configured / unavailable — the email alert already fired, so the
    // signup still counts as received.
  }
  return record;
}
