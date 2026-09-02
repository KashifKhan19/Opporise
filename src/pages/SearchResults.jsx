import OpportunityPage from "../components/common/OpportunityPage";
import SEO from "../components/seo/SEO";
import { getAllOpportunities } from "../services/dataService";
import resources from "../data/resources.json";

export default function SearchResults() {
  // Resources (test-prep sites, CV tools, etc.) are kept out of
  // getAllOpportunities()/getOpportunityStats() since they're reference
  // material rather than deadline-bound opportunities — but they should
  // still turn up when someone searches "IELTS" or "Common App", so they're
  // merged in here specifically for search.
  return (
    <>
      {/* Search results pages are intentionally not indexed — prevents thin/duplicate
          content in Google and keeps indexing focused on real category pages. */}
      <SEO title="Search Results" path="/search" noindex />
      <OpportunityPage
        title="Search opportunities"
        description="Search verified scholarships, admissions, internships, jobs, events and resources in one place."
        data={[...getAllOpportunities(), ...resources]}
      />
    </>
  );
}
