import OpportunityPage from "../components/common/OpportunityPage";
import SEO from "../components/seo/SEO";
import { getAllOpportunities } from "../services/dataService";
import resources from "../data/resources.json";
import governmentJobs from "../data/government-jobs.json";
import pakistanJobs from "../data/pakistan-jobs.json";

export default function SearchResults() {
  // Resources (test-prep sites, CV tools, etc.), government job commissions
  // and Pakistan government jobs are kept out of
  // getAllOpportunities()/getOpportunityStats() since they're reference
  // material / a separate country-specific category rather than the general
  // deadline-bound opportunities — but they should still turn up when
  // someone searches "IELTS", "UPSC" or "BPSC", so they're merged in here
  // specifically for search.
  return (
    <>
      {/* Search results pages are intentionally not indexed — prevents thin/duplicate
          content in Google and keeps indexing focused on real category pages. */}
      <SEO title="Search Results" path="/search" noindex />
      <OpportunityPage
        title="Search opportunities"
        description="Search verified scholarships, admissions, internships, jobs, events, resources and government job commissions in one place."
        data={[...getAllOpportunities(), ...resources, ...governmentJobs, ...pakistanJobs]}
      />
    </>
  );
}
