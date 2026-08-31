import { Link } from "react-router-dom";
import admissionsData from "../data/admissions.json";
import OpportunityCard from "../components/cards/OpportunityCard";
import UniversityFinder from "../components/common/UniversityFinder";
import SEO from "../components/seo/SEO";
import { filterActive, sortByDeadline } from "../utils/dateUtils";

export default function Admissions() {
  const activeAdmissions = sortByDeadline(filterActive(admissionsData));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <SEO
        title="University Admissions Worldwide"
        description="Open university admissions and degree intakes worldwide — bachelor's, master's and PhD programs with verified, currently open deadlines."
        path="/admissions"
      />

      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">University Admissions</h1>
        <p className="text-slate-600">Find open admissions and degree intakes globally.</p>
      </div>

      {/* Dynamic University Search Widget */}
      <UniversityFinder />

      {/* Admissions Opportunities Grid */}
      {activeAdmissions.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 py-16 text-center">
          <h3 className="text-xl font-semibold text-slate-700">No open admissions listed right now</h3>
          <p className="mt-2 text-slate-500">
            Check back soon, or{" "}
            <Link to="/submit-opportunity" className="text-blue-600 font-semibold hover:underline">
              submit one you know about
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {activeAdmissions.map((item) => (
            <OpportunityCard key={item.id} {...item} category="admissions" />
          ))}
        </div>
      )}
    </div>
  );
}
