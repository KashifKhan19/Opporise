import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";

const navLinks = [
  { title: "Scholarships", path: "/scholarships" },
  { title: "Admissions", path: "/admissions" },
  { title: "Internships", path: "/internships" },
  { title: "Jobs", path: "/jobs" },
  { title: "Events", path: "/events" },
  { title: "Fellowships", path: "/fellowships" },
  { title: "Govt Jobs", path: "/government-jobs" },
  { title: "Pak Jobs", path: "/pakistan-jobs" },
  { title: "Resources", path: "/resources" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/OpporiseLogo.png" alt="Opporise Logo" className="h-20 w-auto object-contain" />
          <div>
            <span className="text-xl font-bold text-slate-900">Opporise</span>
            <p className="text-xs text-slate-500">Verified Opportunities</p>
          </div>
        </Link>

        {/* Desktop Navigation — switches in at xl (not lg) now that there are
            8 items; lg was crowding the logo and nav together around
            1024-1200px once "Govt Jobs" was added. */}
        <nav className="hidden items-center gap-6 whitespace-nowrap xl:flex">
          {navLinks.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) => `font-medium transition ${isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"}`}
            >
              {item.title}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <Link to="/search" aria-label="Search opportunities" className="hidden rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 active:scale-95 md:flex">
            <Search size={18} />
          </Link>

          <Link to="/submit-opportunity" className="hidden rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 md:block">
            Submit Opportunity
          </Link>

          <button type="button" aria-label="Toggle navigation menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 xl:hidden">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-slate-100 bg-white px-6 py-5 shadow-lg xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink key={item.title} to={item.path} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `rounded-xl px-4 py-3 font-semibold transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"}`}>
                {item.title}
              </NavLink>
            ))}
            <Link to="/submit-opportunity" onClick={() => setIsMenuOpen(false)} className="mt-2 rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white">
              Submit Opportunity
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
