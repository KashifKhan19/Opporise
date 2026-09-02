import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import App from "./App";

import "./index.css";

const rootElement = document.getElementById("root");
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

// scripts/prerender.js ships real markup inside #root for every route, tagged
// with the exact path it was generated for. Hydrate onto it only when that
// tag matches where we actually are — vercel.json's SPA-fallback rewrite
// serves dist/index.html (prerendered for "/") for any unmatched path too
// (e.g. a mistyped or removed opportunity URL), and hydrating the homepage's
// markup onto a different route would either mismatch or show the wrong page.
const prerenderedFor = rootElement.getAttribute("data-prerendered-route");
if (prerenderedFor && prerenderedFor === window.location.pathname) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  rootElement.innerHTML = "";
  ReactDOM.createRoot(rootElement).render(app);
}
