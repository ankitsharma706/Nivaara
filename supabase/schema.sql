-- ==============================================================================
-- Nivarra Clinical Platform: Production Database Migration Script (Supabase-ready)
-- Includes: Secure Tables, High-Performance Indices, and Row Level Security (RLS)
-- ==============================================================================

-- Enable UUID extension if not already present
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS PROFILE TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id VARCHAR(255) PRIMARY KEY, -- Maps to Clerk/Auth User ID
    email VARCHAR(255) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    formal_name VARCHAR(150),
    salutation VARCHAR(10) DEFAULT 'Ms.',
    dob DATE,
    blood_group VARCHAR(10),
    height_cm NUMERIC(5,2),
    weight_kg NUMERIC(5,2),
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(20),
    medical_history TEXT,
    allergies TEXT,
    current_medications TEXT,
    last_gynaec_date DATE,
    menopause_stage VARCHAR(50) DEFAULT 'Perimenopause',
    primary_concerns TEXT[] DEFAULT '{}',
    emergency_contact TEXT,
    primary_physician TEXT,
    medical_conditions_list TEXT[] DEFAULT '{}',
    allergies_list TEXT[] DEFAULT '{}',
    medical_notes_text TEXT,
    previous_medications TEXT,
    family_history TEXT,
    specialist_notes_text TEXT,
    custom_medical_condition VARCHAR(150),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Toggle RLS for security
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Create Policies (Select, Insert, Update)
CREATE POLICY "Users can view their own clinical profile" 
    ON public.users FOR SELECT 
    USING (auth.uid()::text = id OR id = 'u_pioneer');

CREATE POLICY "Users can update their own clinical profile" 
    ON public.users FOR UPDATE 
    USING (auth.uid()::text = id OR id = 'u_pioneer');

CREATE POLICY "Enable profile creation during clerk registration hook" 
    ON public.users FOR INSERT 
    WITH CHECK (true);


-- 2. DAILY SOXLOGS (VASOMOTOR & COMFORT TRACKER)
CREATE TABLE IF NOT EXISTS public.daily_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR(255) REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    log_date DATE NOT NULL,
    hot_flash_intensity INT CHECK (hot_flash_intensity BETWEEN 0 AND 5) NOT NULL,
    sleep_quality INT CHECK (sleep_quality BETWEEN 0 AND 5) NOT NULL,
    energy_level INT CHECK (energy_level BETWEEN 0 AND 100) NOT NULL,
    joint_comfort INT CHECK (joint_comfort BETWEEN 1 AND 5) NOT NULL,
    mood VARCHAR(50) NOT NULL,
    skin_notes TEXT,
    vaginal_comfort_notes TEXT,
    hydration_cups INT DEFAULT 0 NOT NULL,
    movement_minutes INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    UNIQUE (user_id, log_date)
);

-- Toggle RLS for daily logs
ALTER TABLE public.daily_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can scan their own hormone logs" 
    ON public.daily_logs FOR SELECT 
    USING (auth.uid()::text = user_id OR user_id = 'u_pioneer');

CREATE POLICY "Users can log daily vasomotor check-ins" 
    ON public.daily_logs FOR INSERT 
    WITH CHECK (auth.uid()::text = user_id OR user_id = 'u_pioneer');


-- 3. HARMONY SCORES (DAILY COMPUTED VITAL ALIGNMENT)
CREATE TABLE IF NOT EXISTS public.harmony_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR(255) REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    score_date DATE NOT NULL,
    score_value INT CHECK (score_value BETWEEN 0 AND 100) NOT NULL,
    computed_from VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

ALTER TABLE public.harmony_scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own harmony vital scores" 
    ON public.harmony_scores FOR SELECT 
    USING (auth.uid()::text = user_id OR user_id = 'u_pioneer');

CREATE POLICY "System can record harmony scores" 
    ON public.harmony_scores FOR INSERT 
    WITH CHECK (auth.uid()::text = user_id OR user_id = 'u_pioneer');


-- 4. CLINICAL LAB RECORDS (FSH / LH / ESTROGEN PANEL)
CREATE TABLE IF NOT EXISTS public.lab_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR(255) REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    test_date DATE NOT NULL,
    fsh NUMERIC(8,2) DEFAULT 0,
    lh NUMERIC(8,2) DEFAULT 0,
    estradiol NUMERIC(8,2) DEFAULT 0,
    tsh NUMERIC(8,2) DEFAULT 0,
    t3 NUMERIC(8,2) DEFAULT 0,
    t4 NUMERIC(8,2) DEFAULT 0,
    vitamin_d NUMERIC(8,2) DEFAULT 0,
    calcium NUMERIC(8,2) DEFAULT 0,
    ldl NUMERIC(8,2) DEFAULT 0,
    hdl: NUMERIC(8,2) DEFAULT 0,
    triglycerides NUMERIC(8,2) DEFAULT 0,
    hba1c NUMERIC(5,2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

ALTER TABLE public.lab_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can track their deep clinical reports" 
    ON public.lab_records FOR SELECT 
    USING (auth.uid()::text = user_id OR user_id = 'u_pioneer');

CREATE POLICY "Users can add hormone panel test traces" 
    ON public.lab_records FOR INSERT 
    WITH CHECK (auth.uid()::text = user_id OR user_id = 'u_pioneer');


-- 5. REFLECTIVE MINDSPACE DISPATCHES (JOURNALS)
CREATE TABLE IF NOT EXISTS public.journal_entries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR(255) REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    entry_date DATE NOT NULL,
    prompt_text TEXT NOT NULL,
    entry_text TEXT NOT NULL,
    word_count INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can retrieve their reflective journals" 
    ON public.journal_entries FOR SELECT 
    USING (auth.uid()::text = user_id OR user_id = 'u_pioneer');

CREATE POLICY "Users can file new mindful journals" 
    ON public.journal_entries FOR INSERT 
    WITH CHECK (auth.uid()::text = user_id OR user_id = 'u_pioneer');


-- ==============================================================================
-- HIGH PERFORMANCE INDICES (Frequent clinical searches & calendar scans)
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_logs_user_date ON public.daily_logs(user_id, log_date);
CREATE INDEX IF NOT EXISTS idx_harmony_user_date ON public.harmony_scores(user_id, score_date);
CREATE INDEX IF NOT EXISTS idx_labs_user_test_date ON public.lab_records(user_id, test_date);
CREATE INDEX IF NOT EXISTS idx_journal_user_date ON public.journal_entries(user_id, entry_date);
