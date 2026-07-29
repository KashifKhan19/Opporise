import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import OpportunityGrid from "../common/OpportunityGrid";

export default function LatestSection({
  title,
  description,
  data,
  link,
}) {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
              Latest Updates
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              {title}
            </h2>

            <p className="mt-3 max-w-2xl text-lg text-slate-600">
              {description}
            </p>

          </div>

          <Link
            to={link}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            View All
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Cards */}
        <OpportunityGrid data={data} />

      </div>
    </section>
  );
}