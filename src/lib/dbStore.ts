/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, DailyLog, HarmonyScore, LabRecord, JournalEntry, 
  CompanionMessage, CirclePost, CircleReaction, SpecialistProfile, 
  SessionBooking, Product, Recipe, Article, UserPreferences, Milestone,
  UserExperience
} from '../types';
import { mockSpecialists, mockProducts, mockRecipes, mockArticles } from './mockData';

// Storage keys
const KEYS = {
  USER: 'niv_user',
  LOGS: 'niv_logs',
  HARMONY: 'niv_harmony',
  LABS: 'niv_labs',
  JOURNAL: 'niv_journal',
  COMPANION: 'niv_companion_msg',
  POSTS: 'niv_posts',
  REACTIONS: 'niv_reactions',
  BOOKINGS: 'niv_bookings',
  PREFS: 'niv_prefs',
  MILESTONES: 'niv_milestones',
  EXPERIENCES: 'niv_experiences',
  DRAFTS: 'niv_drafts',
  SAVED_POSTS: 'niv_saved_posts',
  CONNECTIONS: 'niv_connections',
};

// Initial state triggers
const defaultUser: User = {
  id: 'u_pioneer',
  email: 'demo@nivarra.com',
  display_name: 'Akash',
  formal_name: 'Tanuja User',
  salutation: 'Ms.',
  dob: '1978-08-15',
  blood_group: 'O+',
  height_cm: 162,
  weight_kg: 64,
  address: 'Panchasakha Nagar, Dumduma Housing Colony',
  city: 'Bhubaneswar',
  state: 'Odisha',
  pincode: '751019',
  medical_history: 'Early symptom onset noted in late 2025. Fluctuating vasomotor symptoms.',
  allergies: 'Medication Allergies',
  current_medications: 'Vitamin D3 weekly, Omega 3 supplements daily',
  last_gynaec_date: '2026-02-10',
  menopause_stage: 'Active Menopause',
  primary_concerns: ['Hot flashes', 'Night sweats', 'Fluctuating sleep', 'Joint stiffness'],
  created_at: new Date('2026-05-01T08:00:00Z').toISOString(),
  emergency_contact: 'Dr. Priya Sen (+91 98765 43210)',
  primary_physician: 'Dr. Priya Sen (Women Clinic)',
  medical_conditions_list: ['Thyroid Disorders', 'Anxiety'],
  allergies_list: ['Medication Allergies', 'Environmental Allergies'],
  medical_notes_text: 'Periodic sleep disturbances and transient vasomotor peaks. Advised daily Chandra Bhedana breathing.',
  previous_medications: 'Calcium Sandoz 500mg daily (completed March 2026)',
  family_history: 'Maternal history of diabetes and early bone density decline.',
  specialist_notes_text: 'Maintain adequate calcium intake. Continue somatic stretches and pelvic flooring activities.',
  custom_medical_condition: 'Periodic Migraines'
};

const defaultLogs: DailyLog[] = [
  {
    id: 'l1',
    user_id: 'u_pioneer',
    log_date: '2026-06-03',
    hot_flash_intensity: 3,
    sleep_quality: 4,
    energy_level: 75,
    joint_comfort: 4,
    mood: 'Calm',
    skin_notes: 'Slightly dry but healing',
    vaginal_comfort_notes: 'None, feeling comfortable',
    hydration_cups: 9,
    movement_minutes: 30,
    created_at: '2026-06-03T21:00:00Z'
  },
  {
    id: 'l2',
    user_id: 'u_pioneer',
    log_date: '2026-06-04',
    hot_flash_intensity: 4,
    sleep_quality: 3,
    energy_level: 60,
    joint_comfort: 3,
    mood: 'Fatigued',
    skin_notes: 'Persistent dryness',
    vaginal_comfort_notes: 'Mild irritation reported',
    hydration_cups: 8,
    movement_minutes: 15,
    created_at: '2026-06-04T21:10:00Z'
  },
  {
    id: 'l3',
    user_id: 'u_pioneer',
    log_date: '2026-06-05',
    hot_flash_intensity: 2,
    sleep_quality: 5,
    energy_level: 85,
    joint_comfort: 5,
    mood: 'Joyful',
    skin_notes: 'Smooth, soft texture after cooling balm',
    vaginal_comfort_notes: 'No dryness reported',
    hydration_cups: 10,
    movement_minutes: 45,
    created_at: '2026-06-05T21:30:00Z'
  },
  {
    id: 'l4',
    user_id: 'u_pioneer',
    log_date: '2026-06-06',
    hot_flash_intensity: 1,
    sleep_quality: 5,
    energy_level: 90,
    joint_comfort: 5,
    mood: 'Calm',
    skin_notes: 'Subtle healing after satvik meals',
    vaginal_comfort_notes: 'Healthy comfort',
    hydration_cups: 11,
    movement_minutes: 40,
    created_at: '2026-06-06T21:40:00Z'
  }
];

