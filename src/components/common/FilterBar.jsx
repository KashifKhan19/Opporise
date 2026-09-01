const filters = ["All", "Fully Funded", "Paid", "Bachelor's", "Master's", "PhD"];

export default function FilterBar({ value, onChange, countries = [], countryValue, onCountryChange }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-2" aria-label="Filter opportunities">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => onChange(filter)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
              value === filter
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-700"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {countries.length > 0 && (
        <select
          value={countryValue}
          onChange={(e) => onCountryChange(e.target.value)}
          aria-label="Filter by country"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
