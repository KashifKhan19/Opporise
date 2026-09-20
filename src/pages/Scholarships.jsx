import scholarships from "../data/scholarships.json";
import OpportunityPage from "../components/common/OpportunityPage";
import CategoryIntro from "../components/common/CategoryIntro";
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
      >
        <CategoryIntro>
          <p>
            Scholarships listed here fall into two broad types, and it's worth knowing which one you're looking at before you apply. Government
            and foundation programs — Chevening, Fulbright, DAAD, the Commonwealth Scholarships — run their own independent selection process,
            often in parallel with (not instead of) a separate university application. University-specific scholarships are awarded directly by
            the institution, usually as part of or an add-on to your admission application there.
          </p>
          <p>
            Every card below shows the funding type — fully funded covers tuition and living costs, partially funded usually covers tuition
            alone — plus the eligible degree level and a real, currently open deadline, so you can filter down before investing time in an
            application. Every listing links straight to the awarding organization's own page; we don't process applications or take a cut of
            any award ourselves.
          </p>
        </CategoryIntro>
      </OpportunityPage>
    </>
  );
}