const defaultHarmony: HarmonyScore[] = [
  { id: 'hs1', user_id: 'u_pioneer', score_date: '2026-06-03', score_value: 78, computed_from: 'Daily log algorithm v1' },
  { id: 'hs2', user_id: 'u_pioneer', score_date: '2026-06-04', score_value: 65, computed_from: 'Daily log algorithm v1' },
  { id: 'hs3', user_id: 'u_pioneer', score_date: '2026-06-05', score_value: 86, computed_from: 'Daily log algorithm v1' },
  { id: 'hs4', user_id: 'u_pioneer', score_date: '2026-06-06', score_value: 92, computed_from: 'Daily log algorithm v1' }
];

const defaultLabs: LabRecord[] = [
  {
    id: 'lr1',
    user_id: 'u_pioneer',
    test_date: '2026-03-15',
    fsh: 34.2,
    lh: 22.1,
    estradiol: 42,
    tsh: 2.1,
    t3: 1.2,
    t4: 7.5,
    vitamin_d: 22,
    calcium: 8.9,
    ldl: 112,
    hdl: 52,
    triglycerides: 135,
    hba1c: 5.4,
  },
  {
    id: 'lr2',
    user_id: 'u_pioneer',
    test_date: '2026-05-20',
    fsh: 45.8,
    lh: 28.5,
    estradiol: 29,
    tsh: 1.9,
    t3: 1.1,
    t4: 7.8,
    vitamin_d: 38,
    calcium: 9.4,
    ldl: 105,
    hdl: 56,
    triglycerides: 120,
    hba1c: 5.3,
  }
];

const defaultJournal: JournalEntry[] = [
  {
    id: 'je1',
    user_id: 'u_pioneer',
    entry_date: '2026-06-04',
    prompt_text: 'What parts of your changing body deserve the most validation today?',
    entry_text: 'Today I felt a sudden fatigue, but instead of resisting, I sat with myself, brewed Shatavari Kheer, and acknowledged that mine is a changing vessel that has supported me for over 48 years. My joints carried me, my heart beat strong.',
    word_count: 42,
  }
];

const defaultPrefs: UserPreferences = {
  id: 'pref1',
  user_id: 'u_pioneer',
  theme_accent: 'rose',
  language: 'EN',
  notification_preferences_json: JSON.stringify({ daily_reminder: true, community_circle: true, wellness_milestone: true }),
  care_partner_id: 'care_992'
};

const defaultMilestones: Milestone[] = [
  { id: 'm1', user_id: 'u_pioneer', milestone_key: 'first_log', unlocked_at: '2026-06-03T21:01:02Z' },
  { id: 'm2', user_id: 'u_pioneer', milestone_key: 'harmony_80', unlocked_at: '2026-06-05T21:30:05Z' }
];

