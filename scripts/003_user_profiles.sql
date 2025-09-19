-- User profiles and authentication setup
-- This script creates user-related tables with proper RLS policies

-- Create profiles table that references auth.users
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    display_name TEXT,
    email TEXT,
    phone TEXT,
    preferred_language TEXT DEFAULT 'en',
    notification_preferences JSONB DEFAULT '{"email": true, "sms": false, "push": true}',
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "profiles_select_own" ON public.profiles 
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own" ON public.profiles 
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON public.profiles 
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "profiles_delete_own" ON public.profiles 
    FOR DELETE USING (auth.uid() = id);

-- Add RLS policies to existing tables that reference users
ALTER TABLE scam_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;

-- Scam reports policies (users can view all, but only insert their own)
CREATE POLICY "scam_reports_select_all" ON scam_reports 
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "scam_reports_insert_own" ON scam_reports 
    FOR INSERT TO authenticated WITH CHECK (auth.uid() = reported_by);

CREATE POLICY "scam_reports_update_own" ON scam_reports 
    FOR UPDATE TO authenticated USING (auth.uid() = reported_by);

-- User reports policies (users can view all, manage their own)
CREATE POLICY "user_reports_select_all" ON user_reports 
    FOR SELECT TO authenticated USING (true);

CREATE POLICY "user_reports_insert_own" ON user_reports 
    FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "user_reports_update_own" ON user_reports 
    FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "user_reports_delete_own" ON user_reports 
    FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Alerts policies (users can only see their own alerts)
CREATE POLICY "alerts_select_own" ON alerts 
    FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "alerts_update_own" ON alerts 
    FOR UPDATE TO authenticated USING (auth.uid() = user_id);

-- Allow public read access to legitimate platforms and educational content
ALTER TABLE legitimate_platforms ENABLE ROW LEVEL SECURITY;
ALTER TABLE educational_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE url_scans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "legitimate_platforms_select_all" ON legitimate_platforms 
    FOR SELECT USING (true);

CREATE POLICY "educational_content_select_published" ON educational_content 
    FOR SELECT USING (is_published = true);

CREATE POLICY "url_scans_select_all" ON url_scans 
    FOR SELECT USING (true);

-- Create trigger to auto-create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    INSERT INTO public.profiles (id, display_name, email, preferred_language)
    VALUES (
        NEW.id,
        COALESCE(NEW.raw_user_meta_data ->> 'display_name', NEW.email),
        NEW.email,
        COALESCE(NEW.raw_user_meta_data ->> 'preferred_language', 'en')
    )
    ON CONFLICT (id) DO NOTHING;
    
    RETURN NEW;
END;
$$;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- Add updated_at trigger to profiles
CREATE TRIGGER update_profiles_updated_at 
    BEFORE UPDATE ON profiles 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
