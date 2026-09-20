import jobs from "../data/jobs.json";
import OpportunityPage from "../components/common/OpportunityPage";
import LiveJobsFeed from "../components/common/LiveJobsFeed";
import CategoryIntro from "../components/common/CategoryIntro";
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
        <CategoryIntro>
          <p>
            This page mixes two sources on purpose. The curated grid below is hand-picked — established employers and recruitment portals
            (the UN system, multilateral development banks, the Big Four professional-services firms, Microsoft's graduate program) where we've
            verified the listing links to a real, currently open posting. Underneath that, the live feed pulls directly from RemoteOK,
            Arbeitnow and Adzuna's public APIs, so it reflects whatever's actually open on the open market right now — no caching, no scraping.
          </p>
          <p>
            We don't sponsor visas, process applications, or take a cut of anyone's salary — every listing links straight to the employer's own
            posting or careers portal. If a listing points to a general careers page instead of one specific vacancy, that's usually because the
            employer updates that page faster than a static link could track; we only attach job-posting rich-result markup when we have a
            real, dated posting to back it up.
          </p>
        </CategoryIntro>
        <LiveJobsFeed mode="jobs" />
      </OpportunityPage>
    </>
  );
}
