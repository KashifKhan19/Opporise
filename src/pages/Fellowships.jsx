import OpportunityPage from "../components/common/OpportunityPage";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import useOpportunityData from "../hooks/useOpportunityData";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("fellowships");

export default function Fellowships() {
  const fellowships = useOpportunityData("fellowships");

  return (
    <>
      <SEO
        title="Global Fellowships & Research Programmes"
        description="Official leadership, research and professional fellowships for students and early-career professionals worldwide."
        path="/fellowships"
        jsonLd={buildFaqJsonLd(faqItems)}
      />
      <OpportunityPage
        title="Fellowships & Research"
        description="Leadership, research and professional fellowship programmes from official providers."
        data={fellowships}
        faq={<FAQSection title="Fellowship FAQs" items={faqItems} />}
      />
    </>
  );
}
