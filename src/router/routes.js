// Single source of truth for path -> page-component mapping.
//
// - Router.jsx (the real client app) wraps each loader in React.lazy so every
//   page ships as its own on-demand chunk.
// - entry-server.jsx (build-time prerendering, see scripts/prerender.js)
//   awaits every loader up front instead, because React.lazy's async
//   import() can't resolve inside a synchronous renderToString() call.
//
// Each loader must stay a literal `() => import("../pages/...")` (not built
// from a variable) so Vite can still statically analyze and code-split it.
export const routeDefs = [
  { path: "scholarships", loader: () => import("../pages/Scholarships") },
  { path: "admissions", loader: () => import("../pages/Admissions") },
  { path: "internships", loader: () => import("../pages/Internships") },
  { path: "jobs", loader: () => import("../pages/Jobs") },
  { path: "events", loader: () => import("../pages/Events") },
  { path: "fellowships", loader: () => import("../pages/Fellowships") },
  { path: "resources", loader: () => import("../pages/Resources") },
  { path: "government-jobs", loader: () => import("../pages/GovernmentJobs") },
  { path: "government-jobs/:countrySlug", loader: () => import("../pages/GovernmentJobsCountry") },
  { path: "pakistan-jobs", loader: () => import("../pages/PakistanJobs") },
  { path: "pakistan-jobs/:orgSlug", loader: () => import("../pages/PakistanJobsOrganization") },
  { path: "search", loader: () => import("../pages/SearchResults") },
  { path: "opportunity/:category/:id", loader: () => import("../pages/OpportunityDetailPage") },
  { path: "about", loader: () => import("../pages/About") },
  { path: "contact", loader: () => import("../pages/Contact") },
  { path: "submit-opportunity", loader: () => import("../pages/SubmitOpportunity") },
  { path: "donate", loader: () => import("../pages/Donate") },
  { path: "privacy-policy", loader: () => import("../pages/legal/PrivacyPolicy") },
  { path: "terms", loader: () => import("../pages/legal/Terms") },
];

export const notFoundLoader = () => import("../pages/NotFound");
