import OpportunityPage from "../components/common/OpportunityPage";
import SEO from "../components/seo/SEO";
import { getAllOpportunities } from "../services/dataService";

export default function SearchResults() {
  return (
    <>
      {/* Search results pages are intentionally not indexed — prevents thin/duplicate
          content in Google and keeps indexing focused on real category pages. */}
      <SEO title="Search Results" path="/search" noindex />
      <OpportunityPage
        title="Search opportunities"
        description="Search verified scholarships, admissions, internships, jobs and events in one place."
        data={getAllOpportunities()}
      />
    </>
  );
}
