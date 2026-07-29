import OpportunityPage from "../components/common/OpportunityPage";
import { getAllOpportunities } from "../services/dataService";

export default function SearchResults() {
  return (
    <OpportunityPage
      title="Search opportunities"
      description="Search verified scholarships, admissions, internships, jobs and events in one place."
      data={getAllOpportunities()}
    />
  );
}
