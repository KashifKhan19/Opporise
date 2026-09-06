import internships from "../data/internships.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("internships");

export default function Internships() {
  return (
    <>
      <SEO
        title="Internships for Students & Graduates"
        description="Live and curated internships from companies and organizations worldwide, updated automatically with real, currently open listings."
        path="/internships"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <OpportunityPage
        title="Internships"
        description="Paid internships for students — curated, verified listings."
        data={internships}
        faq={<FAQSection title="Internship FAQs" items={faqItems} />}
      >
        <LiveJobsFeed mode="internships" />
      </OpportunityPage>
    </>
  );
}
