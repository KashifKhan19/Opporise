import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Globe2 } from "lucide-react";
import governmentJobs from "../data/government-jobs.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import SEO from "../components/seo/SEO";
import NotFound from "./NotFound";
import { countrySlug, COUNTRY_CODES } from "../utils/countrySlug";

export default function GovernmentJobsCountry() {
  const { countrySlug: slug } = useParams();
  const entries = governmentJobs.filter((item) => countrySlug(item.country) === slug);

  if (entries.length === 0) {
    // NotFound renders its own <SEO noindex> — don't double up on this one.
    return <NotFound />;
  }

  const country = entries[0].country;

  return (
    <section className="py-24 min-h-screen bg-slate-50">
      <SEO
        title={`Government Jobs in ${country}`}
        description={`Official government job recruitment commissions and public service portals for ${country} — verified, with direct links to where vacancies are actually posted.`}
        path={`/government-jobs/${slug}`}
      />

      <div className="mx-auto max-w-7xl px-6">
        <Link to="/government-jobs" className="flex w-fit items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 mb-6 transition">
          <ArrowLeft size={16} /> Back to Government Jobs
        </Link>

        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-base font-bold tracking-wide text-blue-700 shadow-sm">
            {COUNTRY_CODES[country] || <Globe2 size={22} />}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">Government Jobs in {country}</h1>
        </div>

        <p className="mt-4 text-slate-500 max-w-2xl">
          Verified official recruitment {entries.length === 1 ? "commission" : "commissions"} for {country} —
          direct links to where vacancies are actually posted, no scraped or unofficial sources.
        </p>

        <div className="mt-12">
          <OpportunityGrid data={entries} category="government-jobs" />
        </div>
      </div>
    </section>
  );
}
