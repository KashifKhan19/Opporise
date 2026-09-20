import OpportunityPage from "../components/common/OpportunityPage";
import CategoryIntro from "../components/common/CategoryIntro";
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
      >
        <CategoryIntro>
          <p>
            A fellowship is a different commitment than a scholarship, and it's worth being clear on the distinction before you apply. A
            scholarship funds you through a defined degree program; a fellowship typically funds a period of independent research, professional
            development, or public-service work, sometimes attached to a degree and often not. Research-focused fellowships almost always weigh
            your proposal heavily; leadership and public-service fellowships weigh a personal statement and evidence of prior impact instead.
          </p>
          <p>
            Plenty of the programs listed here are explicitly built for undergraduates and early-career professionals outside academia — not
            just PhD holders — and most genuine fellowships pay a stipend or salary-equivalent rather than offering unpaid "recognition."
            Funding details are shown on every listing; treat one that asks for your time with no stated compensation as worth extra scrutiny.
          </p>
        </CategoryIntro>
      </OpportunityPage>
    </>
  );
}
