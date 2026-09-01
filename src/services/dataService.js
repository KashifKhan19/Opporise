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
