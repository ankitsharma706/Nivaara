/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { User, DailyLog, HarmonyScore, LabRecord, JournalEntry } from '../../types';

// Detect credentials in environment (Vite frontend or Express server-side fallback)
const supabaseUrl = ((import.meta as any).env?.VITE_SUPABASE_URL as string) || (process?.env?.NEXT_PUBLIC_SUPABASE_URL as string) || '';
const supabaseAnonKey = ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) || (process?.env?.NEXT_PUBLIC_SUPABASE_ANON_KEY as string) || '';

let supabaseInstance: SupabaseClient | null = null;

/**
 * Lazy-initialized Supabase client.
 * Returns null if environment variables are not configured yet, allowing graceful sandbox fallback.
 */
export function getSupabase(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }
  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseAnonKey);
    } catch (e) {
      console.error('Failed to initialize Supabase client:', e);
    }
  }
  return supabaseInstance;
}

/**
 * Production Supabase DB schema syncing adapter
 */
export const supabaseAdapter = {
  // Check connection
  isActive: (): boolean => {
    return !!getSupabase();
  },

  // 1. Users Queries (Supabase RLS Active)
  getUser: async (userId: string): Promise<User | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.warn(`[Supabase] getUser fallback: ${error.message}`);
      return null;
    }
    return data as User;
  },

  updateUser: async (userId: string, updates: Partial<User>): Promise<User | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('[Supabase] Failed to update user profile:', error);
      throw error;
    }
    return data as User;
  },

  // 2. Daily Logs Queries
  getLogs: async (userId: string): Promise<DailyLog[]> => {
    const supabase = getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('user_id', userId)
      .order('log_date', { ascending: false });

    if (error) {
      console.error('[Supabase] Failed to fetch daily logs:', error);
      return [];
    }
    return data as DailyLog[];
  },

  addLog: async (log: Omit<DailyLog, 'id'>): Promise<DailyLog | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('daily_logs')
      .insert([log])
      .select()
      .single();

    if (error) {
      console.error('[Supabase] Failed to save daily log to cloud:', error);
      throw error;
    }
    return data as DailyLog;
  },

  // 3. Harmony Scores
  getHarmonyScores: async (userId: string): Promise<HarmonyScore[]> => {
    const supabase = getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('harmony_scores')
      .select('*')
      .eq('user_id', userId)
      .order('score_date', { ascending: true });

    if (error) {
      console.error('[Supabase] Failed to fetch harmony scores:', error);
      return [];
    }
    return data as HarmonyScore[];
  },

  addHarmonyScore: async (score: Omit<HarmonyScore, 'id'>): Promise<HarmonyScore | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('harmony_scores')
      .insert([score])
      .select()
      .single();

    if (error) {
      console.error('[Supabase] Failed to persist harmony score:', error);
      throw error;
    }
    return data as HarmonyScore;
  },

  // 4. Lab Reports
  getLabs: async (userId: string): Promise<LabRecord[]> => {
    const supabase = getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('lab_records')
      .select('*')
      .eq('user_id', userId)
      .order('test_date', { ascending: false });

    if (error) {
      console.error('[Supabase] Failed to retrieve laboratory records:', error);
      return [];
    }
    return data as LabRecord[];
  },

  addLab: async (lab: Omit<LabRecord, 'id'>): Promise<LabRecord | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('lab_records')
      .insert([lab])
      .select()
      .single();

    if (error) {
      console.error('[Supabase] Failed to log clinical laboratory parameters:', error);
      throw error;
    }
    return data as LabRecord;
  },

  // 5. Emotional Journaling
  getJournalEntries: async (userId: string): Promise<JournalEntry[]> => {
    const supabase = getSupabase();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .order('entry_date', { ascending: false });

    if (error) {
      console.error('[Supabase] Failed to pull reflective journals:', error);
      return [];
    }
    return data as JournalEntry[];
  },

  addJournalEntry: async (entry: Omit<JournalEntry, 'id'>): Promise<JournalEntry | null> => {
    const supabase = getSupabase();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from('journal_entries')
      .insert([entry])
      .select()
      .single();

    if (error) {
      console.error('[Supabase] Failed to write journal entry to cloud:', error);
      throw error;
    }
    return data as JournalEntry;
  }
};
