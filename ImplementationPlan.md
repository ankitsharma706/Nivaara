# ImplementationPlan.md — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Overview

The implementation is divided into six phases. Each phase must be completed and reviewed before the next begins. No phase is started with unresolved blocking issues from the previous phase. The tracker.md file is the live status document updated as tasks complete.

---

## Phase 0 — Foundation Setup

Estimated duration: 2 to 3 days.

Initialize the Next.js 14 project with the App Router using `create-next-app` with TypeScript and Tailwind CSS. Configure TypeScript strict mode in `tsconfig.json`. Set up ESLint with the Next.js recommended config and add `@typescript-eslint/recommended` rules. Configure Prettier with single quotes, no semicolons, and 2-space indent. Set up the GitHub repository with branch protection on `main`. Create the `.env.local` file from `.env.example` and populate all required keys. Configure Vercel project with environment variables. Set up the Tailwind design token configuration in `tailwind.config.ts` with all Nivarra colour tokens, spacing, radius, shadow, and typography extensions. Install and configure all core dependencies: Framer Motion, Recharts, Phosphor Icons React, ShadCN UI, Clerk Next.js, Supabase JS, Razorpay, Resend, Sentry, PostHog, Upstash Ratelimit, Pinecone, and OpenAI. Create the global `globals.css` with all CSS custom properties for the colour token system. Load Plus Jakarta Sans and Instrument Serif via `next/font/google` in the root layout. Set up the `GradientBackground` component with the five-state Framer Motion animation. Verify that `npm run build` completes without errors before proceeding.

---

## Phase 1 — Authentication and Onboarding

Estimated duration: 2 to 3 days.

Implement Clerk authentication with the Next.js App Router integration. Configure `middleware.ts` to protect all authenticated routes. Set up the Clerk webhook at `/api/clerk/webhook` to sync user creation and update events to the Supabase `users` table using the service role key, verified with the Clerk webhook signing secret. Build the pre-login landing page at `/` as a full-page scroll experience over the `GradientBackground` with the hero section, symptom awareness grid, stories and resources editorial grid, government schemes section, free resources strip, and amber helpline banner. Implement the Clerk sign-up and sign-in modals as overlays on the landing page. Build the multi-step onboarding flow at `/onboarding` with five steps, progress indicator, and Supabase profile write on completion. Trigger the Resend welcome email from the onboarding completion API route. Verify redirect flows for sign-up to onboarding, onboarding completion to dashboard, and sign-in to dashboard.

---

## Phase 2 — Core Shell and Dashboard

Estimated duration: 3 to 4 days.

Build the `AppShell` layout component with the responsive left sidebar, bottom tab bar for mobile, and fixed top navigation bar. Implement the seven navigation items using React Router `NavLink` with active state styles. Implement the `GradientBackground` tint band behind the navigation. Build the `Get Support` amber button with the helpline modal. Build the Dashboard page with the greeting card, four metric tracker cards, wellness trend chart using Recharts, and daily nutrition spotlight card. Implement the `LogNowFAB` floating button and `LogEntryModal` for quick daily logging. Build the `NotificationBell` component with the unread count overlay chip, no external border, and the dropdown panel. Build the user avatar dropdown with the Settings link and Sign Out option. Set up Sentry error boundaries on the root layout and all route page components. Set up PostHog provider in the root layout.

---

## Phase 3 — Wellness Path and Mindspace

Estimated duration: 4 to 5 days.

Build the Wellness Path page with the horizontal tab strip and four sub-route panels. Implement `DailyRituals` with the card stack, pose guide modals, breath pacer SVG animator, and pelvic floor timer. Implement `BodyJournal` with the full symptom logging form, multi-line Recharts trend charts, and `jsPDF` monthly health summary export. Implement `LabRecord` with the input form, reference range display, and per-parameter charts. Implement `Milestones` with the badge wall and Framer Motion unlock animations. Build the Mindspace page with the five module cards grid. Implement `MoodScreening` multi-step form with result paragraph output. Implement the `CompanionChatButton` floating circular component with the custom smiley illustration, visible only on the Mindspace route. Build the `CompanionChatModal` with the chat interface, OpenAI GPT-4o integration at `/api/ai/companion`, and Supabase message history storage. Implement `GroundingSessions` with audio player and content recommendation carousel. Implement `WellnessJournal` with encrypted Supabase write and rotating prompt display. Implement `DailyInsight` three-question quiz with anonymous Supabase insert. Build the Entertainment and Suggestions panel within Mindspace with mood-matched film, series, and video cards. Implement the full-gradient Mindspace page background with frosted glass card overlays.

---

## Phase 4 — Community and Store

Estimated duration: 4 to 5 days.

Build the Community page with the five-tab strip. Implement the Circles directory, circle feed route, threaded posts, anonymous posting toggle, and custom reaction icons. Implement the Specialists directory with booking modal, seven-day calendar component, and in-app video consultation launch. Implement NGO Directory, Insurance Navigator, and My Sessions list views. Build the Nivarra Store page with the editorial hero banner, category tab strip, product grid, product detail modal, cart drawer using Zustand store, and wishlist functionality. Implement Razorpay Checkout with order creation at `/api/payments/create-order`, webhook verification at `/api/payments/webhook`, and transaction record writes. Implement Resend purchase confirmation email triggered from the webhook handler. Build the saved cards management interface in Settings using Razorpay tokenisation references only.

---

## Phase 5 — Kitchen, Education, and Settings

Estimated duration: 3 to 4 days.

Build Satvik Kitchen with the search and filter bar, recipe grid, recipe detail modal, meal plan save functionality, and Recharts-free clinical benefit callout cards. Build the Education Center with the Vogue India style asymmetric editorial grid for Guides, video card grid for Videos, weekly-rotating expert tips for Expert Perspectives, and the Research Voices data wall with the voluntary submission form. Build the full Settings section with Profile form, Journey Settings panel, Appearance panel with seven theme previews and live theme switching, Notifications panel with granular toggles, Care Circle panel with consent flow, Saved Cards panel, Language toggle, Nivarra Plus management panel, and Data and Privacy panel with PDF export and account deletion flow. Implement the Razorpay subscription flow for Nivarra Plus with the upgrade modal, payment processing, and `is_premium` flag update in Supabase. Implement dark mode with the Tailwind `class` strategy and the `ThemeProvider` context with localStorage persistence.

---

## Phase 6 — Performance, Security, and Production Readiness

Estimated duration: 2 to 3 days.

Implement Upstash Redis rate limiting on all public API routes using the sliding window algorithm. Implement search caching in Upstash Redis for specialist directory, recipe listing, article listing, and product catalogue responses. Set up Pinecone index and embed all articles, recipes, and specialist profiles using `text-embedding-3-small`. Implement semantic search in the global search bar using Pinecone query results. Run `@next/bundle-analyzer` and resolve any unexpectedly large client bundles. Audit all `next/image` usage for explicit width, height, and priority attributes. Verify Lighthouse Performance score of 90 or above on mobile for all primary routes. Run a full WCAG AA colour contrast audit in both light and dark mode. Verify all Clerk RLS policies are active and tested with both authenticated and unauthenticated Supabase client calls. Remove all hardcoded values, verify all environment variables are in `.env.example`, and verify no secrets appear in the git history. Complete the GitHub README with setup instructions and deployment documentation. Run `npm run build` one final time and verify zero TypeScript errors and zero ESLint errors.
