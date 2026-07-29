import admissionsData from "../data/admissions.json";
import OpportunityCard from "../components/cards/OpportunityCard";
import UniversityFinder from "../components/common/UniversityFinder";

export default function Admissions() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">University Admissions</h1>
        <p className="text-slate-600">Find open admissions and degree intakes globally.</p>
      </div>

      {/* Dynamic University Search Widget */}
      <UniversityFinder />

      {/* Admissions Opportunities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {admissionsData.map((item) => (
          <OpportunityCard key={item.id} {...item} category="admissions" />
        ))}
      </div>
    </div>
  );
}