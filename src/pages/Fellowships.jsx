import OpportunityPage from "../components/common/OpportunityPage";
import SEO from "../components/seo/SEO";
import useOpportunityData from "../hooks/useOpportunityData";

export default function Fellowships() {
  const fellowships = useOpportunityData("fellowships");

  return (
    <>
      <SEO title="Global Fellowships & Research Programmes" description="Official leadership, research and professional fellowships for students and early-career professionals worldwide." path="/fellowships" />
      <OpportunityPage title="Fellowships & Research" description="Leadership, research and professional fellowship programmes from official providers." data={fellowships} />
    </>
  );
}
