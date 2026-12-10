import { createClient } from '@supabase/supabase-js';

// These are public browser credentials. Row-level security protects the data.
// They come from the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY build
// variables (GitHub Actions secrets for the live site, .env locally).
// There is deliberately no fallback: this app must never connect to another
// club's database by accident.
const url = import.meta.env.VITE_SUPABASE_URL || '';
const key = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabaseUrl = url;
export const isSupabaseConfigured = Boolean(url && key);
export const supabase = isSupabaseConfigured
  ? createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    })
  : null;
