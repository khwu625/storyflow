
import { createClient } from '@supabase/supabase-js';

/**
 * Supabase Configuration
 * 
 * RUN THIS SQL IN YOUR SUPABASE SQL EDITOR:
 * 
 * CREATE TABLE public.users (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   email TEXT UNIQUE NOT NULL,
 *   password TEXT NOT NULL,
 *   country TEXT,
 *   status TEXT DEFAULT 'active',
 *   youtube_connected BOOLEAN DEFAULT false,
 *   income_generated NUMERIC DEFAULT 0,
 *   active_template_id TEXT DEFAULT '1',
 *   timestamp TIMESTAMPTZ DEFAULT now()
 * );
 * ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public Access" ON public.users FOR ALL USING (true) WITH CHECK (true);
 */

const supabaseUrl = 'https://bhmhqvxqsfgpbkzethjn.supabase.co';
const supabaseAnonKey = 'sb_publishable_4RNtDrAmVG3Rp55-X2hkNQ_-bLiDo1G';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
