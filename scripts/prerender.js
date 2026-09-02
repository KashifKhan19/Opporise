// Prerenders every route to static HTML after the client build, so:
//   - link-preview bots (WhatsApp/Telegram/Facebook/Twitter/Discord) show the
//     real per-page title/description/image instead of the generic homepage
//     card when someone shares an opportunity link;
//   - search engines that don't fully execute JS still see real content and
//     correct meta tags immediately, without waiting on a JS render pass.
//
// How it works: Vite's ssrLoadModule() transforms src/entry-server.jsx (JSX,
// ESM, path aliases and all) on the fly so it can run directly in this Node
// script — no separate SSR bundle config needed. For each route we render the
// real React tree to a string, capture what react-helmet-async collected for
// that page (title/meta/link/script tags), and splice both into a copy of the
// already-built dist/index.html. Every page still ships the same client JS,
// so it hydrates into a normal interactive SPA — this only changes what the
// very first HTML response contains.
//
// Runs automatically via the "postbuild" npm script (i.e. after `vite build`,
// itself already gated on scripts/generate-sitemap.js via "prebuild").
import { createServer } from "vite";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { getAllRoutes } from "./routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");

// React 19 hoists any <title>/<meta>/<link> rendered inside <Helmet> to the
// very front of renderToString()'s output, ahead of the actual body markup
// (react-helmet-async's older context-extraction API no-ops on React 19 —
// see src/entry-server.jsx). Peel that leading run off so it can be placed in
// <head> and the real body content used for #root. A per-page JSON-LD
// <script> (see OpportunityDetailPage) isn't hoisted the same way — it's
// left inline in the body, which is perfectly valid: Google reads JSON-LD
// anywhere in the document, not just <head>.
const LEADING_HEAD_TAG = /^(?:<title>[\s\S]*?<\/title>|<meta[^>]*\/?>|<link[^>]*\/?>)/;

function splitHoistedHeadTags(html) {
  let headTags = "";
  let body = html;
  let match;
  while ((match = body.match(LEADING_HEAD_TAG))) {
    headTags += match[0];
    body = body.slice(match[0].length);
  }
  return { headTags, body };
}

function injectIntoTemplate(template, { html }, route) {
  let page = template;
  const { headTags, body } = splitHoistedHeadTags(html);

  // Strip the static, page-agnostic defaults from index.html so nothing
  // conflicts with the route-specific tags we're about to inject. The
  // site-wide JSON-LD blocks (EducationalOrganization/WebSite) and everything
  // else (viewport, fonts, favicon, security-relevant meta) are left alone.
  page = page
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="title"[^>]*\/?>\s*/g, "")
    .replace(/<meta name="description"[^>]*\/?>\s*/g, "")
    .replace(/<meta name="robots"[^>]*\/?>\s*/g, "")
    .replace(/<link rel="canonical"[^>]*\/?>\s*/g, "")
    .replace(/<meta property="og:[^>]*\/?>\s*/g, "")
    .replace(/<meta name="twitter:[^>]*\/?>\s*/g, "")
    // Tidy up the now-empty section comments left behind above
    .replace(/<!-- (Canonical Link|Open Graph \/ WhatsApp \/ Facebook Preview|Twitter Preview Cards) -->\s*/g, "");

  page = page.replace("</head>", `    ${headTags}\n  </head>`);
  // Vercel's SPA-fallback rewrite (vercel.json) serves dist/index.html for any
  // path that doesn't otherwise match a file — including a mistyped/removed
  // opportunity URL. That file's #root holds the *homepage's* prerendered
  // markup, which doesn't belong to that request's actual path. Tag it with
  // the route it was really generated for so src/main.jsx can detect the
  // mismatch and do a fresh client render instead of hydrating onto the
  // wrong content.
  page = page.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered-route="${route}">${body}</div>`
  );

  return page;
}

function outputPathFor(route) {
  if (route === "/") return path.join(DIST, "index.html");
  return path.join(DIST, route, "index.html");
}

async function main() {
  if (!existsSync(path.join(DIST, "index.html"))) {
    console.warn("[prerender] dist/index.html not found — run `vite build` first. Skipping.");
    return;
  }

  const template = readFileSync(path.join(DIST, "index.html"), "utf-8");
  const routes = getAllRoutes();

  const vite = await createServer({
    root: ROOT,
    appType: "custom",
    server: { middlewareMode: true },
  });

  let ok = 0;
  let failed = 0;

  try {
    const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

    for (const route of routes) {
      try {
        const result = render(route);
        const page = injectIntoTemplate(template, result, route);
        const outFile = outputPathFor(route);
        mkdirSync(path.dirname(outFile), { recursive: true });
        writeFileSync(outFile, page);
        ok += 1;
      } catch (err) {
        failed += 1;
        console.warn(`[prerender] Failed to prerender ${route}: ${err.message}`);
      }
    }
  } finally {
    await vite.close();
  }

  console.log(`[prerender] Prerendered ${ok}/${routes.length} route(s)${failed ? ` (${failed} failed)` : ""}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
