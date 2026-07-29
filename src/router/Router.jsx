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

// 1. Import your new detail page component
import OpportunityDetailPage from "../pages/OpportunityDetailPage";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="scholarships"
          element={<Scholarships />}
        />

        <Route
          path="admissions"
          element={<Admissions />}
        />

        <Route
          path="internships"
          element={<Internships />}
        />

        <Route
          path="jobs"
          element={<Jobs />}
        />

        <Route
          path="events"
          element={<Events />}
        />

        <Route
          path="resources"
          element={<Resources />}
        />

        <Route
          path="search"
          element={<SearchResults />}
        />

        {/* 2. Add the dynamic detail route here */}
        <Route
          path="opportunity/:category/:id"
          element={<OpportunityDetailPage />}
        />

      </Route>
    </Routes>
  );
}