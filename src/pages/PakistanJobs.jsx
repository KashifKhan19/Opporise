import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import pakistanJobs from "../data/pakistan-jobs.json";
import CategoryIntro from "../components/common/CategoryIntro";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";
import { slugify } from "../utils/slugify";
import { orgBadge } from "../utils/orgBadge";

const faqItems = getCategoryFaq("pakistan-jobs");

// Grouped by hiring organization (BPSC now; PPSC, SPSC, FPSC, KPPSC and
// individual departments like Pakistan Railways as they're added) rather
// than a flat grid — same reasoning as Government Jobs' country grouping,
// just keyed by organization since this category is single-country.
function groupByOrganization(items) {
  const byOrg = new Map();
  for (const item of items) {
    const key = item.organization || "Other";
    if (!byOrg.has(key)) byOrg.set(key, []);
    byOrg.get(key).push(item);
  }
  return [...byOrg.entries()]
    .map(([organization, entries]) => ({ organization, slug: slugify(organization), entries }))
    .sort((a, b) => a.organization.localeCompare(b.organization));
}

export default function PakistanJobs() {
  const organizations = groupByOrganization(pakistanJobs);

  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title="Pakistan Government Jobs — BPSC, PPSC & More"
        description="Official Pakistani government job vacancies from public service commissions and departments — BPSC now, with PPSC, SPSC, FPSC and more added over time. Verified, with real closing dates."
        path="/pakistan-jobs"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">Pakistan Government Jobs</h1>
        <p className="mt-4 text-slate-500 max-w-2xl">
          Verified vacancies from Pakistani public service commissions and government departments —
          each with a real closing date pulled from the official advertisement. Pick an organization
          below to see its current open posts.
        </p>

        <div className="mt-10">
          <CategoryIntro>
            <h2 className="text-xl font-bold text-slate-900">How Pakistan's Public Service Commissions Work</h2>
            <p>
              Pakistan's government recruitment runs through a two-tier structure: FPSC (the Federal Public Service Commission) hires for
              federal ministries and departments, while BPSC (Balochistan), PPSC (Punjab), SPSC (Sindh) and KPPSC (Khyber Pakhtunkhwa) each
              recruit separately for their own provincial government. A vacancy advertised by one commission doesn't apply to jobs in another
              province or at the federal level — the organization shown on each listing here tells you exactly which one issued it.
            </p>
            <p>
              Almost every post requires a domicile certificate matching the zone or district you're applying under, since provincial
              commissions allocate vacancies by zone under each province's own recruitment policy. Most posts also require both a written
              screening test and an interview, though a minority of specialist or senior posts — particularly ones reserved for already-serving
              or retired officers being absorbed into a new cadre — are sometimes filled by interview alone. The "mode of test" detail in each
              official advertisement is the definitive source on which path a given post follows.
            </p>
            <p>
              Application fees are typically paid through the commission's own online banking channels — 1Link, mobile banking apps like
              JazzCash or Easypaisa, or over-the-counter at a member bank — tied to a PSID generated on that commission's own website. A
              departmental posting advertised outside a commission sometimes uses a bank draft or postal order instead. Whatever method a
              specific advertisement states is the one to follow; there's no single universal payment process across all of Pakistan's
              commissions.
            </p>
            <p>
              Closing dates in Pakistani government recruitment are treated strictly — postal delays are not grounds for a late submission,
              and applications received after the advertised closing date are not accepted under any circumstances. If you miss one cycle,
              similar posts are typically re-advertised in a future consolidated advertisement, so a listing marked "Deadline passed" here is
              worth checking back on rather than writing off permanently.
            </p>
          </CategoryIntro>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {organizations.map(({ organization, slug, entries }) => (
            <Link
              key={organization}
              to={`/pakistan-jobs/${slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-green-50 text-sm font-bold tracking-wide text-green-700">
                {orgBadge(organization)}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-slate-900 group-hover:text-green-700 transition-colors line-clamp-2">{organization}</h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  {entries.length} open {entries.length === 1 ? "post" : "posts"}
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-600" size={20} />
            </Link>
          ))}
        </div>

        <div className="mt-16">
          <FAQSection title="Pakistan Government Jobs FAQs" items={faqItems} />
        </div>
      </div>
    </section>
  );
}
