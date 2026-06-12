# Nivarra

A wellness platform for women navigating menopause. Built to fill a gap that has existed too long.

---

## What this is

Nivarra is a digital health and wellness product built specifically for Indian women aged 38 to 65 who are in some stage of menopause. It covers daily health tracking, mental wellness, peer community, specialist access, a curated store, a recipe library, and a learning center — all in one place, without making the user feel like she is filling out a medical form.

The name comes from the Sanskrit word for shelter. That is the intention.

---

## Tech stack

Next.js 14 with App Router. TypeScript strict mode. Tailwind CSS with a custom design token system. ShadCN UI as the component primitive layer. Framer Motion for animation. Recharts for data visualisation. Supabase for database and storage. Clerk for authentication. Razorpay for payments. Resend for transactional email. PostHog for analytics. Sentry for error monitoring. Upstash Redis for rate limiting and caching. Pinecone for vector search. OpenAI GPT-4o for the Companion AI feature. Vercel for deployment.

---

## Getting started locally

Clone the repository.

```bash
git clone https://github.com/your-org/nivarra.git
cd nivarra
```

Install dependencies.

```bash
npm install
```

Copy the environment variable template and fill in your values.

```bash
cp .env.example .env.local
```

Every required variable is documented in `.env.example` with a description. You will need accounts and keys for Supabase, Clerk, Razorpay, Resend, PostHog, Sentry, Upstash, Pinecone, and OpenAI to run the full application locally. The application will fail to start if required variables are missing — this is intentional.

Run the development server.

```bash
npm run dev
```

Open `http://localhost:3000`.

---

## Database setup

Create a new Supabase project. Run the SQL migrations in `/supabase/migrations/` in order. Enable Row Level Security on all tables — the migrations include the RLS policies but you should verify them in the Supabase dashboard after running. Set up the Clerk webhook pointing to `your-domain/api/clerk/webhook` with the `user.created` and `user.updated` events selected.

---

## Building for production

```bash
npm run build
npm start
```

The build must complete with zero TypeScript errors and zero ESLint errors. If it does not, do not deploy.

---

## Deploying to Vercel

Connect the GitHub repository to a Vercel project. Add all environment variables from `.env.example` in the Vercel project settings — do not commit a `.env.production` file. Vercel will deploy automatically on push to `main`. Preview deployments are created for all pull requests.

---

## Project structure

```
app/                    page routes using next.js app router
components/             reusable ui components organised by domain
  dashboard/
  community/
  store/
  kitchen/
  education/
  mindspace/
  wellness/
  shared/
    illustrations/      custom svg illustration components
hooks/                  custom react hooks
lib/                    api clients and utility functions
  supabase/
  clerk/
  razorpay/
  resend/
  posthog/
  sentry/
  ai/
  config/
types/                  typescript interfaces and type definitions
styles/                 global css and tailwind config
emails/                 react email templates
supabase/
  migrations/           ordered sql migration files
public/                 static assets
```

---

## Documentation

PRD.md — product requirements and feature definitions
TechSpec.md — full technical specification
AppFlow.md — user flow and navigation logic
Design.md — design system, tokens, and component patterns
Schema.md — complete database schema with RLS policies
ImplementationPlan.md — phased build plan
Tracker.md — live implementation status
Rules.md — code, security, design, and content rules

---

## Security

All user health data is stored encrypted in Supabase with Row Level Security active on every table. The service role key never appears in client code. No card numbers or CVV values are stored — only Razorpay tokenisation references. Journal entries are encrypted at rest. Webhook events are signature-verified before any database writes. If you find a security vulnerability, contact support@nivarra.com directly and do not open a public issue.

---

## License

Proprietary. All rights reserved. This codebase is not open source.
