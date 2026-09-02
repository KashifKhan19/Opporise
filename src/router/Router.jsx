import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";

// Route-level code splitting: everything except the homepage (the most common
// landing page) loads on demand, so the initial JS payload stays small — this
// helps LCP/TBT, both Core Web Vitals that factor into Google ranking.
const Scholarships = lazy(() => import("../pages/Scholarships"));
const Admissions = lazy(() => import("../pages/Admissions"));
const Internships = lazy(() => import("../pages/Internships"));
const Jobs = lazy(() => import("../pages/Jobs"));
const Events = lazy(() => import("../pages/Events"));
const Fellowships = lazy(() => import("../pages/Fellowships"));
const Resources = lazy(() => import("../pages/Resources"));
const SearchResults = lazy(() => import("../pages/SearchResults"));
const OpportunityDetailPage = lazy(() => import("../pages/OpportunityDetailPage"));

const About = lazy(() => import("../pages/About"));
const Contact = lazy(() => import("../pages/Contact"));
const SubmitOpportunity = lazy(() => import("../pages/SubmitOpportunity"));
const PrivacyPolicy = lazy(() => import("../pages/legal/PrivacyPolicy"));
const Terms = lazy(() => import("../pages/legal/Terms"));
const NotFound = lazy(() => import("../pages/NotFound"));

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
    </div>
  );
}

export default function Router() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="scholarships" element={<Scholarships />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="internships" element={<Internships />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="events" element={<Events />} />
          <Route path="fellowships" element={<Fellowships />} />
          <Route path="resources" element={<Resources />} />
          <Route path="search" element={<SearchResults />} />

          <Route path="opportunity/:category/:id" element={<OpportunityDetailPage />} />

          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="submit-opportunity" element={<SubmitOpportunity />} />
          <Route path="privacy-policy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
