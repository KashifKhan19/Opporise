import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Scholarships from "../pages/Scholarships";
import Admissions from "../pages/Admissions";
import Internships from "../pages/Internships";
import Jobs from "../pages/Jobs";
import Events from "../pages/Events";
import Resources from "../pages/Resources";
import SearchResults from "../pages/SearchResults";
import OpportunityDetailPage from "../pages/OpportunityDetailPage";

import About from "../pages/About";
import Contact from "../pages/Contact";
import SubmitOpportunity from "../pages/SubmitOpportunity";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import Terms from "../pages/legal/Terms";
import NotFound from "../pages/NotFound";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="scholarships" element={<Scholarships />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="internships" element={<Internships />} />
        <Route path="jobs" element={<Jobs />} />
        <Route path="events" element={<Events />} />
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
  );
}
