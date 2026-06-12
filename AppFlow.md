# AppFlow — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Entry Points

There are two entry points to the application. The first is the public landing page at the root route `/` which is accessible to anyone without authentication and serves as both a knowledge resource and a conversion surface. The second is any direct deep link to an authenticated route, which redirects unauthenticated users to `/sign-in` via the Clerk middleware before returning them to their originally requested URL after successful authentication.

---

## Public Flow

A visitor arrives at `/` and sees the full-screen living gradient background with the hero headline, two CTAs, and four credibility metric chips. Scrolling reveals the Symptom Awareness section, the Stories and Resources editorial grid, the Government Schemes section, the Free Resources download strip, and the persistent amber helpline banner. The visitor can browse all public content without creating an account. Clicking "Begin Your Journey" opens the Clerk sign-up modal. Clicking "Explore Freely" scrolls the page to the Symptom Awareness section.

---

## Authentication Flow

Sign-up uses Clerk's hosted sign-up component embedded in a full-screen modal over the gradient background. The user enters their email and password or continues with Google. After email verification, Clerk creates the user record and the `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` routes them to `/onboarding`. Sign-in follows the same modal pattern and routes to `/dashboard` on success. Password reset is handled entirely by Clerk with a reset email sent via Clerk's built-in email provider, separate from Resend.

---

## Onboarding Flow

Onboarding is a multi-step form at `/onboarding` rendered as a clean single-question-per-step flow over the gradient background with a progress indicator at the top. Step one collects display name and formal name with salutation. Step two collects date of birth. Step three presents four life stage cards for the user to select their current menopause stage. Step four presents the ten survey-validated symptom chips as multi-select for primary concerns. Step five is a single optional text field asking what she most hopes Nivarra will help her with. The final screen shows a personalised welcome card with her name, selected stage, and top three concerns. Submitting the final step writes the user's profile record to the `users` Supabase table and triggers the Resend welcome email, then routes to `/dashboard`.

---

## Authenticated Navigation Flow

All authenticated routes are wrapped in the `AppShell` layout component. On desktop, the `AppShell` renders a fixed left sidebar `240px` wide containing the Nivarra wordmark, the user's life stage badge, seven navigation items, and the `Get Support` amber button at the bottom. On tablet the sidebar collapses to a `64px` icon-only rail. On mobile the sidebar is replaced by a bottom tab bar showing five primary navigation items with a More overflow menu for the remaining items. The top navigation bar is fixed at `64px` tall and contains the global search input on the left, the notification bell and user avatar on the right, and settings accessible via the gear icon adjacent to the avatar. There is no language toggle in the navigation bar.

---

## Dashboard Flow

Arriving at `/dashboard` the user sees their greeting card, the four metric tracker row, the wellness trend chart, and the daily nutrition spotlight. Clicking "Begin Today's Ritual" opens the `DailyRitualModal` as a bottom sheet on mobile and a centred modal on desktop, stepping through today's breathing prompt, body log entry, and one educational micro-moment. The floating `Log Now` button is always visible at the bottom-right corner of the viewport and opens the `LogEntryModal` from any authenticated screen.

---

## Wellness Path Flow

Navigating to `/wellness` shows the four tab strip. The default landing tab is Daily Rituals. Each ritual card is a full card the user taps to expand into a detail modal showing the full instructions, animated guide, and a Begin timer button. Tapping a Body Journal tab shows the symptom logging form above the trend charts, with previously logged data visible below. The Lab Record tab shows a clean input form above the historical charts. The Milestones tab shows the badge wall with locked badges visible in a muted state and unlocked badges animated.

---

## Mindspace Flow

Navigating to `/mindspace` shows the section landing with five clearly labelled module cards in a clean grid. Tapping any module card opens that module as a full-screen or large modal overlay. The Companion AI is not shown as one of the five module cards. Instead, a floating circular button with a custom smiley face illustration is fixed at the bottom-right of the `/mindspace` route only, separate from the global `Log Now` FAB which does not appear on this route. Tapping the Companion AI button opens a bottom sheet chat interface that slides up from the bottom of the viewport on mobile and a centred modal on desktop.

---

## Community Flow

Navigating to `/community` shows the five tab strip defaulting to Circles. The Circles tab shows the circle directory grid. Tapping a circle card shows a circle preview modal with member count and recent post excerpts and a Join button. After joining, the user enters the circle feed view as a full-page route at `/community/circles/:circleId`. The Specialists tab shows the directory grid with a Book Session button on each card opening the booking modal. The Insurance Navigator tab shows plan cards with the eligibility checker at the top. My Sessions shows a list view of all sessions with status indicators.

---

## Store Flow

Navigating to `/store` shows the editorial hero banner, the horizontal category tab strip defaulting to Supplements, and the product grid. Tapping a product card opens the `ProductDetailModal` showing the full product description, clinical benefit callout, rating breakdown, and Add to Cart button. The cart is accessible via the cart icon in the store-specific sub-navigation bar that appears sticky below the main navigation on store routes. Checkout opens the Razorpay checkout sheet on top of the current view. On payment success the user is shown a confirmation screen and receives a Resend confirmation email. On payment failure a non-alarming error state is shown with a retry option.

---

## Settings Flow

Navigating to `/settings` shows a secondary navigation column on desktop with items for Profile, Journey Settings, Appearance, Notifications, Care Circle, Saved Cards, Language, Nivarra Plus, and Data and Privacy. On mobile the secondary navigation is a scrollable horizontal chip strip above the content area. Tapping any settings item renders its content in the main panel without a page navigation, using client-side state to swap the active panel. The Nivarra Plus panel within settings shows the two-column plan comparison and the Razorpay upgrade flow.

---

## Notification Flow

The notification bell in the top navigation bar shows an unread count badge using a small filled circle in the active accent colour overlaid on the bell icon with no external border or container. Tapping the bell opens a dropdown panel below the icon showing a list of `NotificationCard` components each with an icon in the relevant colour (amber for reminders, teal for community activity, accent colour for wellness nudges), a title, a short description, and a timestamp. Read notifications are visually muted. The panel has a Mark All Read text link at the top right.

---

## Get Support Flow

The `Get Support` button is always visible in the left sidebar on desktop and in the More menu on mobile. Tapping it opens a full-screen modal over a soft amber gradient overlay showing the helpline numbers for iCall, Vandrevala Foundation, and NIMHANS displayed prominently, a WhatsApp connect button, and the copy "Reaching out is a sign of clarity, not weakness. These services are confidential and available now." Closing the modal returns the user to their previous screen.

---

## Error and Empty States

All empty states render a clean flat-vector illustration in the active gradient palette with a short human-written message and a relevant primary action button. No empty state ever shows a generic "No data found" message or a blank screen. All API error states show an amber-tinted non-alarming message with a retry button. Network failure states show a connection error illustration with a reload option. The global Sentry error boundary catches unhandled errors and shows a safe fallback screen with a reload button, logging the error to Sentry automatically.

---

## Sign Out Flow

Tapping the user avatar in the top navigation opens a small dropdown with the user's display name, a link to Settings, and a Sign Out option. Signing out calls Clerk's `signOut` method, clears the session, and redirects to `/` the public landing page.
