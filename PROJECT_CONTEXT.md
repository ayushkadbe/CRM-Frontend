# Engineering Context

## 1) Product Snapshot

- Type: Marketing site and lead capture funnel
- Primary goal: Convert visitors to email leads
- Secondary goal: Capture behavior insights for iteration

## 2) Tech Stack

- Frontend: React 18 + TypeScript
- Build tool: Vite 5
- Routing: React Router DOM
- Styling: Tailwind CSS + shadcn/ui
- Icons: lucide-react
- Notifications: toast + sonner
- Hosting config: Netlify (`netlify.toml`, `public/_redirects`)
- Lead capture backend: Google Apps Script endpoint
- Analytics/Tracking: GA4, Meta Pixel, Contentsquare, Mouseflow, Clarity, Reddit Pixel, LinkedIn Insight

## 3) Repo Structure

- `src/main.tsx`: app bootstrap + deferred tracker loading
- `src/App.tsx`: providers + route table
- `src/pages/Index.tsx`: homepage section composition + below-fold deferred rendering
- `src/components/landing/*`: landing page section components
- `src/components/ui/*`: reusable UI primitives
- `public/*`: static assets, SEO files, redirects
- `index.html`: document shell and meta tags

## 4) Runtime Architecture

- SPA, browser-rendered React app
- Home page renders critical sections first:
  - `HeroSection`
  - `ProblemSolution`
  - `MiniCTA`
- Below-fold sections are lazy-imported and rendered after idle
- Third-party trackers are injected after window `load` + idle

## 5) Conversion Flow

- Primary CTA: email form in `src/components/landing/HeroSection.tsx`
- Submit target: Google Apps Script URL
- Request mode: fire-and-forget (`no-cors`)
- UX: immediate success/failure toast validation feedback

## 6) Performance Strategy (Current)

- Home route is direct import (not lazy) to avoid initial blank route delay
- Below-fold content deferred
- Trackers removed from blocking HTML and loaded later in runtime
- Minimal `index.html` shell for faster first paint

## 7) Local Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Preview build: `npm run preview`
- Tests: `npm run test`

## 8) Engineering Conventions

- TypeScript-first and componentized sections
- Keep above-fold fast and conversion-focused
- Prefer existing shadcn/ui primitives from `src/components/ui`
- Track changes by business impact (load speed, CTA visibility, signup rate)

## 9) Known Gaps/Risks

- Lead form backend observability is limited (no response body in `no-cors`)
- Deferred trackers can miss ultra-fast bounces
- No centralized analytics event schema yet
- No backend/API in this repo for advanced lead workflow

## 10) Recommended Next Steps

- Add explicit events (`cta_click`, `email_submit`, `email_submit_error`)
- Add dedicated message-matched `/reddit` landing page variant
- Add A/B testing guardrails for hero headline/CTA copy
- Add architecture note doc for infra + analytics ownership
