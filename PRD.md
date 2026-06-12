# PRD — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Problem Statement

Menopause affects every woman yet remains one of the most underserved areas in digital health, particularly for Indian women aged 38 to 65. Existing platforms are either too clinical, too generic, or built for Western demographics with no understanding of Indian dietary patterns, cultural context, joint-pain prevalence, or the near-complete absence of prescription treatment uptake. Primary survey data collected during Nivarra's research phase confirmed that 100 percent of respondents experience joint pain and stiffness, 87.5 percent report fatigue and skin or hair changes, the average satisfaction with existing healthcare providers is 2.88 out of 5, and 100 percent of respondents have never used any hormonal or prescription treatment. Nivarra exists to fill the gap between what women are experiencing daily and the structured, safe, culturally appropriate support they do not currently have.

---

## Product Vision

To make menopause support accessible, personalised, stigma-free, and technology-enabled for every woman navigating perimenopause, active menopause, or post-menopause — beginning with Indian women and scaling to every underserved demographic globally.

---

## Target Users

Primary users are Indian women aged 38 to 65 in any stage of menopause. Secondary users are their designated care partners — spouses, adult children, or trusted friends — who receive permission-gated wellness summaries. Tertiary users are verified specialists including gynaecologists, endocrinologists, Ayurvedic practitioners, clinical psychologists, and pelvic floor physiotherapists who list their profiles and accept session bookings through the platform.

---

## Core Feature Set

**Dashboard**
The personal wellness home renders a daily contextual greeting computed from the user's last log entry, Harmony Score delta, and sleep average. It displays four live-tracking metric cards for hydration, rest, the Harmony Score, and movement. It shows a seven or thirty day wellness trend chart as a smooth area curve and a daily nutrition spotlight card pulled from the recipe database matched to the user's highest-priority symptom.

**Wellness Path**
Four sub-sections organised under a horizontal tab strip. Daily Rituals delivers a personalised stack of gentle yoga pose cards with joint-modification notes, Pranayama breathwork with an animated breath pacer, and pelvic floor exercises with a guided timer. Body Journal is a comprehensive daily hormonal experience log covering hot flash intensity, sleep quality, energy, joint comfort, mood, skin observations, and vaginal comfort, with all data rendered as multi-line trend charts and a monthly health summary exportable as a formatted PDF. Lab Record allows users to input and chart FSH, LH, Estradiol, thyroid panel, Vitamin D, Calcium, Lipid Panel, and HbA1c results against Indian clinical reference ranges with plain-language annotations. Milestones tracks and celebrates non-clinical achievements as animated badge cards.

**Mindspace**
Five modules under a horizontal tab strip. Mood Screening is a clinically adapted assessment rewritten in warm, non-pathologising language with results delivered as a supportive paragraph and specific next-step action chips. Companion AI is a conversational wellness AI powered by GPT-4o that validates, educates, and routes appropriately, accessible only via a circular floating button with a smiley face illustration, never as an inline chat window auto-loaded on the page. Grounding Sessions offer three-minute ambient audio experiences with Indian classical instrumental tracks and a mood-matched content recommendation carousel for films, series, and books. Wellness Journal provides a private encrypted daily writing space with rotating clinical prompts. Daily Insight is a three-question daily self-awareness ritual that anonymously contributes to Nivarra's research database. A separate Entertainment and Suggestions panel within Mindspace surfaces curated movie, series, and video recommendations matched to the user's current mood state.

**Community**
Five tabs. Circles are moderated peer communities organised by life stage, symptom cluster, and life context with threaded discussions and minimal reaction icons. Specialists is a verified directory with booking and in-app video consultation. NGO Directory surfaces active Indian organisations in women's midlife health. Insurance Navigator shows relevant health insurance plans with a two-question eligibility checker. My Sessions shows all scheduled and completed consultations with session notes and video call launch.

**Nivarra Store**
A curated clinical wellness marketplace with a minimum of ten products per category across six categories: Supplements, Comfort, Intimate Wellness, Functional Teas, Movement Support, and Diagnostics. Product cards show clinical benefit explanations, ratings, and Clinical Grade or Community Favourite badges. Cart, wishlist, and order tracking are fully integrated. Razorpay checkout supports UPI, credit cards, debit cards, net banking, and wallets. Payment success, failure, and webhook verification are all handled server-side with transaction history stored in Supabase.

**Satvik Kitchen**
A searchable recipe library of minimum one hundred recipes filterable by clinical benefit, regional Indian cuisine, and preparation time. Recipes include ingredient lists in grams and standard Indian measures, step-by-step instructions, and a clinical benefit callout explaining the mechanism of action. Meal plan saving and symptom-based search are supported.

**Education Center**
Four tabs. Guides contains long-form articles on HRT in the Indian context, bone health, cardiovascular health post-menopause, lab report interpretation, safe exercise for joint-compromised women, skin and hair health during hormonal transition, and effective doctor communication. Videos contains animated explainers, specialist Q&As, and guided movement sessions. Expert Perspectives rotates weekly clinical tips from verified specialists. Research Voices shows anonymised aggregated insights from the Nivarra user base alongside voluntary structured experience survey forms.

**Settings**
Contains Profile, Journey Settings, Appearance (theme accent selection, light and dark mode), Notifications, Care Circle (designate a trusted care partner with consent), Saved Cards, Language, Nivarra Plus management, and Data and Privacy with full health data export and account deletion.

**Nivarra Plus**
A premium tier at 349 INR per month offering priority specialist bookings, advanced Harmony Score analytics with downloadable clinical reports, exclusive peer circles, unlimited Companion AI conversations, personalised weekly meal plans, full recipe vault access, and one monthly live group wellness session with a rotating specialist. The Plus plan is managed entirely within the Settings section, not as a standalone navigation item.

---

## Out of Scope for Version 1.0

Wearable device integrations, prescription issuance, pharmacy delivery partnerships, vernacular language content, and the corporate wellness programme are roadmap items and will not be built in the initial release.

---

## Success Metrics

Daily active users, Harmony Score log completion rate, session booking conversion rate, Nivarra Plus subscription conversion rate, monthly health summary PDF downloads, community circle post volume, and Companion AI session completion rate.

---

## Constraints

The platform must work fully on mobile browsers without requiring a native app install. All medical content must be reviewed by Nivarra's clinical advisory board before publication. All user health data must be stored encrypted in Supabase with Row Level Security active on every table. No user health data may be used for advertising or shared with third parties without explicit opt-in consent.
