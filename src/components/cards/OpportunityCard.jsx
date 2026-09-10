import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Globe,
  GraduationCap,
  Building2,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import { getDeadlineStatus } from "../../utils/dateUtils";

const DEFAULT_THUMBNAIL =
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000";

export default function OpportunityCard({
  id,
  title,
  organization,
  country,
  deadline,
  funding,
  salary,
  level,
  category = "scholarships",
  featured,
  thumbnail,
}) {
  const [imgSrc, setImgSrc] = useState(thumbnail || DEFAULT_THUMBNAIL);

  const catSlug = (category || "scholarships").toLowerCase().trim();
  const detailUrl = `/opportunity/${catSlug}/${id}`;
  const status = getDeadlineStatus(deadline);

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        status.expired ? "border-slate-200 opacity-70" : "border-slate-200 hover:border-blue-200"
      }`}
    >
      <Link to={detailUrl} className="absolute inset-0 z-0 focus:outline-none" aria-label={title} />

      <div className="relative h-36 w-full overflow-hidden bg-slate-900">
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => setImgSrc(DEFAULT_THUMBNAIL)}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            status.expired ? "grayscale" : ""
          }`}
        />

        {featured && !status.expired && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow">
            Featured
          </span>
        )}

        {status.expired && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-slate-700 px-3 py-1 text-xs font-semibold text-white shadow">
            Deadline passed
          </span>
        )}

        {status.urgent && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow animate-pulse">
            {status.label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col space-y-4 p-6">
        <div>
          <h3 title={title} className="line-clamp-3 text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-slate-500">
            <Building2 size={16} className="shrink-0" />
            <span title={organization} className="truncate">{organization}</span>
          </div>
        </div>

        <div className="space-y-2 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Globe size={16} />
            {country}
          </div>

          <div className="flex items-center gap-2">
            <GraduationCap size={16} />
            {level || "Open to all applicants"}
          </div>

          <div className={`flex items-center gap-2 ${status.expired ? "text-slate-400" : status.urgent ? "text-red-600 font-semibold" : ""}`}>
            <Calendar size={16} />
            {status.expired ? "Deadline passed" : `Deadline: ${deadline || "Ongoing"}`}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span
            title={funding || salary || "Verified"}
            className="flex min-w-0 items-center gap-1 rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700"
          >
            <BadgeCheck size={15} className="shrink-0" />
            <span className="truncate">{funding || salary || "Verified"}</span>
          </span>

          <span className="relative z-10 flex shrink-0 items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-3">
            View Details
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </article>
  );
}
