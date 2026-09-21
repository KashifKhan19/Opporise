# Opporise

A free, independent directory of scholarships, admissions, internships, jobs, events, fellowships,
resources, and government job commissions (global + Pakistan-specific), built with React 19 + Vite,
deployed on Vercel at https://opporise.vercel.app. GitHub: KashifKhan19/Opporise.

No backend server — content lives in static JSON files under `src/data/`, and the whole site is
prerendered to static HTML at build time (`scripts/prerender.js`) for SEO.

## A chat loading this file isn't necessarily about Opporise

This file is tied to the `opportunityhub` working directory, but a chat/session that starts here can
end up working on a completely different project in a different directory (the user runs multiple
projects and sometimes points a session elsewhere mid-conversation). Don't assume a chat is about
Opporise just because this file loaded.

The user's own organizing convention, so future chats can orient correctly: chats grouped together in
the sidebar all belong to **one** project — read across the whole group for context, not just the
current chat. An **ungrouped** chat is its own separate, standalone project, unrelated to any other
ungrouped chat. When in doubt about which project a chat/session is actually for, look at what's
actually being asked and which directory the conversation is operating in, not just which CLAUDE.md
happened to load first.

## The main recurring task: adding new listings to a category

This is the most common thing to ask a new chat to do — research a category (a specific commission,
job board, scholarship provider, etc.) and add real, verified, currently-open listings to it. Each
category lives in its own file:

`src/data/{scholarships,admissions,internships,jobs,events,fellowships,resources,government-jobs,pakistan-jobs}.json`

### Standard fields (every listing)

```json
{
  "id": "kebab-case-unique-slug",
  "title": "Human-readable title",
  "organization": "Who's actually offering it",
  "category": "<matches the filename, e.g. \"jobs\">",
  "country": "Country or \"Global\"",
  "funding": "e.g. \"Fully Funded\", \"Paid\", \"Free — official ... portal\"",
  "deadline": "YYYY-MM-DD, or \"Ongoing\"/\"Rolling\"/\"Varies\" for non-fixed deadlines",
  "featured": false,
  "verified": true,
  "level": "Who's eligible / what level",
  "link": "Direct official source — never a third-party aggregator",
  "description": "2-3 sentences, original wording (never copy-pasted from the source)"
}
```

Richer entries (resources, government-jobs, pakistan-jobs) also carry `benefits[]`, `requirements[]`,
`documents[]` string arrays — shown as extra sections on the detail page. `jobs.json` additionally uses
a `salary` field. Look at a few existing entries in the target file before adding — match its exact
shape.

When `benefits`/`requirements`/`documents` are missing, the detail page derives a fallback from
`funding`/`salary` and `level` instead of showing generic filler — don't add invented, non-specific
values to these arrays just to fill them in; leave them out if there's nothing real and listing-specific
to say.

`featured` listings additionally carry optional `about` (2-4 sentences on the organization's real
background/mandate — well-established facts, not invented specifics like exact rankings, dates or
contact details you haven't verified) and `howToApply` (a real, verified string array of application
steps). Both are opt-in and shown as extra detail-page sections only when present — add them for a
featured listing only once you've verified the specifics against the organization's own site.

### Non-negotiable sourcing rules

- **Never fabricate a listing, deadline, link, or requirement.** If a detail can't be verified from an
  official source (the organization's own site, an official PDF, a direct government portal), leave it
  out or say so — don't guess to fill a field.
- **Deadline must currently be open** (today's date is checked against it) unless the user explicitly
  asks to include expired ones for reference.
- **Dedup before adding**: check the target JSON file for an existing entry with the same `id` or
  `link` first — `mergeIntoFile`-style dedup logic already exists in
  `scripts/fetch-opportunities.js` for the opportunitiesinfo.com source; for anything sourced
  manually, just grep the file yourself.
- Scanned/PDF sources with no text layer (common for Pakistani government ads) may need OCR — this
  project has used `pymupdf` (`pip install pymupdf`, no poppler/ghostscript needed) to render PDF pages
  to PNG and read them directly, since `pdftotext` fails silently on scanned images.
- If a listing's official page conflicts with what a summary/aggregator site says, trust the primary
  source.

### Categories that auto-group (no extra wiring needed)

`government-jobs.json` groups by `country`, and `pakistan-jobs.json` groups by `organization` — the
`/government-jobs` and `/pakistan-jobs` index pages, their per-country/per-organization sub-pages, and
the sitemap all derive automatically from whatever's in the JSON (see `scripts/routes.js` and
`src/utils/slugify.js`). Adding a new country to `government-jobs.json` or a new organization (e.g.
PPSC, SPSC, FPSC, KPPSC, or a specific department) to `pakistan-jobs.json` just works — no route,
nav, or sitemap changes needed.

### Adding an entirely new top-level category (bigger task)

This is a much bigger job than adding listings to an existing category. Use `government-jobs` or
`pakistan-jobs` as the reference implementation — each needed: a new `src/data/*.json`, a new page
component, an entry in `src/router/routes.js` (client + SSR share this file), an entry in
`scripts/routes.js`'s `CATEGORIES`/`STATIC_ROUTES` (sitemap + prerender), an entry in
`src/pages/OpportunityDetailPage.jsx`'s `dataMap` + `FALLBACK_IMAGES`, an entry in
`src/pages/SearchResults.jsx`, genuine FAQ content in `src/data/faq.js`, and nav/footer/homepage-grid
links (`src/components/layout/Navbar.jsx` — the "More" dropdown, not the primary 5 — `Footer.jsx`,
`src/components/home/CategorySection.jsx`). Don't start this without confirming it's actually wanted —
it's a different scope than "add some listings."

## After adding/changing listings: ping IndexNow

```bash
npm run submit-indexnow   # notifies Bing, Yandex, Seznam.cz etc. of every route
```

Pulls the same route list the sitemap uses (`scripts/routes.js`) and submits it to
`api.indexnow.org` in one request, so participating search engines prioritize re-crawling instead
of waiting on their own schedule. The key file (`public/02a46e325eab4fc5b7d028184214e86a.txt`) must
stay deployed — IndexNow verifies ownership by fetching it before accepting a submission. Google
doesn't participate in IndexNow, so this doesn't help Google directly; Search Console's URL
Inspection "Request Indexing" is still the only lever there.

## Build & verify before pushing

```bash
npm run lint    # must be clean
npm run build   # runs prebuild (sitemap gen) + vite build + postbuild (prerender)
```

The build prerenders every route to static HTML (`dist/`) — check `[prerender] Prerendered N/N
route(s)` in the output. Use the Browser pane to spot-check new/changed pages before pushing
(`preview_start` with the `opportunityhub-preview` config in `.claude/launch.json` serves the built
`dist/`, or `opportunityhub-dev` for the live dev server).

## Git

Pushes go straight to `main` (no PR workflow has been used on this repo so far) — confirm with the
user before changing that pattern. Commit messages should explain the *why*, not just the *what*
(see recent commit history for the established tone/detail level).

## Env vars / secrets

`.env.local` (gitignored) holds `VITE_ADZUNA_APP_ID`/`VITE_ADZUNA_APP_KEY` for the live jobs feed and
`VITE_WEB3FORMS_ACCESS_KEY` for email alerts (Submit Opportunity / Report / Newsletter). All
`VITE_`-prefixed vars are baked into the public JS bundle at build time — never treat them as truly
secret, and never commit real keys into a tracked file. Production values live in Vercel's
Environment Variables settings; a Vercel env var change needs a redeploy to take effect (Vite bakes
at build time, not runtime).
