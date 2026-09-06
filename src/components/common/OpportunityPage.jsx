import { Link, useSearchParams } from "react-router-dom";
import SearchBar from "./SearchBar";
import FilterBar from "./FilterBar";
import OpportunityGrid from "./OpportunityGrid";
import AdSlot from "../ads/AdSlot";
import useOpportunities from "../../hooks/useOpportunities";
import { AD_SLOTS } from "../../config/ads";

export default function OpportunityPage({ title, description, data, children, faq }) {
  const [searchParams] = useSearchParams();
  const { search, setSearch, filter, setFilter, country, setCountry, countries, filtered } = useOpportunities(
    data,
    searchParams.get("search") || ""
  );

  return (
    <main className="bg-slate-50 min-h-screen">
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,.38),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,.35),_transparent_32%)]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold text-blue-100">
            Curated opportunities
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">{title}</h1>

          <p className="mt-4 max-w-3xl text-lg text-blue-100">{description}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        {children && <div className="mb-10">{children}</div>}

        <SearchBar value={search} onChange={setSearch} />

        <div className="mt-6">
          <FilterBar
            value={filter}
            onChange={setFilter}
            countries={countries}
            countryValue={country}
            onCountryChange={setCountry}
          />
        </div>

        <p className="mt-7 text-sm font-medium text-slate-500">
          {filtered.length} {filtered.length === 1 ? "opportunity" : "opportunities"} found
          <span className="text-slate-400"> (expired deadlines are hidden automatically)</span>
        </p>

        <AdSlot slot={AD_SLOTS.listingBanner} className="my-8" />

        <div className="mt-10">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 py-20 text-center">
              <h3 className="text-xl font-semibold text-slate-700">Nothing matches right now</h3>
              <p className="mt-2 text-slate-500">
                Try clearing a filter, or{" "}
                <Link to="/submit-opportunity" className="font-semibold text-blue-600 hover:underline">
                  submit an opportunity you know about →
                </Link>
              </p>
            </div>
          ) : (
            <OpportunityGrid data={filtered} />
          )}
        </div>
      </section>

      {faq && (
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-4xl px-6">{faq}</div>
        </section>
      )}
    </main>
  );
}
