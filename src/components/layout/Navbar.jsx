import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Search, Menu, X, ChevronDown } from "lucide-react";

// Split into "primary" (always visible) and "more" (tucked into a dropdown)
// rather than one flat list — a flat list of 9 items was overlapping the
// search icon at common desktop widths, and would only get worse as more
// categories get added later. Keeping 5 primary items here means the
// desktop nav has real headroom again, and future categories just join
// "moreLinks" instead of forcing another redesign.
const primaryLinks = [
  { title: "Scholarships", path: "/scholarships" },
  { title: "Admissions", path: "/admissions" },
  { title: "Internships", path: "/internships" },
  { title: "Jobs", path: "/jobs" },
  { title: "Events", path: "/events" },
];

const moreLinks = [
  { title: "Fellowships", path: "/fellowships" },
  { title: "Govt Jobs", path: "/government-jobs" },
  { title: "Pak Jobs", path: "/pakistan-jobs" },
  { title: "Resources", path: "/resources" },
];

const allLinks = [...primaryLinks, ...moreLinks];

function MoreDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);
  const location = useLocation();
  const isMoreActive = moreLinks.some((item) => location.pathname.startsWith(item.path));

  // Close on navigation (including back/forward, not just an in-menu link
  // click) by noticing the pathname changed during render, rather than
  // setState-in-an-effect — see https://react.dev/learn/you-might-not-need-an-effect
  const [lastPathname, setLastPathname] = useState(location.pathname);
  if (location.pathname !== lastPathname) {
    setLastPathname(location.pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) setOpen(false);
    }
    function handleEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`flex items-center gap-1 font-medium transition ${isMoreActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"}`}
      >
        More
        <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-10 mt-3 w-48 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
          {moreLinks.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-50"}`
              }
            >
              {item.title}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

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

        {/* Desktop Navigation — 5 primary items + a "More" dropdown for the
            rest, back to the lg breakpoint now that the visible list is
            short again. */}
        <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              className={({ isActive }) => `font-medium transition ${isActive ? "text-blue-600" : "text-slate-700 hover:text-blue-600"}`}
            >
              {item.title}
            </NavLink>
          ))}
          <MoreDropdown />
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <Link to="/search" aria-label="Search opportunities" className="hidden rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 active:scale-95 md:flex">
            <Search size={18} />
          </Link>

          <Link to="/submit-opportunity" className="hidden rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 md:block">
            Submit Opportunity
          </Link>

          <button type="button" aria-label="Toggle navigation menu" aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} className="rounded-xl border border-slate-200 p-3 transition hover:bg-slate-100 lg:hidden">
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="border-t border-slate-100 bg-white px-6 py-5 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {allLinks.map((item) => (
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