const defaultPosts: CirclePost[] = [
  {
    id: 'p_post1',
    circle_id: 'cooling_oasis',
    user_id: 'u_other_1',
    is_anonymous: false,
    content: 'Has anyone experienced a sudden decline in hot flash intensity after switching to freshly ground cardamom and coconut oil before bedtime? It has changed my sleep completely.',
    created_at: '2026-06-06T14:20:00Z',
    user_display_name: 'Meenakshi Iyer',
    user_salutation: 'Mrs.',
    user_menopause_stage: 'Active Menopause',
    reactions: { Heart: 4, SunHorizon: 2, Leaf: 5 },
    user_has_reacted: ['Heart']
  },
  {
    id: 'p_post2',
    circle_id: 'cooling_oasis',
    user_id: 'u_pioneer',
    is_anonymous: true,
    content: 'Feeling sudden warmth in the middle of office briefings in New Delhi. Highly recommending a small sandalwood mist spray — it works instantly and brings back quiet balance.',
    created_at: '2026-06-07T05:10:00Z',
    user_display_name: 'Anonymous Sister',
    user_salutation: 'Ms.',
    user_menopause_stage: 'Active Menopause',
    reactions: { Heart: 8, SunHorizon: 6, Leaf: 7 },
    user_has_reacted: []
  }
];

const defaultExperiences: UserExperience[] = [
  {
    id: 'exp_1',
    user_id: 'u_pioneer',
    category: 'story',
    content: 'Managing early hot flashes was stressful, but tracking them daily in Nivarra helped me see a cooling trend when I switched to cardamom tea. Feels so safe to share!',
    is_anonymous: false,
    rating: 5,
    created_at: '2026-06-06T10:00:00Z',
    user_display_name: 'Vidya Sharma'
  },
  {
    id: 'exp_2',
    user_id: 'u_pioneer',
    category: 'suggestion',
    content: 'Could we add a tracker for sleep comfort temperatures? The Lunar Breath exercises are helping immensely to soothe my nervous system before resting!',
    is_anonymous: true,
    rating: 4,
    created_at: '2026-06-05T14:30:00Z',
    user_display_name: 'Anonymous Sister'
  }
];

// Seed storage
function safeGet<T>(key: string, defaultValue: T): T {
  const value = localStorage.getItem(key);
  if (!value) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  try {
    return JSON.parse(value);
  } catch {
    return defaultValue;
  }
}

