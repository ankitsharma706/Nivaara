# Design.md — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Design Philosophy

Nivarra's interface is built on four principles. First, safety over stimulation — every colour, radius, spacing, and typographic choice must make a woman feel that this space was designed for her comfort, not to impress her. Second, progressive disclosure — landing on any section shows the user a clean overview card or option surface, and detail appears only after she chooses to go deeper, so no screen is ever visually overwhelming. Third, warmth without informality — the interface is professional and precise in the way Apple's products are, but never cold, never sterile, and never condescending. Fourth, system coherence — every screen looks and feels like it belongs to the same product, with no section feeling designed by a different team.

---

## Colour Tokens

All colour values are defined as CSS custom properties on `:root` in `globals.css` and mirrored as named tokens in `tailwind.config.ts` under `theme.extend.colors`. The active theme accent is stored as `--accent` and changes when the user selects a theme in Settings.

**Base and Surface**
`--base: #FAFBFF` is the global application background, a blue-tinted near-white that provides calm clarity. `--surface: #FFFFFF` is applied to all card and modal surfaces. `--surface-raised: #F4F2FB` is applied to hover states, selected chip backgrounds, and nested card surfaces.

**Text**
`--text-primary: #1A1523` is a deep warm near-black used for all primary headings and data values. `--text-secondary: #6B6578` is used for body copy, labels, and secondary information. `--text-muted: #A09AAD` is used for placeholder text, disabled states, captions, and timestamps.

**Borders and Dividers**
`--border: #EAE7F0` is a soft lavender-grey used for input borders, card separators, and dividers. It is never used as a visible box-border on icon containers or notification bells or any component where a border would create a boxy or clinical appearance.

**Accent Colours**
`--accent-rose: #C4789E` is Mauve Rose, the default primary accent.
`--accent-teal: #5BAF97` is Teal Clarity, used for community and connection touchpoints.
`--accent-amber: #E8A94A` is Amber Warmth, used exclusively for the Get Support button, alerts, reminders, and important nudges. Never used as a danger or error colour.
`--accent-periwinkle: #7B9DD4` is used for informational callouts, data labels, and analytical highlights.
`--accent-coral: #E8896A` is used for milestone celebrations, streak indicators, and achievement moments.
`--accent-lavender: #9B84C4` is an optional theme accent.
`--accent-mint: #6EC4A7` is an optional theme accent.
`--accent-gold: #D4A847` is an optional theme accent.
`--accent-blush: #E8A0B4` is an optional theme accent.
`--accent-sage: #7BA888` is an optional theme accent.

Seven theme options are available in Settings: Mauve Rose, Teal Clarity, Periwinkle, Amber Warmth, Soft Coral, Lavender Dusk, and Mint Fresh. Selecting a theme replaces only `--accent` throughout the token system. The base, surface, text, and border tokens remain constant across all themes.

**Dark Mode**
Dark mode is implemented using Tailwind's `class` strategy. When the `dark` class is on the root `html` element, the following overrides apply:
`--base: #0F0D14`
`--surface: #1A1723`
`--surface-raised: #231F2E`
`--text-primary: #F0EDF7`
`--text-secondary: #A09AAD`
`--text-muted: #6B6578`
`--border: #2E2A3A`
Dark mode accent colours shift to 15% brighter versions of their light-mode counterparts. The dark mode implementation follows the Paytm dark mode reference for depth layering — three distinct surface levels creating clear visual hierarchy without relying on borders.

---

## Typography

**Primary Font**
Plus Jakarta Sans loaded via `next/font/google` at weights 300, 400, 500, and 600. Applied to every text element in the application without exception. Weight 700 is used only for the Nivarra wordmark and top-level section hero labels where editorial impact is required.

**Display Font**
Instrument Serif loaded via `next/font/google` at Regular weight. Applied only to the pre-login landing page hero headline, the daily greeting on the Dashboard, article titles in the Education Center, and recipe names in Satvik Kitchen.

