# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Fetching opportunities from opportunitiesinfo.com

`scripts/fetch-opportunities.js` pulls scholarship / admissions / internship / fellowship / event / job
postings straight from [opportunitiesinfo.com](https://opportunitiesinfo.com)'s public WordPress REST API
and merges any listing that has a real, parseable deadline into the matching file in `src/data/`. It's
safe to re-run any time — listings already present (matched by id or official link) are skipped, so only
genuinely new postings get appended.

```bash
npm run fetch-opportunities                 # fetch + merge everything
node scripts/fetch-opportunities.js --dry-run                    # preview only, writes nothing
node scripts/fetch-opportunities.js --category=scholarships,events
node scripts/fetch-opportunities.js --include-expired            # also keep listings past their deadline
```

### Keeping it running on a schedule

This script is a one-shot CLI tool — something needs to invoke it periodically. On Windows, the simplest
option is Task Scheduler:

```bash
schtasks /Create /SC DAILY /ST 08:00 /TN "OpportunityHub Fetch" /TR "node C:\path\to\opportunityhub\scripts\fetch-opportunities.js"
```

(swap the path for wherever this repo lives on the machine that should run it). On macOS/Linux, a cron
entry works the same way, e.g. `0 8 * * * cd /path/to/opportunityhub && node scripts/fetch-opportunities.js`.
Since it only ever appends new, deduplicated listings, review the resulting `git diff` in `src/data/` and
commit it like any other change.

## Live jobs feed (RemoteOK, Arbeitnow, Adzuna)

`src/components/common/LiveJobsFeed.jsx` (shown on the Jobs and Internships pages) pulls real, current
listings client-side from official public job APIs — no scraping. RemoteOK and Arbeitnow need no setup.
Adzuna (aggregates postings from thousands of boards and employer sites) is optional and needs a free
developer key:

1. Sign up at [developer.adzuna.com](https://developer.adzuna.com/) — free, instant, no approval wait.
2. Set these in your `.env` locally and in Vercel's Project Settings → Environment Variables for
   production (Vite env vars are baked in at build time, so a Vercel env var change needs a redeploy):
   ```
   VITE_ADZUNA_APP_ID=your-app-id
   VITE_ADZUNA_APP_KEY=your-app-key
   VITE_ADZUNA_COUNTRY=us   # optional, defaults to "us" — any Adzuna-supported country code
   ```
3. Redeploy. Until both `VITE_ADZUNA_APP_ID`/`VITE_ADZUNA_APP_KEY` are set, this source is silently
   skipped and the feed just runs on RemoteOK + Arbeitnow as before.

**Why not Indeed:** Indeed's Terms of Service explicitly prohibit automated collection from their site,
and they've pursued legal action against scrapers before — not something to build this project's job
data on. They also don't offer a public API for pulling listings anymore. Adzuna is the legitimate
equivalent: many of its results originate from the same employers who also post to Indeed.

## Submit Opportunity, Report a problem, and Newsletter — getting them to actually reach you

Out of the box these three (the Submit Opportunity form, the "Report a problem" button on every listing,
and the homepage Newsletter box) fail gracefully with their own error message — they don't pretend to
succeed. Two free setups turn them on:

**1. JSONBin.io — shared storage** (powers the public "Recently Submitted" list and keeps a persistent
record you can browse). ~5 minutes:
1. Create a free account at [jsonbin.io](https://jsonbin.io).
2. Create three bins (starting value `[]` for each): submissions, reports, newsletter signups.
3. For each bin, generate an Access Key scoped to *that bin only* (not your account master key).
4. Paste the three bin IDs + access keys into `src/services/submissionsService.js` (top of the file).

**2. Web3Forms — instant email alerts** (so a submission or report lands in your inbox within seconds,
instead of you having to remember to check JSONBin). ~2 minutes, no account/password:
1. Go to [web3forms.com](https://web3forms.com/) and enter the email address you want alerts sent to —
   it emails you an Access Key instantly.
2. Set `VITE_WEB3FORMS_ACCESS_KEY=<your key>` in Vercel → Project Settings → Environment Variables (and
   in a local `.env.local` for testing), then redeploy — Vite env vars are baked in at build time.

These two are independent — Web3Forms alerts start working as soon as its one key is set, even before
you've finished the JSONBin setup. Neither is required for the rest of the site to work.

**On moderation:** nothing a visitor submits or reports goes live automatically. A submission only shows
up (marked "Pending Review") in the shared JSONBin list and in your email; actually adding it to the real
`src/data/*.json` files — or editing/removing a listing someone reported — is still a deliberate step you
(or an assistant working from your data files) take after reviewing it, the same as everything else in
`src/data/`.
