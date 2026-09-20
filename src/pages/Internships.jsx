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
          <h2 className="text-xl font-bold text-slate-900">What to Know Before Applying to an Internship</h2>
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
          <p>
            Visa sponsorship for an international internship is decided entirely by the employer, not by us or by any general rule — larger
            multinational companies are more likely to sponsor a short-term work or training visa than a small local organization, and a fully
            remote internship sidesteps the question entirely. For a competitive program at a large organization, expect roughly 4-8 weeks from
            application to a final decision, often across one or two interview rounds; smaller organizations and rolling-basis internships can
            move in under two weeks.
          </p>
          <p>
            One pattern worth watching for regardless of how legitimate a listing looks: a real internship never asks you to pay a "placement
            fee," a "training deposit," or a charge to "confirm your seat." That's the most common internship scam structure, particularly for
            remote and study-abroad-adjacent programs — verify anything that asks for money directly with the organization's own published
            contact details, not the ones on the offer itself.
          </p>
        </CategoryIntro>
        <LiveJobsFeed mode="internships" />
      </OpportunityPage>
    </>
  );
}
