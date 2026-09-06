import jobs from "../data/jobs.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("jobs");

export default function Jobs() {
  return (
    <>
      <SEO
        title="Graduate & Entry-Level Jobs"
        description="Live and curated graduate and entry-level job openings worldwide, including remote roles, with real salary ranges and open deadlines."
        path="/jobs"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <OpportunityPage
        title="Jobs"
        description="Graduate and entry-level jobs — curated, verified listings."
        data={jobs}
        faq={<FAQSection title="Jobs FAQs" items={faqItems} />}
      >
        <LiveJobsFeed mode="jobs" />
      </OpportunityPage>
    </>
  );
}
