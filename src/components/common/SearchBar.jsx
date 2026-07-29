import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm transition focus-within:border-blue-300 focus-within:ring-4 focus-within:ring-blue-100">

      <div className="flex items-center gap-4 px-6 py-5">

        <Search className="text-slate-400" />

        <input
          className="w-full outline-none"
          placeholder="Search opportunities..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />

      </div>

    </div>
  );
}
