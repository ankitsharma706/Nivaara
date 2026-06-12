# Schema.md — Nivarra: Care Beyond The Pause
Version 1.0 | Status: Active Development

---

## Design Principles

Every table has Row Level Security enabled. No table is accessible without an active RLS policy. The `users` table is synced from Clerk via a webhook at `/api/clerk/webhook` which fires on `user.created` and `user.updated` events, writing the Clerk user ID as the primary key so that Supabase and Clerk user records are always aligned. All timestamps are stored in UTC as `timestamptz`. All monetary values are stored as integers in the smallest currency unit (paise for INR). Soft deletes are used on all user-generated content tables via a `deleted_at timestamptz` column rather than hard deletes to preserve data integrity and enable recovery.

---

## Tables

**users**
The central user identity record synced from Clerk.

```
id                    uuid primary key default gen_random_uuid()
clerk_id              text unique not null
email                 text unique not null
display_name          text
formal_name           text
salutation            text check (salutation in ('Ms.', 'Mrs.', 'Dr.', 'Prof.'))
dob                   date
blood_group           text
aadhaar_last_four     text
phone_primary         text
phone_secondary       text
height_cm             integer
weight_kg             numeric(5,2)
address_line          text
city                  text
state                 text
pincode               text
country               text default 'India'
medical_history       text
allergies             text
current_medications   text
last_gynaec_date      date
menopause_stage       text check (menopause_stage in ('approaching', 'perimenopause', 'active', 'post'))
primary_concerns      text[]
onboarding_completed  boolean default false
is_premium            boolean default false
premium_expires_at    timestamptz
theme_accent          text default 'rose'
language              text default 'en'
dark_mode             boolean default false
created_at            timestamptz default now()
updated_at            timestamptz default now()
deleted_at            timestamptz
```

RLS: Users can read and update only their own row. The service role can read and write all rows for webhook sync.

---

**daily_logs**
One record per user per calendar date storing all daily health signals.

```
id                          uuid primary key default gen_random_uuid()
user_id                     uuid references users(id) on delete cascade
log_date                    date not null
hot_flash_count             integer
hot_flash_intensity         integer check (hot_flash_intensity between 1 and 5)
sleep_quality               integer check (sleep_quality between 1 and 5)
sleep_hours                 numeric(4,2)
energy_level                integer check (energy_level between 1 and 10)
joint_comfort               integer check (joint_comfort between 1 and 5)
mood                        text check (mood in ('energised', 'calm', 'fatigued', 'irritable', 'low'))
skin_notes                  text
vaginal_comfort_notes       text
hydration_cups              integer
movement_minutes            integer
weight_kg                   numeric(5,2)
created_at                  timestamptz default now()
updated_at                  timestamptz default now()
unique (user_id, log_date)
```

Index on `(user_id, log_date desc)` for fast trend queries.
RLS: Users can read, insert, and update only their own rows.

---

**harmony_scores**
Computed daily wellness score derived from daily_logs. Written by a Supabase database function triggered after each daily_logs insert or update.

```
id            uuid primary key default gen_random_uuid()
user_id       uuid references users(id) on delete cascade
score_date    date not null
score_value   integer check (score_value between 0 and 100)
computed_from jsonb
created_at    timestamptz default now()
unique (user_id, score_date)
```

Index on `(user_id, score_date desc)`.
RLS: Users can read only their own rows.

---

**lab_records**
User-entered hormonal and metabolic lab results.

```
id              uuid primary key default gen_random_uuid()
user_id         uuid references users(id) on delete cascade
test_date       date not null
fsh             numeric(6,2)
lh              numeric(6,2)
estradiol       numeric(8,2)
tsh             numeric(6,3)
t3              numeric(6,2)
t4              numeric(6,2)
vitamin_d       numeric(6,2)
calcium         numeric(6,2)
ldl             numeric(6,2)
hdl             numeric(6,2)
triglycerides   numeric(6,2)
hba1c           numeric(4,2)
notes           text
created_at      timestamptz default now()
updated_at      timestamptz default now()
```

Index on `(user_id, test_date desc)`.
RLS: Users can read, insert, and update only their own rows.

---

**journal_entries**
Private encrypted wellness journal entries.

```
id           uuid primary key default gen_random_uuid()
user_id      uuid references users(id) on delete cascade
entry_date   date not null
prompt_text  text not null
entry_text   text
word_count   integer generated always as (array_length(string_to_array(trim(entry_text), ' '), 1)) stored
is_ai_opted  boolean default false
created_at   timestamptz default now()
updated_at   timestamptz default now()
deleted_at   timestamptz
```

