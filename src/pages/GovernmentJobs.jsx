import { Link } from "react-router-dom";
import { ArrowUpRight, Globe2 } from "lucide-react";
import governmentJobs from "../data/government-jobs.json";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";
import { countrySlug, COUNTRY_CODES } from "../utils/countrySlug";

const faqItems = getCategoryFaq("government-jobs");

// Grouped by country (alphabetically) rather than a flat card grid — as more
// commissions/vacancies get added per country over time, they'll collect
// under the same country page instead of cluttering this top-level list.
function groupByCountry(items) {
  const byCountry = new Map();
  for (const item of items) {
    const key = item.country || "Other";
    if (!byCountry.has(key)) byCountry.set(key, []);
    byCountry.get(key).push(item);
  }
  return [...byCountry.entries()]
    .map(([country, entries]) => ({ country, slug: countrySlug(country), entries }))
    .sort((a, b) => a.country.localeCompare(b.country));
}

export default function GovernmentJobs() {
  const countries = groupByCountry(governmentJobs);
  const totalCommissions = governmentJobs.length;

  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title="Government Job Commissions Worldwide — Complete List by Country"
        description="The complete list of national and provincial public service commissions worldwide — the international equivalents of Pakistan's FPSC and BPSC — for the USA, UK, Germany, UAE, China, India and more."
        path="/government-jobs"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <div className="mx-auto max-w-7xl px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900">
          Government Job Commissions Worldwide: The Complete List by Country
        </h1>

        <div className="mt-6 max-w-3xl space-y-4 text-slate-600 leading-relaxed">
          <p>
            Almost every country recruits its civil servants through an official public service
            commission rather than a normal job board — a dedicated government body that runs the
            exams, interviews and merit lists for public-sector hiring. In Pakistan this is the{" "}
            <strong>Federal Public Service Commission (FPSC)</strong> at the national level, with{" "}
            <strong>BPSC, PPSC, SPSC and KPPSC</strong> running the equivalent process for Balochistan,
            Punjab, Sindh and Khyber Pakhtunkhwa provincially. Almost every other country has a direct
            equivalent — the USA's Office of Personnel Management, the UK's Civil Service Commission,
            India's UPSC, and so on — but there's rarely one place that lists them all side by side.
          </p>
          <p>
            This page is that list: {totalCommissions}+ verified national and provincial commissions
            across {countries.length} countries, each linking straight to the official recruitment
            body — never a third-party aggregator, never a scraped copy. Pick a country below for its
            full detail, or scan the quick-reference table for the commission name and official link
            at a glance.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3">Country</th>
                <th className="px-5 py-3">Official Commission / Body</th>
                <th className="px-5 py-3 text-right">Link</th>
              </tr>
            </thead>
            <tbody>
              {countries.map(({ country, slug, entries }) => (
                <tr key={country} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                  <td className="px-5 py-3 font-semibold text-slate-900">{country}</td>
                  <td className="px-5 py-3 text-slate-600">
                    {entries.length === 1
                      ? entries[0].organization
                      : `${entries.length} commissions`}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <Link to={`/government-jobs/${slug}`} className="font-semibold text-blue-600 hover:underline">
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-16 text-2xl font-bold text-slate-900">Browse by Country</h2>
        <p className="mt-2 text-slate-500 max-w-2xl">
          Full detail for each commission — eligibility, benefits and required documents — with a
          direct link to the official portal.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map(({ country, slug, entries }) => (
            <Link
              key={country}
              to={`/government-jobs/${slug}`}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-base font-bold tracking-wide text-blue-700">
                {COUNTRY_CODES[country] || <Globe2 size={22} />}
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{country}</h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  {entries.length} {entries.length === 1 ? "commission" : "commissions"}
                </p>
              </div>
              <ArrowUpRight className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-500" size={20} />
            </Link>
          ))}
        </div>

        <div className="mt-16">
          <FAQSection title="Government Job Commission FAQs" items={faqItems} />
        </div>
      </div>
    </section>
  );
}
