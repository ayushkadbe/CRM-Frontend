# Azumary Structural Review
Date: 2026-03-05

## 1) Executive Summary
- Architecture type: single-page React app (Vite + TypeScript) deployed on Netlify.
- Backend presence: no native backend in this repo; form capture and A/B assignment rely on external Google Apps Script endpoints, and contact capture uses Tally embed.
- Performance posture: good code-splitting and below-fold lazy rendering strategy; however, third-party trackers in `index.html` create avoidable render/network overhead.
- Operational risk: current Netlify config (`command = "Exit 0"`, `publish = "dist"`) can break deploys when `dist` is not prebuilt and present in the deploy artifact.

## 2) System Topology
## Frontend Runtime
- React 18 SPA mounted from `src/main.tsx`.
- Client-side routing via `react-router-dom` in `src/App.tsx`.
- Primary route `/` serves `IndexReddit` variant by default.
- Shared static/legal pages are routed and rendered via `StaticInfoPage`.

## External Services (Fullstack Boundary)
- Lead capture endpoint 1: Google Apps Script (`HeroSection`, `FinalCTA`, `FinalCTAR`).
- Lead capture endpoint 2: Google Apps Script (`Feedback` page).
- Contact form: Tally embed (`ContactUs` page).
- Analytics/ads/session tools:
  - Google Analytics (gtag)
  - Meta Pixel
  - Reddit Pixel
  - LinkedIn Insight
  - Contentsquare
  - Mouseflow
  - Microsoft Clarity

## Deployment
- Target platform: Netlify.
- SPA fallback handled via `public/_redirects` with `/* /index.html 200`.
- `netlify.toml` currently bypasses build commands.

## 3) Codebase Structure
- `src/main.tsx`: app mount + analytics init.
- `src/App.tsx`: route table + page-view tracking.
- `src/pages/IndexReddit.tsx`: default landing composition.
- `src/pages/Index.tsx`: alternate landing composition (currently not routed directly).
- `src/components/landing/*`: primary landing sections.
- `src/components/landing-r/*`: reddit-focused landing sections.
- `src/components/ui/*`: shadcn/ui primitives (large library surface, partially used).
- `src/lib/analytics.ts`: tracker injection + conversion/pageview helpers.
- `index.html`: base shell plus inline third-party scripts and paused A/B logic.
- `public/*`: lightweight static assets (icons, sitemap, robots, redirects).

## 4) Core Runtime Logic
## Boot Flow
1. Browser loads `index.html`.
2. Inline/linked tracker scripts in `<head>` execute immediately.
3. Vite entry script loads `src/main.tsx`.
4. React app mounts and routing resolves route.
5. `initAnalytics()` runs and injects additional tracking scripts after `load`.

## Route/Composition Logic
- All route components are lazy-loaded in `App.tsx`.
- Home path `/` resolves to `IndexReddit`.
- `IndexReddit` renders above-fold sections immediately and delays below-fold section rendering with `requestIdleCallback` fallback.

## Lead Capture Logic
- Hero/final CTA/feedback use:
  - `fetch(..., { method: "POST", mode: "no-cors" })`
  - fire-and-forget behavior (no response validation)
  - immediate success toast regardless of network success/failure.

## 5) Performance Techniques and Intent
## Techniques Present
- Route-level lazy loading (`React.lazy` in `App.tsx`) to reduce initial JS.
- Home-page below-fold deferral with `requestIdleCallback` in `Index` and `IndexReddit`.
- Small local image assets in `public/`.
- SPA redirect fallback in Netlify for route availability.

## Effectiveness
- Positive:
  - Initial app shell is reasonably lean.
  - Route chunks are split; most legal/info pages are tiny.
  - Landing page defers non-critical UI sections.
- Negative:
  - Multiple third-party scripts load early from `index.html`, increasing blocking/network pressure.
  - `Contentsquare` is present in both `index.html` and runtime injector, risking duplicate script loading.
  - External logo image from Blogger adds extra domain dependency and network setup cost.

## 6) Build Cost, Netlify Cost, and Bandwidth
## Build Cost (CI Minutes / Deploy Reliability)
- `netlify.toml` uses `command = "Exit 0"` and `publish = "dist"`.
- If Netlify builds directly from repo without prebuilt `dist`, deploy may fail or publish stale/missing output.
- Build from local command succeeds quickly (~4.29s in this run), so bypassing build is likely not worth reliability risk.

