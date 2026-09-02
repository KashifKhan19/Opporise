/* eslint-disable react-refresh/only-export-components -- this file is never
   loaded by the browser/HMR client, only by scripts/prerender.js via
   vite.ssrLoadModule(), so Fast Refresh doesn't apply to it. */
// Build-time-only SSR entry point used by scripts/prerender.js to snapshot
// every route to static HTML with the correct per-page <title>/meta/OG/
// JSON-LD tags (via react-helmet-async). Never shipped to the browser — the
// real client app boots from src/main.jsx.
//
// Every page component is resolved up front (rather than via React.lazy)
// because a lazy import()'s promise can't resolve inside a synchronous
// renderToString() call.
import { StrictMode, Suspense } from "react";
import { renderToString } from "react-dom/server";
import { Routes, Route, StaticRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import { routeDefs, notFoundLoader } from "./router/routes";
import { RouteFallback } from "./router/RouteFallback";

const resolvedRoutes = await Promise.all(
  routeDefs.map(async ({ path, loader }) => ({ path, Component: (await loader()).default }))
);
const NotFound = (await notFoundLoader()).default;

function ServerApp() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          {resolvedRoutes.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export function render(url) {
  // react-helmet-async's context-based extraction is a React 18-era API that
  // no-ops on React 19 (see its README's "React 19 SSR note") — on React 19,
  // <title>/<meta>/<link> rendered inside <Helmet> are instead emitted
  // directly in the render output and hoisted by React itself to the front
  // of the string. HelmetProvider is still required as a no-op wrapper so
  // <Helmet> doesn't throw for lack of context.
  const html = renderToString(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={url}>
          <ServerApp />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>
  );
  return { html };
}
