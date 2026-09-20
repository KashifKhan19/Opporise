import internships from "../data/internships.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import CategoryIntro from "../components/common/CategoryIntro";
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
        <CategoryIntro>
          <p>
            Internships don't require prior full-time work experience by design — what actually moves the needle in most applications is
            relevant coursework, a personal project, or a portfolio, not a job history you haven't had the chance to build yet. The curated
            listings below are ones we've individually verified against an official source; the live feed underneath pulls current openings
            directly from RemoteOK and Arbeitnow's public APIs so you're seeing what's actually open right now, not a cached snapshot.
          </p>
          <p>
            Pay varies a lot by sector — corporate and larger-NGO internships are commonly paid, while research and public-sector placements
            (UN agencies, some university labs) are more often unpaid or stipend-only — and we show it explicitly wherever the posting states
            it. If nothing's shown, the official link is the place to confirm before you apply.
          </p>
        </CategoryIntro>
        <LiveJobsFeed mode="internships" />
      </OpportunityPage>
    </>
  );
}
