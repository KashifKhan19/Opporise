import scholarships from "../data/scholarships.json";
import admissions from "../data/admissions.json";
import internships from "../data/internships.json";
import jobs from "../data/jobs.json";
import events from "../data/events.json";

export const getScholarships = () => scholarships;

export const getAdmissions = () => admissions;

export const getInternships = () => internships;

export const getJobs = () => jobs;

export const getEvents = () => events;

export const getAllOpportunities = () => [
  ...scholarships,
  ...admissions,
  ...internships,
  ...jobs,
  ...events,
];