The `entry_text` column is encrypted at rest using Supabase Vault. Index on `(user_id, entry_date desc)`.
RLS: Users can read, insert, update, and soft-delete only their own rows.

---

**companion_messages**
Conversation history for the Companion AI feature.

```
id           uuid primary key default gen_random_uuid()
user_id      uuid references users(id) on delete cascade
session_id   uuid not null
role         text check (role in ('user', 'assistant'))
content      text not null
created_at   timestamptz default now()
```

Index on `(user_id, session_id, created_at asc)`.
RLS: Users can read and insert only their own rows.

---

**insight_responses**
Anonymous daily insight quiz answers contributing to the research database.

```
id              uuid primary key default gen_random_uuid()
user_id         uuid references users(id) on delete cascade
response_date   date not null
question_1      text
answer_1        text
question_2      text
answer_2        text
question_3      text
answer_3        text
created_at      timestamptz default now()
unique (user_id, response_date)
```

RLS: Users can insert only their own rows. No user can read any row.

---

**circles**
Definition of peer support community circles.

```
id           uuid primary key default gen_random_uuid()
name         text not null
description  text
category     text check (category in ('life_stage', 'symptom', 'lifestyle'))
tags         text[]
member_count integer default 0
is_active    boolean default true
created_at   timestamptz default now()
```

RLS: All authenticated users can read active circles.

---

**circle_memberships**
Tracks which users have joined which circles.

```
id          uuid primary key default gen_random_uuid()
circle_id   uuid references circles(id) on delete cascade
user_id     uuid references users(id) on delete cascade
joined_at   timestamptz default now()
unique (circle_id, user_id)
```

RLS: Users can read and manage only their own memberships.

---

**circle_posts**
Posts within a circle feed.

```
id              uuid primary key default gen_random_uuid()
circle_id       uuid references circles(id) on delete cascade
user_id         uuid references users(id) on delete cascade
is_anonymous    boolean default false
content         text not null
parent_post_id  uuid references circle_posts(id)
created_at      timestamptz default now()
updated_at      timestamptz default now()
deleted_at      timestamptz
```

Index on `(circle_id, created_at desc)`.
RLS: Members of a circle can read all non-deleted posts in that circle. Users can insert posts only in circles they are members of. Users can soft-delete only their own posts.

---

**circle_reactions**
Reactions on circle posts using custom reaction types.

```
id             uuid primary key default gen_random_uuid()
post_id        uuid references circle_posts(id) on delete cascade
user_id        uuid references users(id) on delete cascade
reaction_type  text check (reaction_type in ('heart', 'sun', 'leaf'))
created_at     timestamptz default now()
unique (post_id, user_id, reaction_type)
```

RLS: Authenticated users can read all reactions. Users can insert and delete only their own reactions.

---

**specialist_profiles**
Verified specialist directory.

```
id                  uuid primary key default gen_random_uuid()
name                text not null
designation         text not null
specialisations     text[]
languages           text[]
fee_inr             integer not null
bio                 text
intro_video_url     text
profile_image_url   text
is_verified         boolean default false
is_active           boolean default true
rating_average      numeric(3,2)
rating_count        integer default 0
created_at          timestamptz default now()
updated_at          timestamptz default now()
```

RLS: All authenticated users can read active verified specialists.

---

**session_bookings**
Specialist session bookings.

```
id                uuid primary key default gen_random_uuid()
user_id           uuid references users(id) on delete cascade
specialist_id     uuid references specialist_profiles(id)
session_date      date not null
session_time      time not null
duration_minutes  integer default 30
status            text check (status in ('pending', 'confirmed', 'completed', 'cancelled'))
video_room_url    text
notes             text
payment_id        uuid references transactions(id)
created_at        timestamptz default now()
updated_at        timestamptz default now()
```

Index on `(user_id, session_date desc)`.
RLS: Users can read only their own bookings. Specialists can read bookings where they are the specialist.

---

**products**
Wellness store product catalogue.

```
id                  uuid primary key default gen_random_uuid()
name                text not null
category            text check (category in ('supplements', 'comfort', 'intimate_wellness', 'functional_teas', 'movement_support', 'diagnostics'))
price_inr           integer not null
original_price_inr  integer
badge_type          text check (badge_type in ('clinical_grade', 'community_favourite'))
clinical_benefit    text
description         text
ingredients         text
rating_average      numeric(3,2)
rating_count        integer default 0
image_url           text
is_active           boolean default true
stock_count         integer
created_at          timestamptz default now()
updated_at          timestamptz default now()
```

