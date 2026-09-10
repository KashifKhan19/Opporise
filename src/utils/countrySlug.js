// Shared between GovernmentJobs.jsx (builds the /government-jobs/:slug
// links) and GovernmentJobsCountry.jsx (matches the :slug param back to the
// real country string in the data) so the two can never drift apart.
export function countrySlug(country) {
  return (country || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Deliberately ISO 3166-1 alpha-2 codes, not flag emoji: Windows has long
// rendered flag-emoji sequences as plain two-letter text anyway (a real,
// still-current gap, confirmed against this project's own Windows Chrome),
// so a real country-code badge renders identically everywhere instead of
// gambling on flag support per OS/browser. Falls back to a globe icon
// (rendered by the caller) for anything not listed here, so adding a new
// country never breaks the UI while its code is still pending.
export const COUNTRY_CODES = {
  "United States": "US",
  "United Kingdom": "UK",
  Germany: "DE",
  "United Arab Emirates": "AE",
  China: "CN",
  France: "FR",
  Italy: "IT",
  Russia: "RU",
  Canada: "CA",
  Australia: "AU",
  India: "IN",
  Japan: "JP",
  "South Korea": "KR",
  Singapore: "SG",
  "New Zealand": "NZ",
  "Saudi Arabia": "SA",
};
