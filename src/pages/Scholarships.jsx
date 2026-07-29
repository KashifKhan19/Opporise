import scholarships from "../data/scholarships.json";
import OpportunityPage from "../components/common/OpportunityPage";

export default function Scholarships() {
  return (
    <OpportunityPage
      title="Scholarships"
      description="Verified scholarships from around the world."
      data={scholarships}
    />
  );
}