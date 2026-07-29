import { Search } from "lucide-react";

export default function SearchBar({
  value,
  onChange,
}) {
  return (
    <div className="relative w-full">

      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={20}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search opportunities..."
        className="w-full rounded-xl border py-4 pl-12 pr-4 shadow-sm outline-none focus:border-blue-500"
      />

    </div>
  );
}