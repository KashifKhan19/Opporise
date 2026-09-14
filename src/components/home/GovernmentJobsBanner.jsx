import { Link } from "react-router-dom";
import { Landmark, ArrowRight } from "lucide-react";
import governmentJobs from "../../data/government-jobs.json";

// A standalone, visually distinct callout (not just another card in
// CategorySection) specifically for the Government Jobs pillar page —
// deliberately placed high on the homepage, since right now the homepage is
// the only page Google has indexed. A prominent internal link from it both
// gives real visitors a reason to click through and gives Google's crawler
// a strong, keyword-rich path to discover this page sooner.
export default function GovernmentJobsBanner() {
  const countries = new Set(governmentJobs.map((item) => item.country)).size;

  return (
    <section className="bg-white py-4">
      <div className="mx-auto max-w-7xl px-6">
        <Link
          to="/government-jobs"
          className="group flex flex-col items-start gap-5 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-blue-50 p-6 transition hover:border-indigo-200 hover:shadow-lg sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Landmark size={22} />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Government Job Commissions Worldwide: The Complete List by Country
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {countries}+ countries' national and provincial public service commissions — the
                international equivalents of Pakistan's FPSC and BPSC — verified, with official links.
              </p>
            </div>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition group-hover:bg-indigo-700 sm:self-auto">
            View the full list
            <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </section>
  );
}
