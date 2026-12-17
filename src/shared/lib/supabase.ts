import { createClient } from '@supabase/supabase-js'

const envUrl = import.meta.env.VITE_SUPABASE_URL
const envAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabaseUrl = envUrl || 'https://placeholder.supabase.co'
const supabaseAnonKey = envAnonKey || 'placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

/**
 * Verifies in development that Supabase env vars are loaded and accepted by the API gateway.
 */
async function verifySupabaseConnection(): Promise<void> {
  if (!envUrl || !envAnonKey) {
    console.warn('[Supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env; using placeholder values.')
    return
  }

  try {
    // /auth/v1/settings requires a valid apikey header and succeeds even when signed out.
    const response = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: supabaseAnonKey },
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error(`[Supabase] Connection check failed (${response.status}):`, errorText)
      return
    }

    console.info('[Supabase] Connection verified successfully.')
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error('[Supabase] Connection check failed:', message)
  }
}

if (import.meta.env.DEV) {
  void verifySupabaseConnection()
}
