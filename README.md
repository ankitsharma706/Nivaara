# Nivarra: Care Beyond The Pause

Nivarra is a digital wellness platform designed to support women navigating perimenopause, menopause, and post-menopause through personalized health tracking, expert guidance, community support, wellness resources, and evidence-informed lifestyle recommendations.

The platform combines health monitoring, educational resources, specialist access, wellness programs, community engagement, and secure medical record management within a single user-centric ecosystem.

---

## Vision

To make menopause support accessible, personalized, stigma-free, and technology-enabled for every woman.

---

## Core Features

### Wellness Hub
Track daily health signals and wellness indicators including:

- Pain levels
- Sleep quality
- Energy levels
- Mood tracking
- Joint comfort
- Hydration
- Physical activity
- Wellness milestones

---

### Mindspace

A dedicated mental wellness section providing:

- Guided relaxation exercises
- Breathing sessions
- Journaling tools
- Educational videos
- Wellness content
- Personalized recommendations

---

### Community Forum

A safe and moderated space for users to:

- Share experiences
- Participate in discussions
- Learn from community stories
- Connect with others on similar journeys

---

### Specialist Support

Users can:

- Browse certified specialists
- View specialist profiles
- Book sessions
- Access consultation history
- Receive expert guidance

---

### Wellness Store

Curated wellness products with:

- Advanced filtering
- Product ratings
- Product comparisons
- Wishlist support
- Shopping cart
- Razorpay payments

Categories include:

- Wellness Essentials
- Sleep Support
- Nutrition
- Relaxation
- Intimate Care
- Fitness

---

### Premium Benefits

Premium users receive access to:

- Specialist consultations
- Medical reports
- Health record management
- Wellness insights
- Advanced analytics
- Additional educational resources

---

### Medical Reports

Secure health record management including:

- Medical conditions
- Allergy tracking
- Medication records
- Consultation history
- Wellness trends
- Downloadable PDF reports
- Structured JSON exports

---

## Accessibility

Nivarra is designed with:

- Responsive layouts
- Mobile-first experience
- Keyboard navigation support
- Dark Mode
- Light Mode
- High-contrast interfaces
- Accessible typography

---

## Authentication

Secure authentication powered by:

- Clerk Authentication
- Google Sign-In
- Email Login
- Mobile Number Login
- Session Management

---

## Technology Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- ShadCN UI

### Backend

- Supabase
- PostgreSQL
- Row Level Security (RLS)

### Payments

- Razorpay

### Authentication

- Clerk
- Cloudflare Security

### Communication

- Resend Email API

### Analytics

- PostHog

### Error Monitoring

- Sentry

### Caching

- Upstash Redis

### Vector Database

- Pinecone

### Deployment

- Vercel

### Version Control

- GitHub

---

## Security

Nivarra prioritizes privacy and security through:

- End-to-end secure architecture
- Encrypted sensitive records
- Protected API routes
- Role-based access control
- Audit-friendly data handling
- Secure file storage
- Row Level Security policies

---

## Design Principles

The platform follows:

- Simplicity over complexity
- Accessibility-first design
- Responsive experiences
- Human-centered language
- Consistent navigation
- Theme consistency
- Wellness-focused visual identity

---

## Project Structure

```bash
app/
├── dashboard/
├── wellness/
├── mindspace/
├── community/
├── store/
├── premium/
├── learning/
├── settings/
├── api/
└── auth/

components/
├── ui/
├── layouts/
├── charts/
├── forms/
├── navigation/
└── shared/

lib/
├── supabase/
├── clerk/
├── razorpay/
├── resend/
├── posthog/
├── sentry/
└── utils/
```

---

## Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

# Razorpay
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=

# Resend
RESEND_API_KEY=

# PostHog
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=

# Sentry
NEXT_PUBLIC_SENTRY_DSN=
SENTRY_AUTH_TOKEN=

# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Pinecone
PINECONE_API_KEY=
PINECONE_INDEX_NAME=

# Application
NEXT_PUBLIC_APP_URL=
```

---

## Getting Started

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Start production server:

```bash
npm start
```

---

## Future Roadmap

- AI-powered wellness assistant
- Advanced symptom prediction
- Health trend forecasting
- Wearable integrations
- Multi-language support
- Telehealth expansion
- Personalized wellness plans

---

## License

This project is proprietary software developed for Nivarra.

All rights reserved.

---

## Nivarra

Care Beyond The Pause
