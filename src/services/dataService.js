import scholarships from "../data/scholarships.json";
import admissions from "../data/admissions.json";
import internships from "../data/internships.json";
import jobs from "../data/jobs.json";
import events from "../data/events.json";
import fellowships from "../data/fellowships.json";
import { getBrowserSubmissions } from "./browserStorage";

const catalogue = {
  scholarships,
  admissions,
  internships,
  jobs,
  events,
  fellowships,
};

export const getOpportunities = (category) => {
  const key = String(category || "").toLowerCase();
  const published = catalogue[key] || [];
  const communityListings = getBrowserSubmissions().filter((item) => item.category === key);
  return [...communityListings, ...published];
};

export const getScholarships = () => getOpportunities("scholarships");
export const getAdmissions = () => getOpportunities("admissions");
export const getInternships = () => getOpportunities("internships");
export const getJobs = () => getOpportunities("jobs");
export const getEvents = () => getOpportunities("events");
export const getFellowships = () => getOpportunities("fellowships");

export const getOpportunity = (category, id) =>
  getOpportunities(category).find((item) => String(item.id) === String(id));

export const getAllOpportunities = () => [
  ...getScholarships(),
  ...getAdmissions(),
  ...getInternships(),
  ...getJobs(),
  ...getEvents(),
  ...getFellowships(),
];

// Real counts computed from the live catalogue — used for homepage stats so
// they never drift from what's actually in src/data/*.json (and grow on
// their own as scripts/fetch-opportunities.js adds new listings).
export const getOpportunityStats = () => {
  const all = getAllOpportunities();
  const countries = new Set(all.map((item) => item.country).filter(Boolean));
  return {
    total: all.length,
    scholarships: getScholarships().length,
    internships: getInternships().length,
    countries: countries.size,
  };
};
