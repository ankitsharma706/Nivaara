# Tracker.md — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## How to Use This File

This file is the live implementation status tracker. Update the status of each task as work progresses. Valid status values are: todo, in-progress, done, blocked. If a task is blocked, add a brief note on what is blocking it directly below the task line. This file is updated by the development team at the end of each working session.

---

## Phase 0 — Foundation Setup

next.js project initialised with app router typescript tailwind — todo
typescript strict mode configured — todo
eslint prettier configured — todo
github repository created with branch protection — todo
env.local populated from env.example — todo
vercel project configured with environment variables — todo
tailwind design token configuration complete — todo
all core dependencies installed — todo
globals.css with css custom properties complete — todo
plus jakarta sans and instrument serif loaded via next/font — todo
GradientBackground component built and tested — todo
npm run build passing with zero errors — todo

---

## Phase 1 — Authentication and Onboarding

clerk next.js integration configured — todo
middleware.ts protecting all authenticated routes — todo
clerk webhook syncing to supabase users table — todo
pre-login landing page hero section — todo
pre-login landing page symptom awareness grid — todo
pre-login landing page stories and resources editorial grid — todo
pre-login landing page government schemes section — todo
pre-login landing page free resources strip — todo
pre-login landing page amber helpline banner — todo
clerk sign-up modal over gradient background — todo
clerk sign-in modal over gradient background — todo
onboarding step 1 display name and salutation — todo
onboarding step 2 date of birth — todo
onboarding step 3 menopause stage selection — todo
onboarding step 4 primary concerns symptom chips — todo
onboarding step 5 open text hope field — todo
onboarding completion supabase profile write — todo
onboarding completion resend welcome email — todo
redirect flows verified sign-up to onboarding to dashboard — todo

---

## Phase 2 — Core Shell and Dashboard

AppShell layout component built — todo
left sidebar 240px with seven nav items — todo
sidebar collapses to 64px icon rail on tablet — todo
bottom tab bar renders on mobile — todo
gradient tint band behind navigation bar — todo
Get Support amber button and helpline modal — todo
Dashboard greeting card with dynamic contextual note — todo
four metric tracker cards with animations — todo
wellness trend recharts area chart with 7d 30d toggle — todo
daily nutrition spotlight card — todo
LogNowFAB floating button — todo
LogEntryModal with all log fields — todo
NotificationBell with unread count chip no border — todo
notification dropdown panel with styled cards — todo
user avatar dropdown with settings link and sign out — todo
sentry error boundaries on root layout and all routes — todo
posthog provider in root layout — todo

---

## Phase 3 — Wellness Path and Mindspace

Wellness Path page with horizontal tab strip — todo
DailyRituals card stack with pose guide modals — todo
breath pacer svg animator — todo
pelvic floor guided timer — todo
BodyJournal symptom logging form — todo
BodyJournal multi-line recharts trend charts — todo
BodyJournal monthly health summary jsPDF export — todo
LabRecord input form with reference ranges — todo
LabRecord per-parameter recharts charts — todo
Milestones badge wall with framer motion unlock — todo
Mindspace page five module cards grid — todo
MoodScreening multi-step form and result card — todo
CompanionChatButton floating circular on mindspace route only — todo
CompanionChatModal chat interface — todo
openai gpt-4o integration at api/ai/companion — todo
companion message history in supabase — todo
GroundingSessions audio player and content carousel — todo
WellnessJournal encrypted write and rotating prompt — todo
DailyInsight quiz with anonymous supabase insert — todo
Entertainment and Suggestions mood-matched panel — todo
Mindspace full-gradient background with frosted card overlays — todo

---

## Phase 4 — Community and Store

Community page with five-tab strip — todo
Circles directory grid — todo
Circle feed route with threaded posts — todo
anonymous posting toggle — todo
custom reaction icons heart sun leaf — todo
Specialists directory with booking modal — todo
seven-day calendar component in booking modal — todo
in-app video consultation launch — todo
NGO Directory tab — todo
Insurance Navigator tab with eligibility checker — todo
My Sessions list view — todo
Nivarra Store editorial hero banner — todo
category tab strip and product grid — todo
ProductDetailModal — todo
cart drawer with zustand store — todo
wishlist functionality — todo
razorpay order creation at api/payments/create-order — todo
razorpay webhook verification at api/payments/webhook — todo
transaction record writes in supabase — todo
resend purchase confirmation email from webhook — todo
saved cards management in settings — todo

---

## Phase 5 — Kitchen, Education, and Settings

Satvik Kitchen search and filter bar — todo
recipe grid and recipe detail modal — todo
meal plan save functionality — todo
Education Center guides asymmetric editorial grid — todo
article detail page at education/guides/slug — todo
Education Center videos grid with hover play — todo
Expert Perspectives rotating tips — todo
Research Voices data wall and submission form — todo
Settings Profile form with all field groups — todo
Settings Journey Settings panel — todo
Settings Appearance panel with seven theme previews — todo
live theme switching via css custom property — todo
Settings Notifications panel with granular toggles — todo
Settings Care Circle panel with consent flow — todo
Settings Saved Cards panel — todo
Settings Language toggle — todo
Settings Nivarra Plus management panel — todo
Settings Data and Privacy panel with pdf export — todo
account deletion flow — todo
razorpay subscription flow for nivarra plus — todo
is_premium flag update in supabase post-payment — todo
dark mode with tailwind class strategy — todo
ThemeProvider context with localStorage persistence — todo

---

## Phase 6 — Performance, Security, and Production Readiness

upstash redis rate limiting on all public api routes — todo
search caching in upstash redis — todo
pinecone index created and populated — todo
article recipe specialist embeddings generated — todo
semantic search in global search bar — todo
next/bundle-analyzer run and bundles optimised — todo
next/image audit for width height priority — todo
lighthouse mobile score 90 or above on all primary routes — todo
wcag aa colour contrast audit light and dark mode — todo
supabase rls policies verified and tested — todo
hardcoded values removed — todo
env.example complete and accurate — todo
no secrets in git history verified — todo
github readme with setup and deployment instructions — todo
npm run build zero typescript errors zero eslint errors — todo
