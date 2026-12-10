# Opporise

A free, independent directory of scholarships, admissions, internships, jobs, events, fellowships, resources and government job listings (global and Pakistan-specific).

**Live site:** https://opporise.vercel.app

## Features

- 448 listings across 9 categories, each with a detail page, filters and search
- Every route is prerendered to static HTML at build time, with a generated sitemap, for SEO
- Live jobs feed from an external API and form-based email alerts (submit an opportunity, report, newsletter)
- No backend server: content lives in static JSON files under `src/data/`

## Tech stack

React 19, Vite, React Router, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # development server
npm run lint
npm run build    # sitemap + Vite build + static prerender into dist/
```

Optional environment variables go in `.env.local` (not committed): `VITE_ADZUNA_APP_ID`, `VITE_ADZUNA_APP_KEY` for the jobs feed and `VITE_WEB3FORMS_ACCESS_KEY` for email alerts.

## How it was built

Built by Kashif Khan with AI assistance (Claude Code). I chose the features and data sources, directed the build, tested and deployed it, and I maintain and update the listings.