function safeSet<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// Memory database object initialized from LocalStorage
export const dbStore = {
  getUser: (): User => safeGet(KEYS.USER, defaultUser),
  updateUser: (updates: Partial<User>): User => {
    const current = dbStore.getUser();
    const updated = { ...current, ...updates };
    safeSet(KEYS.USER, updated);
    return updated;
  },

  getLogs: (): DailyLog[] => safeGet(KEYS.LOGS, defaultLogs),
  addLog: (log: Omit<DailyLog, 'id' | 'user_id' | 'created_at'>): DailyLog => {
    const user = dbStore.getUser();
    const newLog: DailyLog = {
      ...log,
      id: 'log_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      created_at: new Date().toISOString()
    };
    const logs = dbStore.getLogs();
    logs.push(newLog);
    safeSet(KEYS.LOGS, logs);

    // Dynamic Harmony Score calculation on log additions
    const score = computeHarmony(newLog);
    dbStore.addHarmonyScore(score);

    // Milestone unlocking check
    dbStore.checkAndUnlockMilestones(logs, score);

    return newLog;
  },

  getHarmonyScores: (): HarmonyScore[] => safeGet(KEYS.HARMONY, defaultHarmony),
  addHarmonyScore: (score: number): HarmonyScore => {
    const user = dbStore.getUser();
    const newScore: HarmonyScore = {
      id: 'hs_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      score_date: new Date().toISOString().split('T')[0],
      score_value: score,
      computed_from: 'Daily log algorithm v1'
    };
    const scores = dbStore.getHarmonyScores();
    scores.push(newScore);
    safeSet(KEYS.HARMONY, scores);
    return newScore;
  },

  getLabs: (): LabRecord[] => safeGet(KEYS.LABS, defaultLabs),
  addLab: (lab: Omit<LabRecord, 'id' | 'user_id'>): LabRecord => {
    const user = dbStore.getUser();
    const newLab: LabRecord = {
      ...lab,
      id: 'lab_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id
    };
    const labs = dbStore.getLabs();
    labs.push(newLab);
    safeSet(KEYS.LABS, labs);
    return newLab;
  },

  getJournalEntries: (): JournalEntry[] => safeGet(KEYS.JOURNAL, defaultJournal),
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'user_id' | 'entry_date' | 'word_count'> & { mood?: string }): JournalEntry => {
    const user = dbStore.getUser();
    const word_count = entry.entry_text.trim().split(/\s+/).length;
    const newEntry: JournalEntry = {
      ...entry,
      id: 'jrn_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      entry_date: new Date().toISOString().split('T')[0],
      word_count,
      mood: entry.mood
    };
    const entries = dbStore.getJournalEntries();
    entries.unshift(newEntry);
    safeSet(KEYS.JOURNAL, entries);
    return newEntry;
  },

  getJournalDraft: (): { prompt_text: string; entry_text: string; updated_at: string; mood?: string } | null => {
    return safeGet(KEYS.DRAFTS, null);
  },
  saveJournalDraft: (draft: { prompt_text: string; entry_text: string; updated_at: string; mood?: string } | null): void => {
    safeSet(KEYS.DRAFTS, draft);
  },

  getSavedPosts: (): string[] => safeGet(KEYS.SAVED_POSTS, []),
  toggleSavedPost: (postId: string): boolean => {
    const list = dbStore.getSavedPosts();
    const idx = list.indexOf(postId);
    let isSaved = false;
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(postId);
      isSaved = true;
    }
    safeSet(KEYS.SAVED_POSTS, list);
    return isSaved;
  },

  getUserConnections: (): string[] => safeGet(KEYS.CONNECTIONS, []),
  toggleUserConnection: (userId: string): boolean => {
    const list = dbStore.getUserConnections();
    const idx = list.indexOf(userId);
    let isConnected = false;
    if (idx > -1) {
      list.splice(idx, 1);
    } else {
      list.push(userId);
      isConnected = true;
    }
    safeSet(KEYS.CONNECTIONS, list);
    return isConnected;
  },

  getCompanionMessages: (): CompanionMessage[] => safeGet(KEYS.COMPANION, []),
  addCompanionMessage: (role: 'user' | 'assistant', content: string, sessionId: string = 'sess_companion'): CompanionMessage => {
    const user = dbStore.getUser();
    const msg: CompanionMessage = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      session_id: sessionId,
      role,
      content,
      created_at: new Date().toISOString()
    };
    const msgs = dbStore.getCompanionMessages();
    msgs.push(msg);
    safeSet(KEYS.COMPANION, msgs);
    return msg;
  },

  getCirclePosts: (): CirclePost[] => safeGet(KEYS.POSTS, defaultPosts),
  addCirclePost: (
    content: string, 
    is_anonymous: boolean = false, 
    circleId: string = 'cooling_oasis',
    imageUrl?: string,
    interestTags?: string[],
    parentPostId?: string
  ): CirclePost => {
    const user = dbStore.getUser();
    const newPost: CirclePost = {
      id: 'post_' + Math.random().toString(36).substr(2, 9),
      circle_id: circleId,
      user_id: user.id,
      is_anonymous,
      content,
      created_at: new Date().toISOString(),
      user_display_name: is_anonymous ? 'Anonymous Sister' : user.display_name,
      user_salutation: user.salutation,
      user_menopause_stage: user.menopause_stage,
      reactions: { Heart: 0, SunHorizon: 0, Leaf: 0 },
      user_has_reacted: [],
      image_url: imageUrl,
      interest_tags: interestTags,
      parent_post_id: parentPostId
    };
    const posts = dbStore.getCirclePosts();
    posts.unshift(newPost);
    safeSet(KEYS.POSTS, posts);
    return newPost;
  },

  addReaction: (postId: string, reaction: 'Heart' | 'SunHorizon' | 'Leaf'): CirclePost | null => {
    const posts = dbStore.getCirclePosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      if (!post.reactions) post.reactions = { Heart: 0, SunHorizon: 0, Leaf: 0 };
      if (!post.user_has_reacted) post.user_has_reacted = [];

      const reactionIndex = post.user_has_reacted.indexOf(reaction);
      if (reactionIndex > -1) {
        // Remove reaction
        post.user_has_reacted.splice(reactionIndex, 1);
        post.reactions[reaction] = Math.max(0, (post.reactions[reaction] || 0) - 1);
      } else {
        // Add reaction
        post.user_has_reacted.push(reaction);
        post.reactions[reaction] = (post.reactions[reaction] || 0) + 1;
      }
      safeSet(KEYS.POSTS, posts);
      return post;
    }
    return null;
  },

  getBookings: (): SessionBooking[] => safeGet(KEYS.BOOKINGS, []),
  addBooking: (specialistId: string, date: string, time: string, notes: string): SessionBooking => {
    const user = dbStore.getUser();
    const newBooking: SessionBooking = {
      id: 'bk_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      specialist_id: specialistId,
      session_date: date,
      session_time: time,
      status: 'booked',
      video_room_url: 'https://ais-video.run.app/room/nivarra_' + Math.floor(Math.random() * 900000 + 100000),
      notes
    };
    const bookings = dbStore.getBookings();
    bookings.push(newBooking);
    safeSet(KEYS.BOOKINGS, bookings);
    return newBooking;
  },

  getPreferences: (): UserPreferences => safeGet(KEYS.PREFS, defaultPrefs),
  updatePreferences: (updates: Partial<UserPreferences>): UserPreferences => {
    const current = dbStore.getPreferences();
    const updated = { ...current, ...updates };
    safeSet(KEYS.PREFS, updated);
    return updated;
  },

  getMilestones: (): Milestone[] => safeGet(KEYS.MILESTONES, defaultMilestones),
  checkAndUnlockMilestones: (logs: DailyLog[], activeHarmonyScore: number) => {
    const unlocked = dbStore.getMilestones();
    const unlockedKeys = unlocked.map(m => m.milestone_key);
    const user = dbStore.getUser();

    const toUnlock: string[] = [];

    if (logs.length >= 5 && !unlockedKeys.includes('five_day_streak')) {
      toUnlock.push('five_day_streak');
    }
    if (activeHarmonyScore >= 90 && !unlockedKeys.includes('harmony_90')) {
      toUnlock.push('harmony_90');
    }

    if (toUnlock.length > 0) {
      toUnlock.forEach(key => {
        unlocked.push({
          id: 'ms_' + Math.random().toString(36).substr(2, 9),
          user_id: user.id,
          milestone_key: key,
          unlocked_at: new Date().toISOString()
        });
      });
      safeSet(KEYS.MILESTONES, unlocked);
    }
  },

  getExperiences: (): UserExperience[] => safeGet(KEYS.EXPERIENCES, defaultExperiences),
  addExperience: (category: 'story' | 'feedback' | 'suggestion', content: string, is_anonymous: boolean = false, rating?: number): UserExperience => {
    const user = dbStore.getUser();
    const newExp: UserExperience = {
      id: 'exp_' + Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      category,
      content,
      is_anonymous,
      rating,
      created_at: new Date().toISOString(),
      user_display_name: is_anonymous ? 'Anonymous Sister' : user.display_name
    };
    const exps = dbStore.getExperiences();
    exps.unshift(newExp);
    safeSet(KEYS.EXPERIENCES, exps);
    return newExp;
  }
};

// Harmony calculation formula helper
function computeHarmony(log: DailyLog): number {
  // Compute Harmony Score dynamically between 0 and 100
  // Higher sleep quality, lower hot flash, more hydration, movement increase the score
  const sleepPoints = log.sleep_quality * 6; // max 30
  const flashPoints = Math.max(0, 5 - log.hot_flash_intensity) * 6; // max 30
  const hydrationPoints = Math.min(10, log.hydration_cups) * 2; // max 20
  const movementPoints = Math.min(45, log.movement_minutes) * 0.44; // max 20
  return Math.round(sleepPoints + flashPoints + hydrationPoints + movementPoints);
}
