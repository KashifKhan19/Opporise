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
          <h2 className="text-xl font-bold text-slate-900">How This Page Is Put Together</h2>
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
          <p>
            "Entry-level" means different things at different employers, which is why the level shown on each card is worth reading rather than
            assumed. Large multilateral organizations (the UN, World Bank, regional development banks) often use "entry-level" to mean a
            competitive, exam-gated track like the UN's Young Professionals Programme rather than an open application — while a Big Four firm's
            graduate scheme or a startup's junior role is typically a direct, CV-and-interview process with no separate exam. Checking which
            model a given listing uses before you invest time in an application avoids wasted effort on the wrong kind of preparation.
          </p>
          <p>
            "Ongoing" as a deadline is common among the live-feed listings and isn't a red flag — it means the employer accepts applications
            continuously rather than closing a fixed intake, which is standard for rolling recruitment and smaller companies. Roles like this
            are frequently filled as soon as a strong candidate appears, so treat "Ongoing" as a reason to apply promptly, not a reason to wait.
          </p>
        </CategoryIntro>
        <LiveJobsFeed mode="jobs" />
      </OpportunityPage>
    </>
  );
}
