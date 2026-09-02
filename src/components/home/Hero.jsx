import { useMemo, useState } from "react";
import { Search, Layers, GraduationCap, Briefcase, Globe } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import EventsFeed from "../common/EventsFeed";
import NewsFeed from "../common/NewsFeed";
import { getOpportunityStats } from "../../services/dataService";

export default function Hero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  // Real counts from the live catalogue, not hardcoded guesses — these grow
  // on their own as scripts/fetch-opportunities.js adds new listings.
  const stats = useMemo(() => getOpportunityStats(), []);

  function handleSearch(event) {
    event.preventDefault();
    navigate(`/search${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50/60 via-white to-indigo-50/60 py-10 lg:py-16">
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl pointer-events-none" />
      <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-center">
          
          {/* LEFT WIDGET (3 cols on XL screens) */}
          <div className="order-2 xl:order-1 xl:col-span-3 w-full max-w-md mx-auto xl:max-w-none">
            <EventsFeed />
          </div>

          {/* CENTER HERO SECTION (6 cols on XL screens) */}
          <div className="order-1 xl:order-2 xl:col-span-6 flex flex-col items-center text-center">
            
            <div className="mb-5 rounded-full border border-blue-200 bg-blue-100/80 px-4 py-1.5 text-xs font-semibold text-blue-700 backdrop-blur-sm">
              Trusted opportunities from {stats.countries}+ countries
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
              Discover scholarships, <span className="text-blue-600">admissions</span>, internships & jobs
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
              Find verified opportunities from universities, governments, organizations, and companies around the world — all in one place.
            </p>

            {/* Search Input Box */}
            <form 
              className="mt-6 flex w-full max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2.5 shadow-xl shadow-blue-900/10 border border-slate-100 sm:flex-row" 
              onSubmit={handleSearch}
            >
              <label className="flex flex-1 items-center gap-2.5 px-3" aria-label="Search opportunities">
                <Search className="text-slate-400 shrink-0" size={20} />
                <input 
                  type="search" 
                  value={query} 
                  onChange={(event) => setQuery(event.target.value)} 
                  placeholder="Search scholarships, internships, universities..." 
                  className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400 text-sm" 
                />
              </label>
              <button 
                type="submit" 
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white text-sm transition hover:bg-blue-700 shrink-0"
              >
                Search
              </button>
            </form>

            {/* Category Tags */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {["Scholarships", "Admissions", "Internships", "Jobs", "Events", "Fellowships"].map((category) => (
                <Link 
                  key={category} 
                  to={`/${category.toLowerCase()}`} 
                  className="rounded-full border border-slate-200/80 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  {category}
                </Link>
              ))}
            </div>

            {/* Stats Row */}
            <div className="mt-10 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                [GraduationCap, `${stats.scholarships}+`, "Scholarships", "text-blue-600"],
                [Globe, `${stats.countries}+`, "Countries", "text-emerald-600"],
                [Briefcase, `${stats.internships}+`, "Internships", "text-violet-600"],
                [Layers, `${stats.total}+`, "Total Opportunities", "text-orange-600"],
              ].map(([Icon, value, label, color]) => (
                <div key={label} className="rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-sm backdrop-blur">
                  <Icon className={`mx-auto mb-1.5 ${color}`} size={24} />
                  <p className="text-lg font-bold text-slate-900 sm:text-xl">{value}</p>
                  <p className="text-[11px] text-slate-500">{label}</p>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT WIDGET (3 cols on XL screens) */}
          <div className="order-3 xl:col-span-3 w-full max-w-md mx-auto xl:max-w-none">
            <NewsFeed />
          </div>

        </div>
      </div>
    </section>
  );
}
