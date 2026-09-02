import resources from "../data/resources.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import SEO from "../components/seo/SEO";

const guides = [
  {
    title: "Writing a Statement of Purpose",
    body: "Lead with a concrete story, not a summary of your CV. Admissions committees read hundreds of SOPs — specificity about why this program, this supervisor, this country is what makes yours memorable.",
  },
  {
    title: "Getting Strong Recommendation Letters",
    body: "Ask recommenders at least 4-6 weeks before a deadline, and give them a one-page brief covering what you worked on together and what the program is looking for.",
  },
  {
    title: "Budgeting for a Scholarship Application",
    body: "Even 'fully funded' scholarships can have hidden costs — visa fees, flights before reimbursement, or a security deposit. Check the funding breakdown before you commit.",
  },
  {
    title: "Spotting a Fake or Predatory Scholarship",
    body: "Legitimate scholarships never ask for payment to 'process' your application, and official domains match the university or government body offering them.",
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
            <div key={guide.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">{guide.title}</h2>
              <p className="mt-2 text-slate-600 leading-relaxed">{guide.body}</p>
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
