
-- =========================================
-- Showing Day Planner - Supabase Database
-- =========================================

-- 1. Showings table
CREATE TABLE IF NOT EXISTS public.showings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  showing_date DATE NOT NULL,
  showing_time TIME NOT NULL,
  agent_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Weather cache table
CREATE TABLE IF NOT EXISTS public.weather_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city TEXT UNIQUE NOT NULL,
  forecast JSONB NOT NULL,
  fetched_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security
ALTER TABLE public.showings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weather_cache ENABLE ROW LEVEL SECURITY;

-- 4. Policies for the prototype
DROP POLICY IF EXISTS "showings_anon_all_access"
ON public.showings;

CREATE POLICY "showings_anon_all_access"
ON public.showings
FOR ALL
TO anon
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "weather_cache_anon_all_access"
ON public.weather_cache;

CREATE POLICY "weather_cache_anon_all_access"
ON public.weather_cache
FOR ALL
TO anon
USING (true)
WITH CHECK (true);

-- 5. Grant table permissions to the anon role
GRANT SELECT, INSERT, UPDATE, DELETE
ON public.showings TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE
ON public.weather_cache TO anon;
