// This project is intentionally static. These helpers make submissions and
// reports useful without pretending that a server is receiving them: the data
// is saved in the visitor's browser and can be exported as JSON.

const SUBMISSIONS_KEY = "opporise-submitted-opportunities-v1";
const REPORTS_KEY = "opporise-reports-v1";
export const OPPORTUNITIES_UPDATED_EVENT = "opporise:opportunities-updated";

export const CATEGORY_LABELS = {
  scholarships: "Scholarship",
  admissions: "Admission",
  internships: "Internship",
  jobs: "Job",
  events: "Event",
  fellowships: "Fellowship",
};

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readList(key) {
  if (!isBrowser()) return [];

  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeList(key, value) {
  if (!isBrowser()) throw new Error("Browser storage is not available.");
  window.localStorage.setItem(key, JSON.stringify(value));
}

function notify() {
  if (isBrowser()) window.dispatchEvent(new CustomEvent(OPPORTUNITIES_UPDATED_EVENT));
}

function cleanText(value) {
  return String(value || "").trim();
}

function makeId(title) {
  const slug = cleanText(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 52);
  return `community-${slug || "opportunity"}-${Date.now().toString(36)}`;
}

export function getBrowserSubmissions() {
  return readList(SUBMISSIONS_KEY);
}

export function saveOpportunitySubmission(values) {
  const category = cleanText(values.category).toLowerCase();
  const title = cleanText(values.title);
  const organization = cleanText(values.organization);
  const country = cleanText(values.country);
  const link = cleanText(values.link);

  if (!CATEGORY_LABELS[category] || !title || !organization || !country || !link) {
    throw new Error("Please complete the required opportunity details.");
  }

  const item = {
    id: makeId(title),
    category,
    title,
    organization,
    country,
    deadline: cleanText(values.deadline) || "See official website",
    link,
    description: cleanText(values.description),
    level: cleanText(values.level) || "Open to eligible applicants",
    funding: cleanText(values.funding) || "See official website",
    submitterEmail: cleanText(values.submitterEmail),
    benefits: [cleanText(values.funding) || "See official website for benefits"],
    requirements: ["Confirm eligibility and required documents on the official website."],
    documents: ["See the official application page"],
    featured: false,
    verified: false,
    communitySubmitted: true,
    createdAt: new Date().toISOString(),
  };

  const submissions = getBrowserSubmissions();
  writeList(SUBMISSIONS_KEY, [item, ...submissions]);
  notify();
  return item;
}

export function getBrowserReports() {
  return readList(REPORTS_KEY);
}

export function saveOpportunityReport(values) {
  const reason = cleanText(values.reason);
  if (!reason || !cleanText(values.opportunityId)) {
    throw new Error("Choose a reason before sending the report.");
  }

  const report = {
    id: `report-${Date.now().toString(36)}`,
    opportunityId: cleanText(values.opportunityId),
    opportunityTitle: cleanText(values.opportunityTitle),
    category: cleanText(values.category),
    reason,
    details: cleanText(values.details),
    reporterEmail: cleanText(values.reporterEmail),
    createdAt: new Date().toISOString(),
  };

  writeList(REPORTS_KEY, [report, ...getBrowserReports()]);
  return report;
}

export function downloadBrowserData(filename, data) {
  if (!isBrowser()) return;
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(objectUrl);
}

export function subscribeToBrowserOpportunityUpdates(callback) {
  if (!isBrowser()) return () => {};

  const onStorage = (event) => {
    if (event.key === SUBMISSIONS_KEY) callback();
  };

  window.addEventListener(OPPORTUNITIES_UPDATED_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(OPPORTUNITIES_UPDATED_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}
