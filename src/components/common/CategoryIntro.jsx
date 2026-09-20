// Original, category-specific editorial text shown above the listing grid.
// The grid itself is templated by nature (same card layout, swapped data),
// so this gives every category page real, human-written substance near the
// top — the kind of content a directory site needs beyond its own listings
// to read as more than a thin wrapper around a JSON file.
export default function CategoryIntro({ children }) {
  return <div className="mb-10 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 leading-relaxed text-slate-600 sm:p-8">{children}</div>;
}
