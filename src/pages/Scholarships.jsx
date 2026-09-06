import scholarships from "../data/scholarships.json";
import OpportunityPage from "../components/common/OpportunityPage";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("scholarships");

export default function Scholarships() {
  return (
    <>
      <SEO
        title="Fully Funded Scholarships 2026-2027"
        description="Browse verified, currently open scholarships from universities and governments worldwide — undergraduate, master's and PhD, fully and partially funded."
        path="/scholarships"
        jsonLd={buildFaqJsonLd(faqItems)}
      />
      <OpportunityPage
        title="Scholarships"
        description="Verified scholarships from around the world."
        data={scholarships}
        faq={<FAQSection title="Scholarship FAQs" items={faqItems} />}
      />
    </>
  );
}
