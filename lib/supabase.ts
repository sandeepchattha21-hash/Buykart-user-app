import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// Publishable (anon) credentials are designed to ship to the browser; RLS protects the data.
const DEFAULT_URL = 'https://gcunueehisacwiuwbxvy.supabase.co'
const DEFAULT_PUBLISHABLE_KEY = 'sb_publishable_j0l80oxb-PMDl2CbEViuXg_5bDGBd5y'

function normalizeUrl(raw: string) {
  return raw.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '')
}

const supabaseUrl = normalizeUrl(process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_URL)
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_PUBLISHABLE_KEY

let client: SupabaseClient | null = null

export function getSupabase() {
  if (!client) {
    client = createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  }
  return client
}
