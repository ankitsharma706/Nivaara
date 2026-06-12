# Nivarra: Medically-Informed, Community-Supported Menopause Transition Assistant

Nivarra is a highly polished, culturally tailored menopause transition assistant designed for women (aged 38–65) managing perimenopause, active menopause, and post-menopause. Crafted with a premium, high-contrast Editorial Aesthetic, Nivarra provides holistic Ayurvedic remedies, clinical laboratory reports logging, dynamic Harmony Score computation, a reflective mindful journal, and support communities.

This repository is optimized for **development sandboxing**, **SaaS scale-up**, and is **100% production-ready** for deployment using Next.js, Clerk, Supabase, Razorpay, Resend, PostHog, Sentry, Upstash Redis, and Pinecone!

---

## 🏗️ Architectural Overview & Integration Matrix

The codebase utilizes a dual-capability architecture designed to run as a single-page full-stack Express+Vite application inside sandboxes, which can be seamlessly migrated/exported to Next.js (App Router). 

All major SaaS integrations are written as **lazy-initialized modules** (`src/lib/integrations/*`) with secure, elegant runtime fallbacks:
1. **Database & Storage (Supabase)**: Live cloud sync of logs, clinical labs, journals and profiles. Falls back securely to local storage when inactive.
2. **User Authentication (Clerk)**: Multi-social login (Email, Google) matching Clerk JWTs. Falls back to immediate local sandbox clinical profiles when deactivated.
3. **Payments (Razorpay Checkout)**: Native dynamic script-loading of India's leading payment gateway supporting UPI, Netbanking, Cards, and Wallets. Falls back to simulated sandbox tracking when toggled.
4. **Transactional Emails (Resend)**: Handles automated clinical registrations, welcome packets and purchase invoices. Logs safely to server consoles when offline.
5. **Caching & Security (Upstash Redis)**: Restricts API abuse and rate-limits the Gemini AI Companion engine.
6. **AI Vector Database (Pinecone)**: Generates 768-dimension semantic embeddings via Gemini (`text-embedding-004`) to query Ayurvedic remedy inventories.

---

## 🛠️ Repository File Structure

```bash
├── server.ts                 # Full-stack backend Express server with Sentry, Redis, and APIs
├── vite.config.ts            # Vite asset compiling pipelines
├── package.json              # Direct deployment lock entries
├── .env.example              # Comprehensive production environment definitions
├── supabase/
│   └── schema.sql            # Core database schema, indices, & Row Level Security (RLS) rules
├── src/
│   ├── main.tsx              # React mounting entry point
│   ├── App.tsx               # Primary router & view controller
│   ├── app/                  # Main platform modules & pages
│   │   ├── DashboardPage.tsx # Clinical stats & somatic stretches
│   │   ├── StorePage.tsx     # Ayurvedic Remedies store with Razorpay
│   │   ├── WellnessPage.tsx  # Daily comfort logs, lab panels, & Harmony Scores
│   │   ├── MindspacePage.tsx # Mindful reflective journal with prompts
│   │   └── SettingsPage.tsx  # Secure clinical records configuration
│   ├── lib/
│   │   ├── dbStore.ts        # Modular Local offline-first data manager
│   │   └── integrations/     # Multi-SaaS production adapters
│   │       ├── clerk.ts      # Clerk Auth bridge
│   │       ├── supabase.ts   # Supabase Client CRUD
│   │       ├── razorpay.ts   # Razorpay checkout modal triggers
│   │       ├── resend.ts     # Resend email triggers
│   │       ├── redis.ts      # Upstash Redis rate limiter
│   │       └── pinecone.ts   # Pinecone Vector Search
│   └── types/
│       └── index.ts          # Safe shared typescript interface schemas
```

---

## 🚀 Native Local Development Setup

### 1. Prerequisites
- **Node.js** v18+ 
- **npm** v9+

### 2. Installations
Install base dependencies:
```bash
npm install
```

### 3. Create Environment Configuration
Copy the template configuration file:
```bash
cp .env.example .env
```
Update `.env` with your active API keys.

### 4. Boot Dev Server
Runs both Vite frontend assets compilation and the Express API server on unified port `3000`:
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### 5. Compile Build
Performs a strict TypeScript compilation (`tsc`) and bundles optimized production assets into `/dist`:
```bash
npm run build
```

---

## 💎 Production Stack Deployment Guide

### 📂 1. Database Setup (Supabase)
1. Setup a free project on [Supabase Console](https://database.new).
2. Grab your **Supabase URL** and **Anon Secret Key** from Settings -> API.
3. Open **SQL Editor** in Supabase dashboard and run the code found in:
   `supabase/schema.sql`
   This automatically provisions the clinical tables, sets high-performance indices, and configures Row Level Security (RLS) to restrict unauthorized access.

### 🔐 2. Auths Setup (Clerk)
1. Initialize an app on the [Clerk Dashboard](https://dashboard.clerk.com).
2. Toggle **Email** and **Google** under User Management -> Authentication Providers.
3. Grab your Publishable and Secret Keys and populate:
   `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` & `CLERK_SECRET_KEY`

### 💳 3. Payments Gateway Setup (Razorpay)
1. Sign up on [Razorpay Dashboard](https://dashboard.razorpay.com).
2. Generate API Keys under Settings -> API Keys (test mode or live mode).
3. Bind your Key ID to `NEXT_PUBLIC_RAZORPAY_KEY_ID` in your deployment configs.

### 📧 4. Transactional Emails (Resend)
1. Register on [Resend](https://resend.com) and authenticate your custom domain.
2. Generate an API Token and bind `RESEND_API_KEY`.
3. Welcome triggers, support tickets, and checkout invoices will send automatically.

---

## 🔐 Environment Variables Blueprint

Ensure these credentials are fully set in your target hosting environment (Vercel, Cloud Run, Cloudflare):

| Variable Name | Description | Example / Format |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Generates empathetic companion replies | `AIzaSy...` |
| `NEXT_PUBLIC_SUPABASE_URL` | Endpoint url pointing to active Supabase | `https://your-proj.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public access key for client queries | `eyJhbGci...` |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk credentials for frontend auth | `pk_test_...` |
| `CLERK_SECRET_KEY`| Clerk credentials for backend session validations | `sk_test_...` |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Key for initializing Razorpay modal | `rzp_live_...` |
| `RAZORPAY_KEY_SECRET` | Backend verification key | `your_secret...` |
| `RESEND_API_KEY` | Token for ResendTransactional deliveries | `re_...` |
| `UPSTASH_REDIS_REST_URL` | Endpoint for high-speed rate-limiting | `https://...upstash.io` |
| `UPSTASH_REDIS_REST_TOKEN` | Auth token for Redis serverless commands | `your_token` |
| `NEXT_PUBLIC_POSTHOG_KEY` | Frontend tracking hook | `phc_...` |
| `NEXT_PUBLIC_SENTRY_DSN`| Live dashboard error tracing | `https://sentry...` |

---

## 🤝 Clinical Platform Code Standards
- **Strong Types Only**: All interfaces are defined cleanly in `/src/types/index.ts`. No implicit `any` variables permitted.
- **Atomic Components**: Avoid monolithic components; sub-widgets are modularly declared.
- **Accented Themes**: Fully supports high-contrast Light and Dark rendering modes styled elegantly with responsive Tailwind margins.
