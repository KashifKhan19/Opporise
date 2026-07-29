import jobs from "../data/jobs.json";
import OpportunityPage from "../components/common/OpportunityPage";

export default function Jobs() {
  return (
    <OpportunityPage
      title="Jobs"
      description="Graduate and entry-level jobs."
      data={jobs}
    />
  );
}