import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import { routeDefs, notFoundLoader } from "./routes";
import { RouteFallback } from "./RouteFallback";

// Route-level code splitting: everything except the homepage (the most common
// landing page) loads on demand, so the initial JS payload stays small — this
// helps LCP/TBT, both Core Web Vitals that factor into Google ranking.
// Lazy components are created once at module scope (not per-render) so they
// keep a stable identity across renders.
const routes = routeDefs.map(({ path, loader }) => ({ path, Component: lazy(loader) }));
const NotFound = lazy(notFoundLoader);

export default function Router() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          {routes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
