/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  email: string;
  display_name: string;
  formal_name: string;
  salutation: 'Ms.' | 'Mrs.' | 'Dr.';
  dob: string;
  blood_group: string;
  height_cm: number;
  weight_kg: number;
  address: string;
  city: string;
  state: string;
  pincode: string;
  medical_history: string;
  allergies: string;
  current_medications: string;
  last_gynaec_date: string;
  menopause_stage: 'Perimenopause' | 'Active Menopause' | 'Post-Menopause';
  primary_concerns: string[];
  created_at: string;
  emergency_contact?: string;
  primary_physician?: string;
  medical_conditions_list?: string[];
  allergies_list?: string[];
  medical_notes_text?: string;
  previous_medications?: string;
  family_history?: string;
  specialist_notes_text?: string;
  custom_medical_condition?: string;
}

export interface DailyLog {
  id: string;
  user_id: string;
  log_date: string;
  hot_flash_intensity: number; // 0-5
  sleep_quality: number; // 0-5
  energy_level: number; // 0-100%
  joint_comfort: number; // 1-5
  mood: string; // e.g., 'Calm', 'Anxious', 'Irritable', 'Fatigued', 'Joyful'
  skin_notes: string;
  vaginal_comfort_notes: string;
  hydration_cups: number;
  movement_minutes: number;
  created_at: string;
}

export interface HarmonyScore {
  id: string;
  user_id: string;
  score_date: string;
  score_value: number; // 0-100
  computed_from: string; // e.g., 'Daily log algorithm v1'
}

export interface LabRecord {
  id: string;
  user_id: string;
  test_date: string;
  fsh: number;
  lh: number;
  estradiol: number;
  tsh: number;
  t3: number;
  t4: number;
  vitamin_d: number;
  calcium: number;
  ldl: number;
  hdl: number;
  triglycerides: number;
  hba1c: number;
}

export interface JournalEntry {
  id: string;
  user_id: string;
  entry_date: string;
  prompt_text: string;
  entry_text: string;
  word_count: number;
  mood?: string;
}

export interface CompanionMessage {
  id: string;
  user_id: string;
  session_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export interface CirclePost {
  id: string;
  circle_id: string;
  user_id: string;
  is_anonymous: boolean;
  content: string;
  created_at: string;
  user_display_name?: string;
  user_salutation?: string;
  user_menopause_stage?: string;
  reactions?: Record<string, number>;
  user_has_reacted?: string[];
  image_url?: string;
  interest_tags?: string[];
  parent_post_id?: string;
}

export interface CircleReaction {
  id: string;
  post_id: string;
  user_id: string;
  reaction_type: 'Heart' | 'SunHorizon' | 'Leaf';
}

export interface SpecialistProfile {
  id: string;
  name: string;
  designation: string;
  specialisation: string;
  languages: string[];
  fee_inr: number;
  bio: string;
  intro_video_url: string;
  is_verified: boolean;
  rating: number;
  availability: string;
}

export interface SessionBooking {
  id: string;
  user_id: string;
  specialist_id: string;
  session_date: string;
  session_time: string;
  status: 'booked' | 'completed' | 'cancelled';
  video_room_url: string;
  notes: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Supplements' | 'Comfort' | 'Intimate Wellness' | 'Functional Teas' | 'Movement Support' | 'Diagnostics';
  price_inr: number;
  clinical_benefit: string;
  badge_type: 'ClinicalGrade' | 'CommunityFavourite' | 'Organic' | 'ExpertRecommended' | 'None';
  rating: number;
  image_url: string;
  description: string;
}

export interface Recipe {
  id: string;
  name: string;
  benefit_category: string;
  cuisine_type: string;
  prep_time_minutes: number;
  ingredients_json: string[]; // array of structured strings or parsed JSON
  steps_json: string[];
  clinical_callout: string;
  image_url: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  published_date: string;
  content_markdown: string;
  cover_image_url: string;
  doctor_discussion_points: string[];
}

export interface UserPreferences {
  id: string;
  user_id: string;
  theme_accent: 'rose' | 'lavender' | 'mint' | 'gold' | 'blush' | 'sage';
  language: 'EN' | 'HI';
  notification_preferences_json: string; // JSON string mapping settings
  care_partner_id: string;
  journal_pin_hash?: string;
}

export interface Milestone {
  id: string;
  user_id: string;
  milestone_key: string;
  unlocked_at: string;
}

export interface UserExperience {
  id: string;
  user_id: string;
  category: 'story' | 'feedback' | 'suggestion';
  content: string;
  is_anonymous: boolean;
  rating?: number;
  created_at: string;
  user_display_name: string;
}
