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
