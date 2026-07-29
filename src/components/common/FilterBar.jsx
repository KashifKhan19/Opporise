const filters = ["All", "Fully Funded", "Paid", "Bachelor's", "Master's", "PhD"];

export default function FilterBar({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Filter opportunities">
      {filters.map((filter) => (
        <button key={filter} type="button" onClick={() => onChange(filter)} className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${value === filter ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"}`}>
          {filter}
        </button>
      ))}
    </div>
  );
}
