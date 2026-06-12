# TechSpec — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Technology Stack

**Framework**
Next.js 14 using the App Router. All page-level components default to React Server Components unless client interactivity is required, in which case the "use client" directive is applied at the smallest possible component boundary to preserve server rendering benefits across the maximum surface area of the application.

**Language**
TypeScript with strict mode enabled throughout. No use of `any` type. All API responses typed via Zod schemas validated at the network boundary before data reaches application logic.

**Styling**
Tailwind CSS v3 with a fully customised design token configuration defined in `tailwind.config.ts`. All colours, spacing, border-radius values, box shadows, and font sizes are defined as named tokens under `theme.extend`. No hardcoded colour or spacing values anywhere in component code. Dark mode implemented using Tailwind's `class` strategy with the active class toggled via a `ThemeProvider` context stored in localStorage and applied to the root `html` element.

**Component Library**
ShadCN UI as the base component system, with all components fully restyled to Nivarra's design token system. No ShadCN default styles visible in the production interface. Custom components built on top of ShadCN primitives wherever the design requires deviation from default behaviour.

**Animation**
Framer Motion for all page transitions, modal entrances, card reveals, floating button interactions, milestone celebration sequences, and the Companion AI button pulse animation. All animations respect the `prefers-reduced-motion` media query via `useReducedMotion()`.

**Data Visualisation**
Recharts for all charts including the Harmony Score area chart on the Dashboard, multi-line symptom trend charts in Body Journal, per-parameter line charts in Lab Record, and bar charts in Mood Screening results. All chart colours use the active theme accent CSS variable.

**Authentication**
Clerk handling email and password login, Google Sign-In, session management, and protected route middleware. The Clerk middleware runs at the Next.js edge layer via `middleware.ts` at the project root, protecting all routes under `/dashboard`, `/wellness`, `/mindspace`, `/community`, `/store`, `/kitchen`, `/education`, `/settings`, and `/api` except for explicitly public routes. Role-based access distinguishes standard users from verified specialist users and Nivarra admin users.

**Database**
Supabase PostgreSQL with Row Level Security enabled on every table without exception. The Supabase service role key is used only in server-side API routes and server components, never exposed to the client. The anon key is used only for public read operations on explicitly public tables. All sensitive health data columns are encrypted at rest using Supabase Vault where column-level encryption is supported.

**File Storage**
Supabase Storage for all user-uploaded files including profile images, specialist introduction videos, article cover images, and recipe photographs. Storage buckets are configured with RLS policies matching the database table policies for their respective domains.

**Payments**
Razorpay Checkout supporting UPI, credit cards, debit cards, net banking, and wallets. The Razorpay Key ID is exposed to the client via `NEXT_PUBLIC_RAZORPAY_KEY_ID`. The Key Secret and Webhook Secret are server-only environment variables never exposed to the client. All payment order creation happens in a server-side API route at `/api/payments/create-order`. Webhook events are verified using HMAC SHA256 signature validation in a dedicated API route at `/api/payments/webhook` before any database writes are performed.

**Email**
Resend for all transactional emails. Email templates are built as React Email components in `/emails`. Sending logic is isolated in `/lib/resend/sendEmail.ts`. Emails sent include welcome on signup, password reset, Nivarra Plus purchase confirmation, specialist booking confirmation, support ticket confirmation, and contact form notification to admin.

**Analytics**
PostHog for user activity tracking, feature usage, funnel analytics, conversion tracking, and retention tracking. The PostHog provider wraps the application in the root layout with the `NEXT_PUBLIC_POSTHOG_KEY` initialised client-side. Server-side PostHog events are sent via the Node.js PostHog client in API routes where server-side event capture is required.

**Error Monitoring**
Sentry for frontend errors, API route errors, server component errors, and performance monitoring. Sentry is initialised via `sentry.client.config.ts`, `sentry.server.config.ts`, and `sentry.edge.config.ts`. Source maps are uploaded to Sentry on each production build using the Sentry Vercel integration. The `withSentryConfig` wrapper is applied in `next.config.ts`.

**Caching and Rate Limiting**
Upstash Redis for rate limiting public API endpoints, caching frequently accessed data including specialist directory listings, recipe listings, article listings, and product catalogue, and for session-level optimisations. Rate limiting is implemented using the `@upstash/ratelimit` library with a sliding window algorithm. Cache invalidation is triggered by the relevant mutation API routes.

