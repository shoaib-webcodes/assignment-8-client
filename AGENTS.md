<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Stack

Next.js 16.4.5 App Router, plain JavaScript only (no TypeScript — `jsconfig.json`, `.js`/`.jsx`; ignore the `a8-ts` package name), React 19, Tailwind v4 (CSS-first: `@import "tailwindcss"` in `src/app/globals.css`, wired via the `turbopack.rules` loader in `next.config.mjs` — there is no `tailwind.config`), better-auth + MongoDB, ESLint 9 flat config.

## Commands

- `npm run dev` / `npm run build` / `npm run start` / `npm run lint`
- There are **no test, typecheck, or format scripts** — don't hunt for them. Verify changes with `npm run lint` then `npm run build`.
- Turbopack is the default bundler in Next 16; `next.config.mjs` also sets `cacheComponents`, `partialPrefetching`, and `reactCompiler`.

## Next 16 specifics (breaking vs. older Next.js)

- Read the bundled docs in `node_modules/next/dist/docs/` before writing Next.js code; they match the installed version, your training data does not.
- Request interception lives in **`src/proxy.js`** (export `proxy`, not `middleware.js`/`middleware`). It guards the private pages `/create-event`, `/manage-events`, `/joined-events` by checking the better-auth session and redirecting to `/login`.
- `cacheComponents: true` is on. Before doing session checks or data fetching in server components, read `node_modules/next/dist/docs/01-app/02-guides/authentication-with-cache-components.md`.

## Environment

- `.env*` is gitignored; a fresh clone has no env file. Keys read by code: `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- `MONGODB_URI` is mandatory: `src/app/lib/auth.js` runs `new MongoClient(process.env.MONGODB_URI)` at module load, so anything importing `auth` (proxy, API route) throws if it's unset.
- MongoDB database name `Assignment8` is hardcoded in `src/app/lib/auth.js`.

## Auth wiring

- Server config: `src/app/lib/auth.js` (mongodbAdapter, email/password, Google social login, `jwt()` plugin, cookie cache). Client: `src/app/lib/auth-client.js` (`jwtClient()` plugin). Catch-all handler: `src/app/api/auth/[...all]/route.js`.
- Google OAuth: the redirect URI `http://localhost:3000/api/auth/callback/google` must be registered in Google Cloud Console (APIs & Services → Credentials), else sign-in fails with `redirect_uri_mismatch`. First Google login auto-creates the account. Sign-in button: `src/app/login/page.jsx` calls `authClient.signIn.social({ provider: "google" })`; the client's default redirect plugin performs the navigation — no manual `window.location` needed.

## Event pages are UI-only demos

`/create-event`, `/manage-events`, and `/joined-events` render static sample data and toasts — **no event backend exists yet** (no API routes, no DB collections for events). The former products CRUD (`get-data`/`add-data` pages, `localhost:8000` API, token helpers) was removed when the app became CrowdFund; don't look for it. `NEXT_PUBLIC_SERVER_URL` is no longer read by any code.

## Misc

- Path alias: `@/*` → `./src/*` (jsconfig).
- README.md is in Bengali and links the assignment's Google Doc.
