-- ==============================================================================
-- HEALCODE / HEALCORE HOME HEALTHCARE — COMPLETE DATABASE SCHEMA MIGRATION
-- Database: PostgreSQL (Supabase)
-- Version: 20261021_healcode_initial_schema (Self-Contained & Fully Idempotent)
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. PROFILES TABLE (Registered user profiles linked to Supabase auth.users)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  full_name TEXT,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'patient' CHECK (role IN ('patient', 'staff', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. SERVICES TABLE (Catalog of Home Healthcare Services)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL UNIQUE,
  tag TEXT NOT NULL,
  description TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_services_is_active ON public.services(is_active);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access to active services" ON public.services;
CREATE POLICY "Allow public read access to active services"
  ON public.services FOR SELECT
  USING (is_active = true);

-- Seed Healcode 8 Core Home Healthcare Services
INSERT INTO public.services (title, tag, description, is_active)
VALUES
  ('Doctor Consultation', 'TELEHEALTH', 'Chat or speak with a doctor remotely for medical guidance, diagnosis, and prescription support.', true),
  ('Nurse at Home', 'HOME NURSING', 'Professional nursing support at the patient’s home for post-op care, monitoring, and daily assistance.', true),
  ('Blood Sample Collection', 'LAB SAMPLING', 'Convenient sample collection from the comfort of home by trained lab technicians with fast reports.', true),
  ('BP & Sugar Check', 'VITALS', 'Basic health monitoring, vital signs checked and clearly explained at home by trained personnel.', true),
  ('Wound Care & Dressing', 'DRESSING', 'Home assistance for cleaning, surgical dressing, burn care, and antiseptic wound management.', true),
  ('Cannula & Drip Assistance', 'IV DRIP', 'Professional assistance with cannula insertion, IV drip setup, and fluid administration at home.', true),
  ('Injection Services', 'INJECTIONS', 'Home injection administration (IM/IV/SC) by qualified medical staff where appropriate and permitted.', true),
  ('Elderly Care', 'ELDERLY CARE', 'Ongoing compassionate support, mobility help, and medicine tracking for elderly patients needing care at home.', true)
ON CONFLICT (title) DO UPDATE
SET
  tag = EXCLUDED.tag,
  description = EXCLUDED.description,
  is_active = EXCLUDED.is_active;

-- ------------------------------------------------------------------------------
-- 3. APPOINTMENTS TABLE (Home Care Service Booking Requests)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  service TEXT NOT NULL,
  area_city TEXT NOT NULL,
  preferred_time TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON public.appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON public.appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_created_at ON public.appointments(created_at DESC);

ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow anyone to insert appointment" ON public.appointments;
CREATE POLICY "Allow anyone to insert appointment"
  ON public.appointments FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users can view their own appointments" ON public.appointments;
CREATE POLICY "Users can view their own appointments"
  ON public.appointments FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own appointments" ON public.appointments;
CREATE POLICY "Users can update their own appointments"
  ON public.appointments FOR UPDATE
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 4. HEALCODE LEADS TABLE (Contact Inquiries & Support Leads)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.healcode_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  message TEXT NOT NULL,
  source TEXT DEFAULT 'website_contact',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_healcode_leads_created_at ON public.healcode_leads(created_at DESC);

ALTER TABLE public.healcode_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public to submit leads" ON public.healcode_leads;
CREATE POLICY "Allow public to submit leads"
  ON public.healcode_leads FOR INSERT
  WITH CHECK (true);

-- ------------------------------------------------------------------------------
-- 5. AUTOMATIC USER PROFILE CREATION TRIGGER ON SIGNUP
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, role)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', ''),
    COALESCE(new.raw_user_meta_data->>'phone', ''),
    'patient'
  )
  ON CONFLICT (id) DO UPDATE
  SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
    phone = COALESCE(EXCLUDED.phone, public.profiles.phone),
    updated_at = timezone('utc'::text, now());
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