**AI Search and Semantic Capabilities**
Pinecone vector database storing embeddings for articles, recipes, specialist profiles, and community posts. Embeddings are generated using OpenAI `text-embedding-3-small` and upserted to Pinecone via a server-side indexing route. Semantic search powers the global search bar, recipe symptom-based search, and the Companion AI's context retrieval layer.

**Companion AI**
OpenAI GPT-4o accessed via the OpenAI Node.js SDK in a server-side API route at `/api/ai/companion`. The system prompt defines Nivarra's companion persona as warm, validating, non-diagnostic, and always routing to experts or the helpline when clinical concerns are detected. Conversation history is stored per session in Supabase `companion_messages` and sent as message history on each API call. The AI never initiates conversation and is only accessible via the floating circular button in the Mindspace section.

**Edge Security**
Cloudflare sits in front of the Vercel deployment handling DDoS protection, bot management, and security headers. Security headers including `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Strict-Transport-Security`, and `Referrer-Policy` are set both in Cloudflare Page Rules and as Next.js `headers()` configuration in `next.config.ts` for defence in depth.

**Deployment**
Vercel with automatic deployments on push to the `main` branch via GitHub integration. Preview deployments on all pull requests. Environment variables managed in Vercel project settings, not in committed files. `npm run build` must complete with zero TypeScript errors and zero ESLint errors before any deployment is considered valid.

**Version Control**
GitHub repository with branch protection on `main` requiring at least one approved pull request review before merge. All secrets removed from source code. `.gitignore` excludes `.env.local`, `.env.production`, `.next`, `node_modules`, and all generated files. A `.env.example` file documents every required environment variable with a description but no values.

---

## Environment Variables

All environment variables are documented in `.env.example` at the project root. The full set required for production is listed below with their purposes.

`NEXT_PUBLIC_APP_URL` is the canonical application URL used in email links and OG metadata.
`NEXT_PUBLIC_APP_NAME` is set to Nivarra.
`NODE_ENV` is set to production in Vercel automatically.
`NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are the public Supabase credentials used in client-side queries.
`SUPABASE_SERVICE_ROLE_KEY` is the privileged Supabase key used only in server-side routes and must never appear in any client bundle.
`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` are the Clerk authentication credentials.
`NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`, `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL`, and `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` configure Clerk routing.
`NEXT_PUBLIC_RAZORPAY_KEY_ID` is the Razorpay public key for checkout initialisation.
`RAZORPAY_KEY_SECRET` and `RAZORPAY_WEBHOOK_SECRET` are server-only Razorpay credentials.
`RESEND_API_KEY` and `EMAIL_FROM` are the Resend credentials and verified sender address.
`NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` initialise PostHog on the client.
`NEXT_PUBLIC_SENTRY_DSN` and `SENTRY_AUTH_TOKEN` configure Sentry error monitoring.
`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` connect to the Upstash Redis instance.
`PINECONE_API_KEY`, `PINECONE_ENVIRONMENT`, and `PINECONE_INDEX_NAME` connect to the Pinecone vector database.
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ZONE_ID` are used for programmatic Cloudflare configuration.
`NEXT_PUBLIC_STORAGE_BUCKET` is the Supabase Storage bucket name for public assets.
`SUPPORT_EMAIL` and `ADMIN_EMAIL` are internal routing addresses for support and admin notifications.
`OPENAI_API_KEY` is the OpenAI API key used for GPT-4o Companion AI and embedding generation, server-side only.

---

## Performance Requirements

All pages must achieve a Lighthouse Performance score of 90 or above on mobile. Largest Contentful Paint must be under 2.5 seconds on a 4G connection. All route-level components use `React.lazy` where client components require code splitting. All images use `next/image` with explicit `width`, `height`, and `priority` attributes on above-the-fold images. Font loading uses `next/font` with `display: swap`. The bundle analyser is run on each significant dependency addition using `@next/bundle-analyzer`.

---

## Accessibility Requirements

All interactive elements carry `aria-label` attributes. All form inputs have associated `<label>` elements. Colour contrast meets WCAG AA across all text-background combinations in both light and dark modes. Keyboard navigation works across all modal dialogs, dropdown menus, and tab strips. Focus trapping is implemented in all modal overlays using the ShadCN `Dialog` primitive's built-in focus management.