**Type Scale**
`text-xs: 12px / line-height 1.5` for captions and metadata.
`text-sm: 13px / line-height 1.6` for secondary labels and badge text.
`text-base: 15px / line-height 1.65` for body copy and form input text.
`text-lg: 17px / line-height 1.55` for card titles and subheadings.
`text-xl: 20px / line-height 1.4` for section subtitles.
`text-2xl: 24px / line-height 1.35` for section titles.
`text-3xl: 30px / line-height 1.3` for page headings.
`text-4xl: 38px / line-height 1.25` for dashboard greeting and large displays.
`text-5xl: 48px / line-height 1.2` for landing page section headlines.
`text-6xl: 60px / line-height 1.15` for landing page hero headline.

Letter-spacing is `-0.01em` for display sizes 24px and above. Letter-spacing is `0.01em` for all-caps labels and badge text. All fonts default to `font-feature-settings: 'kern' 1` for optical kerning.

---

## Spacing System

The spacing system uses an 8px base grid. All padding, margin, and gap values are multiples of 8px. Card internal padding is always `24px`. Section vertical padding is always `64px` on desktop and `40px` on mobile. Gap between related elements within a card is `16px`. Gap between cards in a grid is `24px`.

---

## Border Radius

`radius-sm: 8px` for small interactive elements like chips, badges, and small buttons.
`radius-md: 12px` for input fields, secondary cards, and tab strip items.
`radius-lg: 16px` for primary content cards and modals.
`radius-xl: 24px` for hero cards, large feature panels, and the store banner.
`radius-pill: 9999px` for all CTA buttons, the Get Support button, and pill-shaped tags.
`radius-full: 50%` for circular elements including the Companion AI FAB and user avatar.

There are no sharp corners anywhere in the interface. Every interactive element has at minimum `radius-sm`. This is a non-negotiable rule enforced at the design system level.

---

## Shadow System

`shadow-card: 0px 2px 16px rgba(26, 21, 35, 0.06)` applied to all primary content cards.
`shadow-modal: 0px 8px 40px rgba(26, 21, 35, 0.12)` applied to all modals and drawers.
`shadow-float: 0px 4px 24px rgba(26, 21, 35, 0.10)` applied to floating action buttons.
`shadow-nav: 0px 1px 0px rgba(26, 21, 35, 0.08)` applied to the bottom edge of the fixed top navigation bar.

In dark mode all shadow values replace the RGB with `rgba(0, 0, 0, ...)` at 1.5x the light mode opacity to maintain depth perception against dark surfaces.

---

## Icon System

All icons use Phosphor Icons React, `regular` variant only, at a consistent `size={20}` for navigation and body icons and `size={16}` for inline and badge icons. The fill variant is used only for the single currently-active navigation item. No other icon library is permitted anywhere in the codebase. Custom SVG components are permitted for the Companion AI button illustration, milestone badge artwork, and empty state illustrations, stored in `/components/shared/illustrations/` as named React components.

---

## Living Gradient Background

A `GradientBackground` component using Framer Motion cycles through five gradient states with a 10-second hold and 3-second ease-in-out transition between states. The five states are Coral Morning (`linear-gradient(135deg, #F4A98A 0%, #FAD4C0 100%)`), Periwinkle Calm (`linear-gradient(135deg, #A8C4F0 0%, #C9B8F5 100%)`), Sage Clarity (`linear-gradient(135deg, #A8D5C2 0%, #C8EAD8 100%)`), Amber Ease (`linear-gradient(135deg, #F0C97A 0%, #FAE0A0 100%)`), and Blush Warmth (`linear-gradient(135deg, #F5B8C8 0%, #FAD0DC 100%)`). This component renders at full opacity on the pre-login landing page, onboarding flow, helpline modal, and milestone celebration screens. Within the authenticated app it renders as a 120px fixed band behind the navigation bar at 25% opacity with a `backdrop-filter: blur(40px)` frosted effect. When a user selects a theme, the cycle shifts to five tonal variations of their chosen accent colour family.

