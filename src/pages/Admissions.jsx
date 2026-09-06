import { Link, useSearchParams } from "react-router-dom";
import admissionsData from "../data/admissions.json";
import OpportunityGrid from "../components/common/OpportunityGrid";
import SearchBar from "../components/common/SearchBar";
import FilterBar from "../components/common/FilterBar";
import UniversityFinder from "../components/common/UniversityFinder";
import FAQSection from "../components/common/FAQSection";
import SEO from "../components/seo/SEO";
import useOpportunities from "../hooks/useOpportunities";
import { getCategoryFaq, buildFaqJsonLd } from "../data/faq";

const faqItems = getCategoryFaq("admissions");

export default function Admissions() {
  const [searchParams] = useSearchParams();
  const { search, setSearch, filter, setFilter, country, setCountry, countries, filtered } = useOpportunities(
    admissionsData,
    searchParams.get("search") || ""
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <SEO
        title="University Admissions Worldwide"
        description="Open university admissions and degree intakes worldwide — bachelor's, master's and PhD programs with verified, currently open deadlines."
        path="/admissions"
        jsonLd={buildFaqJsonLd(faqItems)}
      />

      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">University Admissions</h1>
        <p className="text-slate-600">Find open admissions and degree intakes globally.</p>
      </div>

      <UniversityFinder />

      <div className="mt-10">
        <SearchBar value={search} onChange={setSearch} />
        <div className="mt-6">
          <FilterBar value={filter} onChange={setFilter} countries={countries} countryValue={country} onCountryChange={setCountry} />
        </div>
        <p className="mt-7 text-sm font-medium text-slate-500">
          {filtered.length} {filtered.length === 1 ? "opportunity" : "opportunities"} found
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <h3 className="text-xl font-semibold text-slate-700">No open admissions match right now</h3>
          <p className="mt-2 text-slate-500">
            Check back soon, or{" "}
            <Link to="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
              submit one you know about
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="mt-8">
          <OpportunityGrid data={filtered} category="admissions" />
        </div>
      )}

      <div className="mt-16 border-t border-slate-200 pt-12">
        <FAQSection title="Admissions FAQs" items={faqItems} />
      </div>
    </div>
  );
}
