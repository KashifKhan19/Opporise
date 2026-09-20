import resources from "../data/resources.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import SEO from "../components/seo/SEO";

const guides = [
  {
    title: "Writing a Statement of Purpose",
    paragraphs: [
      "Lead with a concrete story, not a summary of your CV. Admissions committees read hundreds of statements in a season, and most of them open the same way — a broad claim about passion for the field, followed by a chronological list of achievements the reader already has in front of them on your transcript and CV. What actually gets remembered is a specific moment: a project that went wrong and taught you something, a question a professor couldn't answer that you've been chasing since, a gap you noticed in your own community that the program's specific resources could help you close.",
      "Specificity about why this program matters more than most applicants think. Naming a particular faculty member whose research you'd want to work under, a course that doesn't exist anywhere else, or a lab's specific methodology tells the reader you've actually researched the fit rather than mass-sending the same essay to twenty schools with the university name swapped. If you can't name anything program-specific, that's usually a sign you need to spend more time on the program's own website before writing the next draft.",
      "Structurally, most strong statements follow a shape: an opening scene or claim, a middle section connecting your past experience to the specific skills the program will build, and a closing that states plainly what you intend to do with the degree — not vaguely ('make an impact') but concretely enough that a stranger could picture your career five years out. Cut anything that repeats what's already visible elsewhere in your application; the statement's only job is to add context your transcript and CV can't provide on their own.",
    ],
  },
  {
    title: "Getting Strong Recommendation Letters",
    paragraphs: [
      "Ask recommenders at least 4-6 weeks before a deadline, not two. A rushed letter reads as rushed — generic phrasing, vague praise, no specific examples — and reviewers can usually tell the difference between a letter someone had time to think about and one dashed off the night before it was due.",
      "Give whoever's writing it a genuine brief, not just a request. A one-page document covering what you actually worked on together, which specific skills or moments you'd like them to speak to if they're comfortable doing so, and what the program or employer is looking for (pulled from the actual listing) makes an enormous difference to letter quality — most recommenders want to write a strong letter and simply don't have the context to make it specific without your help.",
      "Choose recommenders who can speak to recent, substantive work with you over someone senior who barely knows you. A detailed, specific letter from a supervisor who worked with you closely for six months will always outweigh a generic one from someone with an impressive title who can only offer surface-level praise. If you genuinely can't think of three people who know your work well, that's worth addressing before you're up against a deadline, not after.",
    ],
  },
  {
    title: "Budgeting for a Scholarship Application",
    paragraphs: [
      "Even a scholarship explicitly labeled \"fully funded\" can carry real costs you'll pay before any reimbursement arrives. Visa application fees, a mandatory health check, flights you book and get reimbursed for later rather than upfront, and a security deposit for housing are common gaps between when you spend money and when the scholarship actually reimburses it — plan for that lag rather than assuming funding arrives the moment you're accepted.",
      "Read the funding breakdown on the official page line by line rather than trusting the headline label. \"Fully funded\" from one provider might mean tuition, housing and a stipend; from another it might exclude flights or health insurance. The specific coverage terms are usually published in a financial-aid or funding FAQ on the awarding organization's own site, and that page — not a summary aggregator — is the one to trust for exact numbers.",
      "Build a small buffer into your own planning regardless of what a scholarship promises to cover. Currency fluctuations between when you're awarded funding and when you actually spend it, delays in a first stipend payment after arrival, and one-off costs specific to your situation (a dependent visa, specialized equipment for your field) are the kind of gaps that catch people off guard even with genuinely generous funding.",
    ],
  },
  {
    title: "Spotting a Fake or Predatory Scholarship",
    paragraphs: [
      "A genuine scholarship never asks you to pay to \"process,\" \"confirm,\" or \"unlock\" your application. Legitimate funding flows from the organization to you, never the other way around before an award is made — any request for money at the application stage, regardless of how official-looking the email or page is, is the single clearest scam signal.",
      "Check the domain, not just the name. A scholarship claiming to be from a well-known university or foundation should link to that organization's own official domain — not a free email address, a generic .info domain, or a page hosted somewhere unrelated to the institution's real website. If you're unsure, search the scholarship's exact name alongside the institution's name and compare the result against the institution's own official scholarships or financial-aid page directly.",
      "Be skeptical of urgency and guarantees. Real scholarship committees don't rush you into deciding within hours, and no legitimate program can \"guarantee\" an award before reviewing your application — competitive scholarships are, by definition, competitive. If a listing you find here or anywhere else raises any of these flags, the official link on the card is there specifically so you can verify it yourself against the source rather than take any aggregator's word for it.",
    ],
  },
];

export default function Resources() {
  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title="Student Resources & Application Guides"
        description="Free guides on writing a statement of purpose, getting strong recommendation letters, budgeting for scholarships, and avoiding scholarship scams."
        path="/resources"
      />

      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">Student Resources</h1>
        <p className="mt-4 text-slate-500 max-w-2xl">
          Practical, no-fluff guides to help you apply with confidence — and avoid common mistakes.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <div key={guide.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-lg font-bold text-slate-900">{guide.title}</h2>
              <div className="mt-3 space-y-3 text-slate-600 leading-relaxed">
                {guide.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {resources.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Recommended Tools & Resources</h2>
            <p className="text-slate-500 max-w-2xl -mt-4 mb-6">
              Real, official tools and platforms — test prep, application systems, CV builders and free courses —
              that come up again and again in strong applications.
            </p>
            <OpportunityGrid data={resources} category="resources" />
          </div>
        )}
      </div>
    </section>
  );
}