---

## Section-Specific Colourful Backgrounds

Certain sections intentionally break from the `--base` background to create memorable, emotionally distinct spaces. The Mindspace section uses the active gradient background at full opacity as the page background with all card surfaces at white with 90% opacity and `backdrop-filter: blur(8px)`, creating a frosted glass feel. The Milestones tab within Wellness Path shows each unlocked badge on a card with a background gradient in the milestone's associated colour family at 15% opacity. The pre-login landing page uses the full living gradient. All other authenticated sections use `--base` as the page background. Text on colourful backgrounds always uses `--text-primary` which has sufficient contrast, and white text is only used on fully saturated gradient surfaces where contrast has been verified to meet WCAG AA.

---

## Navigation Layout

On desktop the left sidebar is `240px` wide, fixed, on a `--surface` background with `shadow-card` on its right edge. On tablet it collapses to `64px` showing only icons with tooltips on hover. On mobile it disappears entirely and is replaced by a bottom tab bar with five items and a More overflow item. The top navigation bar is fixed at `64px` tall with the global search input on the left, the notification bell and circular user avatar on the right, and the gear icon for Settings adjacent to the avatar. There is no language toggle in the navigation bar. Navigation items in the sidebar use Plus Jakarta Sans 400 at 14px with the active item in Plus Jakarta Sans 500 in the active accent colour with a 4px left-border indicator and `--surface-raised` background.

---

## Component Patterns

**Cards**
All cards use `--surface` background, `radius-lg`, `shadow-card`, and `24px` padding. Cards never use visible borders. Hover state transitions the shadow to `shadow-float` over 150ms ease. Cards with interactive content use a cursor pointer.

**Buttons**
Primary buttons use the `--accent` background, white text, Plus Jakarta Sans 600, `radius-pill`, 48px height, and 20px horizontal padding. Secondary buttons use transparent background, `--accent` border at 1.5px, `--accent` text. Destructive actions use `--accent-amber` background to maintain the non-alarming visual language. Disabled states use `--border` background and `--text-muted` text.

**Input Fields**
All inputs use `--surface` background, `1px --border` border, `radius-md`, `16px` horizontal padding, `12px` vertical padding, Plus Jakarta Sans 400 at 15px, and `--text-muted` placeholder colour. Focus state transitions the border to `--accent` at full opacity with a `4px 0px 0px 4px rgba(var(--accent-rgb), 0.12)` spread shadow.

**Chips and Badges**
All chips use `radius-pill`, Plus Jakarta Sans 500 at 12px, `0.04em` letter-spacing, and `8px` horizontal padding. Filled chips use the relevant accent colour at 12% opacity background with the accent colour text. Outlined chips use `1px` accent border with transparent background and accent text.

**Modals and Drawers**
All modals use `--surface` background, `radius-xl`, `shadow-modal`, and are centred on desktop. On mobile all modals convert to bottom sheet drawers sliding up from the bottom edge with `radius-xl` on the top corners only. Modals always have a close button using the Phosphor `X` icon and an overlay background at `rgba(26, 21, 35, 0.5)`.

---

## Wellness Path Exercise and Games

The exercise section within Daily Rituals uses full-bleed illustrated pose cards with a gradient overlay at the bottom for legibility. Games and quizzes in the platform use a card-based question format with answer options as large tappable chips, progress indicators at the top, and animated result reveals using Framer Motion scale and fade transitions. Games have brightly coloured backgrounds using the active gradient at high opacity with black or white text selected based on luminance contrast.

---

## Demo Placeholder

All placeholder user data throughout the application uses the name Demo User, the email demo@nivarra.com, and a default avatar with the initials DU. No real personal names or email addresses appear as hardcoded placeholders anywhere in the codebase.
