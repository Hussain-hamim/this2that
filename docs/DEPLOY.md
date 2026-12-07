# Deploy This2That

The site is a Vite static build. Vercel (or any static host) serves files. It must not run a conversion API.

## Build

```bash
npm install
npx vite build
node scripts/postbuild.mjs
```

`npm run build` also runs the upstream prebuild (icons, docs, README check). Use that when those generators succeed. `npx vite build` is enough to produce `dist/` for the app.

Set `SITE_URL` to the public origin before `postbuild` so canonical URLs and the sitemap match the domain. Example: `SITE_URL=https://this2that.vercel.app`.

## Vercel

`vercel.json` already sets the Vite framework, SPA rewrite, and security headers. Do not add a function that accepts file bodies.

`/api/health` may stay as a liveness check. `/api/fetch-page` and `/api/meta` return 410.

## Checks before launch

```bash
npm run test:privacy
```

Confirm `docs/TOOL_AUDIT.md` and `THIRD_PARTY_NOTICES.md` are in the repo. If you cannot publish the FFmpeg GPL source offer, remove audio and video tools before the first public deploy.

Ad slots are empty. Add an ad script only inside `src/components/AdSlot.tsx`, and do not pass files, names, or results into it.

## Limits to tell users

There is no account quota. A conversion can still fail when the tab runs out of memory. That sentence is on each tool page.
