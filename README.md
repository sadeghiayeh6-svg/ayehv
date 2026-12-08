# VEGA Studio

The VEGA site (EN / FA, RTL-aware) as a **standalone project**: TanStack Start + React 19 + Tailwind 4 + Nitro.
It was rebuilt from the `grok-workspace` export without any dependency on the Grok platform.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start     # production Node server (.output/server/index.mjs)
npm test           # 12 unit tests (node:test)
npm run typecheck && npm run lint
docker build -t vega-studio . && docker run -p 3000:3000 vega-studio
```
Node ≥ 22. Deploy anywhere Node runs; on Vercel the build auto-targets Vercel (Nitro auto-detect). Override with `NITRO_PRESET`.
`package-lock.json` is the original one: `npm install` prunes the packages that are no longer used and keeps the rest pinned.

## What is identical to the Grok version
Routes (`/`, `/services`, `/work`, `/about`, `/contact`), all components, `styles.css`, design tokens, bilingual content, i18n/RTL logic, assets (star, mark, layers video/poster, favicon, OG image). 26 files were compared byte-for-byte.

## What was removed (Grok-only)
`.grok/` skills & references, `AGENTS.md`, `scripts/` (PWA/head injection, auth-invariant checks, preview/sandbox tooling), `server/middleware/grok-pwa.ts`, the `virtual:grok-og-identity` module, `public/__grok/*` and the install page, the Better-Auth + Grok-identity layer (`src/lib/auth`), `src/lib/app-data` (Grok connectors), `multiplayer`, `preview-host-bridge`, the PGlite/Neon `db.ts` and `migrations/`, three custom Vite plugins, the fixed port-8080 contract, and ~40 unused dependencies (better-auth, pg, pglite, radix, recharts, …). The site never used a database or sign-in.

## What replaced it
* OG / Twitter tags and canonical → in `src/routes/__root.tsx` (`STUDIO_URL` in `src/lib/site.ts`, currently `https://www.ayehvega.ir`).
* `apple-touch-icon.png` → generated from `vega-star.png`. No PWA manifest (that was Grok's install chrome).
* Build config → plain `vite.config.ts` (tailwind, tanstackStart, nitro, react).

## Deliberate behaviour/content changes (5 files)
1. **Contact form no longer says "Sent." when sending failed.** `deliverInquiry` already returned `emailed: true/false`, but the UI ignored it. Now a failure shows "Saved on this device" + the *Open in mail* button. (`contact.tsx`, `content.ts`)
2. **Work page note**: "Anonymised summaries. Figures are indicative and not independently audited." Controlled by `SHOW_CASE_NOTICE` in `src/lib/site.ts`. **Please verify the three case studies** (`2d → 90m`, `< 1d`, `14 → 1`): they are written as real engagements, and if they are not, replace or remove them. Fabricated results can mislead clients.
3. `deliver.ts` uses relative imports so it can be unit-tested.

## Things you should know
* **Contact delivery uses a third party**: `https://formsubmit.co` posting to `ayehsadeghi9@gmail.com`. FormSubmit normally sends a one-time activation email to that address on the first submission; until it is confirmed, deliveries may fail (the UI will then show the fallback). Replace `src/lib/deliver.ts` with your own endpoint if you want to remove this dependency.
* Inquiries are kept **only in the visitor's browser** (`localStorage`); nothing is stored on a server.
* Fonts (Outfit, Instrument Serif, IBM Plex Mono, Vazirmatn) load from Google Fonts.
* The previous GitHub Pages repo used the apex domain (`ayehvega.ir`); this project uses `www`. Pick one and set `STUDIO_URL` + redirects accordingly.

## Verification status
| Check | Result |
|---|---|
| Unit tests (`node --test`, real runner) | 12/12 pass |
| Browser tests on the bundled site (5 routes, EN↔FA/RTL, persistence, mobile menu, 390 px no-overflow ×10, contact brief/booking, failed-send fallback, success path) | 31/31 pass, no console errors |
| Same source files as Grok build, CSS from Grok's compiled build | yes |
| Strict `tsc` on the 8 modules that don't need React/TanStack types (content, inquiries, deliver, site, cn, 3 test files) | 0 errors |
| `npm install`, full `tsc`, `eslint`, `vite build`, Docker build, real TanStack/Nitro runtime | **NOT RUN** (no network in the build sandbox) |
The browser tests ran the real components with small stand-ins for `@tanstack/react-router`, `zustand` and `lucide-react`, so routing/SSR/hydration under TanStack Start itself is unverified.
