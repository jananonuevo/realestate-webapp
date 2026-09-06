// Calendar configuration service for the signed-in admin's user_config row.
import { supabase } from '@/shared/lib/supabase'

export interface CalendarConfig {
  email: string
  calendar_id: string
  created_at?: string
}

const getCurrentUserEmail = async () => {
  const { data: { session } } = await supabase.auth.getSession()
  return session?.user.email?.trim().toLowerCase() ?? null
}

// Loads only the current admin's calendar configuration.
export const fetchCurrentCalendarConfig = async (): Promise<CalendarConfig> => {
  const email = await getCurrentUserEmail()

  if (!email) {
    throw new Error('You must be signed in to manage calendar configuration.')
  }

  const { data, error } = await supabase
    .from('user_config')
    .select('email, calendar_id, created_at')
    .eq('email', email)
    .maybeSingle()

  if (error) throw error

  return (data ?? { email, calendar_id: '' }) as CalendarConfig
}

// Creates or updates the current admin's configured Google Calendar id.
export const upsertCurrentCalendarConfig = async (calendarId: string): Promise<CalendarConfig> => {
  const email = await getCurrentUserEmail()

  if (!email) {
    throw new Error('You must be signed in to manage calendar configuration.')
  }

  const { data, error } = await supabase
    .from('user_config')
    .upsert({ email, calendar_id: calendarId.trim() }, { onConflict: 'email' })
    .select('email, calendar_id, created_at')
    .single()

  if (error) throw error

  return data as CalendarConfig
}
