import governmentJobs from "../data/government-jobs.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("government-jobs");

export default function GovernmentJobs() {
  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title="Government Job Commissions Worldwide"
        description="Official national and provincial public service commissions — the international equivalents of Pakistan's FPSC and BPSC — for the USA, UK, Germany, UAE, China and more."
        path="/government-jobs"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">Government Job Commissions</h1>
        <p className="mt-4 text-slate-500 max-w-2xl">
          Every country recruits civil servants through an official public service commission or
          authority — like Pakistan's FPSC (federal) and BPSC/PPSC/SPSC (provincial). Here's the
          verified, official recruitment body for each country, with a direct link to where vacancies
          are actually posted.
        </p>

        <div className="mt-12">
          <OpportunityGrid data={governmentJobs} category="government-jobs" />
        </div>

        <div className="mt-16">
          <FAQSection title="Government Job Commission FAQs" items={faqItems} />
        </div>
      </div>
    </section>
  );
}