RLS: All authenticated users can read active products.

---

**cart_items**
Persistent shopping cart.

```
id          uuid primary key default gen_random_uuid()
user_id     uuid references users(id) on delete cascade
product_id  uuid references products(id) on delete cascade
quantity    integer default 1
created_at  timestamptz default now()
unique (user_id, product_id)
```

RLS: Users can read, insert, update, and delete only their own cart items.

---

**wishlist_items**
Saved product wishlist.

```
id          uuid primary key default gen_random_uuid()
user_id     uuid references users(id) on delete cascade
product_id  uuid references products(id) on delete cascade
created_at  timestamptz default now()
unique (user_id, product_id)
```

RLS: Users can read, insert, and delete only their own wishlist items.

---

**transactions**
Payment transaction records.

```
id                    uuid primary key default gen_random_uuid()
user_id               uuid references users(id) on delete cascade
razorpay_order_id     text unique
razorpay_payment_id   text unique
razorpay_signature    text
amount_paise          integer not null
currency              text default 'INR'
status                text check (status in ('created', 'paid', 'failed', 'refunded'))
payment_method        text
transaction_type      text check (transaction_type in ('store_order', 'premium_subscription', 'session_booking'))
metadata              jsonb
created_at            timestamptz default now()
updated_at            timestamptz default now()
```

RLS: Users can read only their own transactions. Service role only for writes triggered by webhook.

---

**saved_cards**
Tokenised payment method references from Razorpay.

```
id                   uuid primary key default gen_random_uuid()
user_id              uuid references users(id) on delete cascade
razorpay_token_id    text not null
card_last_four       text
card_network         text
card_issuer          text
is_default           boolean default false
created_at           timestamptz default now()
```

No full card numbers or CVV are ever stored. Only Razorpay tokenisation references.
RLS: Users can read, insert, and delete only their own saved cards.

---

**recipes**
Satvik Kitchen recipe library.

```
id                  uuid primary key default gen_random_uuid()
name                text not null
benefit_category    text check (benefit_category in ('estrogen_support', 'bone_strength', 'anti_inflammatory', 'gut_health', 'mood_elevation', 'sleep_support', 'heart_health', 'skin_nourishment'))
cuisine_type        text
prep_time_minutes   integer
ingredients         jsonb not null
steps               jsonb not null
clinical_callout    text
image_url           text
is_published        boolean default false
created_at          timestamptz default now()
updated_at          timestamptz default now()
```

RLS: All authenticated users can read published recipes.

---

**meal_plan_saves**
Recipes a user has saved to their meal plan.

```
id          uuid primary key default gen_random_uuid()
user_id     uuid references users(id) on delete cascade
recipe_id   uuid references recipes(id) on delete cascade
saved_at    timestamptz default now()
unique (user_id, recipe_id)
```

RLS: Users can read, insert, and delete only their own saves.

---

**articles**
Education Center long-form content.

```
id                          uuid primary key default gen_random_uuid()
slug                        text unique not null
title                       text not null
category                    text check (category in ('guides', 'expert_perspectives', 'research_voices'))
author_name                 text
author_designation          text
published_date              date
content_markdown            text
cover_image_url             text
doctor_discussion_points    text[]
is_published                boolean default false
view_count                  integer default 0
created_at                  timestamptz default now()
updated_at                  timestamptz default now()
```

RLS: All authenticated users can read published articles.

---

**milestones**
User achievement tracking.

```
id              uuid primary key default gen_random_uuid()
user_id         uuid references users(id) on delete cascade
milestone_key   text not null
unlocked_at     timestamptz default now()
unique (user_id, milestone_key)
```

RLS: Users can read only their own milestones. Insert is handled by server-side API routes only.

---

**user_preferences**
Settings and personalisation overrides.

```
id                            uuid primary key default gen_random_uuid()
user_id                       uuid references users(id) on delete cascade unique
notification_reminders        boolean default true
notification_community        boolean default true
notification_wellness_nudges  boolean default true
notification_appointments     boolean default true
notification_articles         boolean default false
care_partner_user_id          uuid references users(id)
care_partner_consent_given    boolean default false
created_at                    timestamptz default now()
updated_at                    timestamptz default now()
```

RLS: Users can read and update only their own preferences.

---

**research_submissions**
Voluntary structured experience form submissions for the Sahyog Data Project.

```
id              uuid primary key default gen_random_uuid()
user_id         uuid references users(id) on delete cascade
submitted_at    timestamptz default now()
responses       jsonb not null
```

RLS: Users can insert only their own submissions. No user can read any row. Service role only for research export.
