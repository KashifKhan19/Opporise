import internships from "../data/internships.json";
import OpportunityPage from "../components/common/OpportunityPage";

export default function Internships() {
  return (
    <OpportunityPage
      title="Internships"
      description="Paid internships for students."
      data={internships}
    />
  );
}