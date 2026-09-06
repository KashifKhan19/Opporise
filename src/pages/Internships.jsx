import internships from "../data/internships.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import SEO from "../components/seo/SEO";

export default function Internships() {
  return (
    <>
      <SEO
        title="Internships for Students & Graduates"
        description="Live and curated internships from companies and organizations worldwide, updated automatically with real, currently open listings."
        path="/internships"
      />

      <OpportunityPage
        title="Internships"
        description="Paid internships for students — curated, verified listings."
        data={internships}
      >
        <LiveJobsFeed mode="internships" />
      </OpportunityPage>
    </>
  );
}