## Bundle/Bandwidth Snapshot (from `npm run build`)
- Main JS: `dist/assets/index-DDT4dcQH.js` ~287.00 kB (93.10 kB gzip).
- Main CSS: `dist/assets/index-CHxtgcPW.css` ~71.89 kB (12.54 kB gzip).
- Home route chunk (`IndexReddit`) ~13.43 kB (4.36 kB gzip) + shared vendor chunk.
- Static `public/*` assets are tiny (<6 kB each for current icon set).

## Bandwidth Hotspots
- Third-party trackers dominate request count and external transfer overhead more than first-party assets.
- Head-loaded analytics/session scripts increase bandwidth for users who bounce before interaction.
- Repeated logo fetches from external host can be slower/unreliable versus first-party hosted asset.

## 7) Functional Coverage
## Implemented
- Marketing landing and variant pages.
- Legal/info static pages.
- Feedback and contact workflows.
- Event/page tracking helpers.
- Debug tracking page (`/debug-tracking`) for runtime diagnostics.

## Not Implemented in Repo
- No owned backend/API, no serverless functions.
- No persistent internal database or queue.
- No end-to-end delivery guarantees for lead capture (external endpoint + `no-cors`).

## 8) Review Findings (Prioritized)
## Critical
- Netlify build config can break deployment reliability:
  - `netlify.toml` sets `command = "Exit 0"` with `publish = "dist"` while `dist` is gitignored and normally not committed.
  - Impact: failed/stale deploys and operational confusion.

## High
- Conversion tracking is inconsistent across lead entry points:
  - `HeroSectionR` and `FinalCTAR` call `trackLeadSubmit`, but `HeroSection` and `FinalCTA` do not.
  - Impact: undercounted leads and channel attribution mismatch.

- Broken footer links route users to 404:
  - `/features`, `/pricing`, `/ai-stack`, `/roadmap` are linked but not routed.
  - Impact: conversion leakage, crawl waste, and avoidable bounce risk.

## Medium
- Third-party script loading is partially duplicated and front-loaded:
  - `Contentsquare` is loaded in `index.html` and also injected in `analytics.ts`.
  - Mouseflow/Clarity are loaded from `<head>`, reducing first-load efficiency.
  - Impact: performance overhead, possible duplicate tracker behavior.

- Fire-and-forget `no-cors` submissions always show success:
  - User gets success toast even on network failure or endpoint outage.
  - Impact: silent lead loss and false-positive UX.

- Quality gates are minimal:
  - TS strictness disabled in app config.
  - ESLint disables unused-vars rule.
  - Test suite contains only a trivial placeholder test.
  - Impact: regression detection is weak.

## Low
- Text encoding artifacts appear in UI strings/comments (`Â©`, `ðŸ...`, arrow symbols).
  - Impact: user-facing polish issues and potential trust degradation.

## 9) Practical Recommendations
## Immediate (1-3 days)
1. Fix Netlify build pipeline:
   - Set `command = "npm run build"` and keep `publish = "dist"`.
2. Remove tracker duplication:
   - Keep one source of truth for Contentsquare/Meta/Reddit/LinkedIn script injection.
3. Align tracking:
   - Add `trackLeadSubmit` to all lead forms (non-reddit variants too).
4. Repair or reroute footer links:
   - Convert nonexistent page links to anchor IDs on `/` or implement routes.
5. Normalize UTF-8 encoding:
   - Clean mojibake text artifacts in content strings.

## Short Term (1-2 weeks)
1. Add success/failure observability for lead capture:
   - Use a CORS-enabled endpoint or proxy function with response handling.
2. Introduce lightweight event schema:
   - `cta_click`, `lead_submit_attempt`, `lead_submit_success`, `lead_submit_fail`.
3. Improve test baseline:
   - Add route render tests, form validation tests, and analytics side-effect tests.

## Mid Term (2-4 weeks)
1. Move critical logos/assets to first-party hosting.
2. Reduce dependency/install surface (especially unused heavy UI deps) to lower CI install time.
3. Add automated link checker in CI to catch dead internal routes.

## 10) Verification Performed
- `npm run test`: pass (1 trivial test).
- `npm run build`: pass; generated production assets and chunk size report.

## 11) Key File References
- `netlify.toml`
- `index.html`
- `public/_redirects`
- `src/main.tsx`
- `src/App.tsx`
- `src/pages/IndexReddit.tsx`
- `src/components/landing/HeroSection.tsx`
- `src/components/landing-r/HeroSectionR.tsx`
- `src/components/landing/FinalCTA.tsx`
- `src/components/landing-r/FinalCTAR.tsx`
- `src/components/landing/Footer.tsx`
- `src/lib/analytics.ts`
- `src/pages/Feedback.tsx`
- `src/pages/ContactUs.tsx`
- `tsconfig.app.json`
- `eslint.config.js`
