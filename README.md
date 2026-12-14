# Hospital dashboard demo — Receptionist

A personal portfolio demonstration of a receptionist workflow using Next.js, React, TypeScript, Tailwind CSS and Recharts. Patient, appointment, room and billing data are mock examples persisted in browser localStorage.

## Run and verify

Use Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open http://localhost:3000/dashboard. For a production check, run `npm run lint`, `npm run build`, then `npm start`. Run `npm audit` to check the installed lockfile against current advisories.

Browser regression coverage is available with:

```sh
npx playwright install chromium
node scripts/browser-smoke.mjs
```

Build first. The smoke check starts the production server and verifies dashboard hydration, patient registration, persistence after reload, and search.

## Demo scope

This frontend has no backend authentication or authorization service. Any login or OTP screens are local demonstrations. Local browser records and demo credentials are visible to browser users; use synthetic data only. Real health records require server-side access control, protected storage and a separately reviewed backend.

To reset the demonstration, clear this site's browser storage. Clearing storage removes local edits and restores the seed examples on the next visit.

## Maintenance

Dependency versions are pinned in package.json and package-lock.json. CI validates lint, production build, browser behavior and the dependency audit. Chart series are deterministic mock data; they do not represent actual hospital performance.
