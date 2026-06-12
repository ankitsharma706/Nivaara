# Nivarra: Production Deployment Manual & CI/CD Pipelines

This document provides step-by-step assembly-line instructions to host, deploy, and scale Nivarra to a high-availability production environment.

---

## 🌩️ Vite Client-Side SPA Deployment on Vercel

Since Nivarra compiles to standalone, optimized static assets inside `/dist`, the easiest and most performant deployment path for the frontend client is directly on **Vercel**:

### 1. Link Your GitHub Repository
1. Push your Nivarra source directory to your **GitHub** account.
2. Sign in to the [Vercel Dashboard](https://vercel.com) and click **Add New** -> **Project**.
3. Import your Nivarra GitHub repository.

### 2. Configure Build Parameters
In the project import configuration cards, ensure the following parameters are populated:
- **Framework Preset**: `Vite` OR `Other`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

### 3. Deploy Environment Settings
Scroll down to the **Environment Variables** panel and add the corresponding keys specified inside `.env.example` with Prefix `VITE_` representing client variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_CLERK_PUBLISHABLE_KEY`
- `VITE_RAZORPAY_KEY_ID`
- `VITE_POSTHOG_KEY`
- `VITE_SENTRY_DSN`

Click **Deploy**. Vercel will build the clinical platform assets and generate a global, secure, high-speed edge CDN URL under 40 seconds!

---

## 🐳 Full-Stack Deployment (Vite + Express Backend) on Cloud Run

If you utilize the unified Node.js express APIs (`server.ts`) for Sentry telemetry interception, Resend Email dispatches, vector embeddings matching, or Upstash Redis security rate-limiter, deploy Nivarra to **Google Cloud Run** or **Vercel serverless**:

### 1. Build Production Container
The `Dockerfile` configures Nivarra to compile server assets:
```dockerfile
# Dockerfile
FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/src/lib/integrations ./src/lib/integrations
COPY --from=builder /app/src/types ./src/types
EXPOSE 3000
CMD ["npm", "start"]
```

### 2. Build and Push to Artifact Registry
```bash
gcloud builds submit --tag gcr.io/[PROJECT_ID]/nivarra-app .
```

### 3. Deploy with Managed Environment Variables
```bash
gcloud run deploy nivarra-app \
  --image gcr.io/[PROJECT_ID]/nivarra-app \
  --platform managed \
  --port 3000 \
  --set-env-vars="NODE_ENV=production,GEMINI_API_KEY=AIzaSy...,UPSTASH_REDIS_REST_URL=https://...,RESEND_API_KEY=re_..."
```

---

## 🛡️ Cloudflare Security & Origin Protections (Edge Shielding)

To defend Nivarra against malicious scrapers, spam daily log dispatches, or brute-force API requests, configure **Cloudflare** as a proxy layer:

1. **Proxy DNS Settings**: Add your Vercel or Cloud Run subdomain inside Cloudflare DNS dashboard, and toggle the orange cloud on (**Proxied**).
2. **Page Rules (Security Headers)**: Create security policy transforms to force secure cookies and standard clickjacking guards:
   - `Content-Security-Policy: default-src 'self' https: 'unsafe-inline' 'unsafe-eval' https://checkout.razorpay.com;`
   - `X-Frame-Options: SAMEORIGIN`
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
3. **WAF Rate Limiting Filtering**: Add a standard Rate Limiting Rule protecting `/api/companion` and `/api/payments/*`:
   - *Expression*: `(http.request.uri.path contains "/api/")`
   - *Action*: Block or Log if requests exceed 30 requests per minute from a single IP profile.

---

## 🤖 GitHub Actions CI/CD Pipeline

To ensure stable continuous deployments, copy this configuration definition into a file found at `.github/workflows/deploy.yml`:

```yaml
name: Nivarra Continuous Integration

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build_and_lint:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v3

      - name: Setup Node runtime environment
        uses: actions/setup-node@v3
        with:
          node-size: '18'
          cache: 'npm'

      - name: Install Project Dependencies
        run: npm ci

      - name: Ensure Code Compilation Cleanliness
        run: npm run lint

      - name: Build Optimized Assets
        run: npm run build
```

---

## 📈 Clinical Launch Checklist Before Live Deactivation
1. [ ] **Supabase RLS Enabled**: Confirm policies verify matching patient records.
2. [ ] **Clerk Webhooks bound**: Verify user triggers set database nodes correctly.
3. [ ] **Razorpay Live mode on**: Switch credential key prefixes from `rzp_test_` to `rzp_live_`.
4. [ ] **Gemini API locked**: Remove experimental models and lock `gemini-3.5-flash` for high response speed.
5. [ ] **Redis Limit Verified**: Confirm Upstash client does not rate-limit local medical care partners.
