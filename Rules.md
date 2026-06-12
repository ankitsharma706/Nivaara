# Rules.md — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Purpose

This file defines the non-negotiable rules for every contributor to the Nivarra codebase. These rules exist to protect user health data, maintain design consistency, keep the codebase readable and debuggable, and ensure the application remains deployable at all times. Violations of security rules are treated as critical issues and block all merges until resolved.

---

## Security Rules

The Supabase service role key must never appear in any client-side code, any component file, any hook, or any file that is imported by a client component. It may only be used in Next.js API route handlers and Server Components where the rendering happens server-side. Violation of this rule constitutes a critical security incident.

The Razorpay Key Secret and Webhook Secret must never appear in any client-side code. Payment order creation and webhook verification happen only in API route handlers.

The OpenAI API key must never appear in any client-side code. All OpenAI calls happen only in API route handlers.

No user health data is ever logged to the browser console, to Sentry breadcrumbs, or to PostHog events. Log only event names and anonymised metadata. For example, PostHog may receive the event "body_log_submitted" but must never receive the log values themselves.

Razorpay webhook events must be signature-verified using HMAC SHA256 before any database write is triggered. An unverified webhook must return HTTP 400 and no database writes must occur.

No full card numbers, CVV values, or card expiry dates are ever stored in Supabase. Only Razorpay tokenisation references are stored in the `saved_cards` table.

All Supabase tables must have Row Level Security enabled. A pull request that adds a new table without a corresponding RLS policy will be rejected.

The `journal_entries.entry_text` column must remain encrypted at rest. No code may read journal entry content without the authenticated user's session.

The `research_submissions` table is write-only for users. No user-facing code may read from this table. Data export is the exclusive responsibility of the admin service role.

Clerk webhook events must be verified using the Svix webhook signing secret before any database operation is performed.

All environment variables must be validated on application startup. If a required environment variable is missing in production, the application must fail to start rather than run in a broken state. Use a startup validation function in `lib/config/validateEnv.ts` that checks all required keys.

---

## Code Quality Rules

TypeScript strict mode is enabled. `any` type is not permitted anywhere in the codebase. Use `unknown` and narrow with type guards. If an external library returns `any`, wrap it in a typed utility function immediately.

All API responses must be validated using Zod schemas at the network boundary before the data enters application logic. Unvalidated external data must never be passed to the database or rendered to the UI.

No hardcoded colour values, spacing values, or font size values may appear in component code. All values must reference Tailwind design tokens. If a value is not in the token system, add it to `tailwind.config.ts` rather than hardcoding it.

No hardcoded user-facing strings may appear in component code for text that appears in the UI. All UI strings are defined in language resource files in `/lib/i18n/` and referenced by key. This rule prepares the codebase for future vernacular expansion without requiring component rewrites.

No component file may exceed 300 lines. If a component grows beyond 300 lines, extract sub-components or custom hooks.

All custom hooks must be prefixed with `use` and placed in `/hooks`. All API client functions must be placed in `/lib`. All TypeScript interfaces and types must be placed in `/types`.

No magic numbers may appear in business logic code. Name constants descriptively and define them at the top of the file or in a shared constants file.

All asynchronous operations must have explicit error handling. No unhandled promise rejections. All try-catch blocks must send caught errors to Sentry via `Sentry.captureException`.

---

## Design Rules

No sharp corners anywhere in the interface. Every visible element has a minimum border radius of 8px. This rule has no exceptions.

No external borders on icon containers, notification bells, or badge elements. Borders on these elements create a boxy, clinical appearance inconsistent with the Nivarra design language. Use background colour differentiation and shadow instead.

No emoji may appear in the UI. Custom SVG illustration components in `/components/shared/illustrations/` are the only permitted illustrative elements. Phosphor Icons are the only permitted icon elements.

The Companion AI interface opens only via the floating circular button. It must not auto-open, render inline, or appear as a navigation item.

The demo user placeholder must use the name Demo User and the email demo@nivarra.com. No other placeholder names or emails may appear in committed code.

No `!important` declarations in any CSS or Tailwind class. If specificity issues require it, restructure the component hierarchy instead.

Dark mode must be verified for every new component before the pull request is merged. A component that looks correct in light mode but breaks in dark mode is an incomplete component.

All animations must respect `prefers-reduced-motion`. Use `useReducedMotion()` from Framer Motion in any component that includes motion.

---

## Git Rules

No commits may be made directly to `main`. All changes go through pull requests with at least one approved review.

Commit messages must be written in the imperative present tense and describe what the commit does, not what was done. "add dashboard greeting card" not "added dashboard greeting card."

No secrets, API keys, or environment variable values may appear in any committed file. The `.gitignore` must be respected. If a secret is accidentally committed, treat it as a security incident, rotate the key immediately, and clean the git history.

Pull request descriptions must reference the relevant phase and task from `ImplementationPlan.md` and update `Tracker.md` as part of the same commit.

No pull request introducing new dependencies may be merged without a note in the PR description explaining what the dependency does and why an existing dependency or native solution was insufficient.

---

## Content Rules

All medical content published in the Education Center must be reviewed and approved by a member of the Nivarra clinical advisory board before the `is_published` flag is set to true in the database. No medical article may be published by a developer or product team member without clinical review.

The Companion AI system prompt must not be modified without review by the clinical advisory board. The system prompt defines the boundaries of what the AI will and will not say about health topics and routing to professional help.

Recipe clinical benefit callouts must be reviewed by a clinical nutritionist before the recipe `is_published` flag is set to true. Clinical benefit language must be accurate and not make unsubstantiated therapeutic claims.
