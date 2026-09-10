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
          authority — like Pakistan's FPSC (federal) and BPSC/PPSC/SPSC (provincial). Pick a country
          below to see its verified, official recruitment body and where vacancies are actually posted.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
