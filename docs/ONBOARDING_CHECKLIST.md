# Onboarding Checklist

## Purpose
Use this checklist to get a new developer productive on the Azumary website codebase fast.

## Day 0: Environment Setup
- [ ] Install Node.js LTS (v18+ recommended)
- [ ] Clone repository and open workspace
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Confirm local app loads and routes work
- [ ] Run `npm run build` to verify production build

## Day 1: Codebase Walkthrough
- [ ] Read `PROJECT_CONTEXT.md` first
- [ ] Inspect routing in `src/App.tsx`
- [ ] Review bootstrap and trackers in `src/main.tsx`
- [ ] Review homepage composition in `src/pages/Index.tsx`
- [ ] Review conversion logic in `src/components/landing/HeroSection.tsx`
- [ ] Scan shared UI primitives in `src/components/ui/*`

## Core Files to Understand
- `index.html`: minimal HTML shell + meta tags
- `src/main.tsx`: tracker injection timing and app mount
- `src/App.tsx`: all route entries
- `src/pages/Index.tsx`: above-fold vs below-fold rendering strategy
- `src/components/landing/HeroSection.tsx`: primary conversion entry point
- `src/index.css`: global tokens/utilities

## Performance and Tracking Checks
- [ ] Confirm trackers load (GA4, Meta, Clarity, Mouseflow, etc.)
- [ ] Verify no blocking tracker scripts were reintroduced in `index.html`
- [ ] Run Lighthouse/PageSpeed and record LCP/FCP/TTFB
- [ ] Confirm homepage CTA is visible and clickable on mobile

## Product Funnel Validation
- [ ] Submit hero email form with test email
- [ ] Verify validation behavior for invalid email
- [ ] Verify success toast appears on submission
- [ ] Confirm lead appears in destination sheet/tool

## First Safe Tasks for New Developer
- [ ] Add explicit analytics events for CTA click and form submit
- [ ] Improve hero copy variants behind simple flag
- [ ] Create a `reddit`-specific landing variant with message match
- [ ] Add lightweight monitoring note to docs after each deploy

## PR Quality Checklist
- [ ] Build passes (`npm run build`)
- [ ] No regression to homepage load path
- [ ] No unapproved third-party script additions in initial HTML
- [ ] Mobile layout checked for hero + CTA
- [ ] Conversion path manually tested end-to-end
