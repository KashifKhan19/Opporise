import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Calendar,
  Globe,
  GraduationCap,
  Building2,
  ArrowRight,
  BadgeCheck,
  Briefcase,
} from "lucide-react";

// Attractive default fallback image (High quality, neutral cover)
const DEFAULT_THUMBNAIL = "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000";

export default function OpportunityCard({
  id,
  title,
  organization,
  country,
  deadline,
  funding,
  salary,
  level,
  category = "scholarships", // Default category if not passed
  featured,
  thumbnail,
}) {
  const [imgSrc, setImgSrc] = useState(thumbnail || DEFAULT_THUMBNAIL);

  // Normalize category key to lower-case for routing (e.g. "Scholarships" -> "scholarships")
  const catSlug = category.toLowerCase().trim();
  const detailUrl = `/opportunity/${catSlug}/${id}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl">
      
      {/* Whole Card Link */}
      <Link to={detailUrl} className="absolute inset-0 z-0 focus:outline-none" aria-label={title} />

      {/* Image Banner */}
      <div className="relative h-36 w-full overflow-hidden bg-slate-900">
        <img
          src={imgSrc}
          alt={title}
          onError={() => setImgSrc(DEFAULT_THUMBNAIL)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {featured && (
          <span className="absolute left-4 top-4 z-10 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow">
            Featured
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col space-y-4 p-6">
        <div>
          <h3 className="line-clamp-2 text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
            {title}
          </h3>

          <div className="mt-2 flex items-center gap-2 text-slate-500">
            <Building2 size={16} />
            <span className="truncate">{organization}</span>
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

          <div className="flex items-center gap-2">
            <Calendar size={16} />
            Deadline: {deadline || "Ongoing"}
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            <BadgeCheck size={15} />
            {funding || salary || "Verified"}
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