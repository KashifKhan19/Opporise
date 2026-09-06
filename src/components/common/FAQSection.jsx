import { ChevronDown, HelpCircle } from "lucide-react";

// Plain <details>/<summary> — fully keyboard/screen-reader accessible with
// zero JS, and since this site prerenders every route (scripts/prerender.js),
// the answer text is in the static HTML for crawlers regardless of whether
// a visitor ever expands it.
export default function FAQSection({ title = "Frequently Asked Questions", items = [] }) {
  if (items.length === 0) return null;

  return (
    <div>
      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
          <HelpCircle size={20} />
        </span>
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-slate-200 bg-slate-50 open:bg-white open:shadow-sm px-5 py-4 transition-colors"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 marker:content-none">
              {item.q}
              <ChevronDown size={18} className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
