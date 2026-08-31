import jobs from "../data/jobs.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import SEO from "../components/seo/SEO";

export default function Jobs() {
  return (
    <>
      <SEO
        title="Graduate & Entry-Level Jobs"
        description="Live and curated graduate and entry-level job openings worldwide, including remote roles, with real salary ranges and open deadlines."
        path="/jobs"
      />

      <div className="max-w-7xl mx-auto px-6 pt-10">
        <LiveJobsFeed mode="jobs" />
      </div>

      <OpportunityPage
        title="Jobs"
        description="Graduate and entry-level jobs — curated, verified listings."
        data={jobs}
      />
    </>
  );
}
