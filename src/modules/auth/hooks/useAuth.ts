import { useState, useEffect } from 'react'
import { supabase } from '@/shared/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'
import { toast } from 'react-hot-toast'

const getErrorMessage = (error: unknown) => error instanceof Error ? error.message : 'Unknown error'

export const useAuth = () => {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        toast.success(`Welcome back, ${session.user.user_metadata.full_name || 'Admin'}!`)
      }

      setSession(session)
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          scopes: 'openid email profile https://www.googleapis.com/auth/calendar.events',
          redirectTo: window.location.origin,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        }
      })
      if (error) throw error
    } catch (error: unknown) {
      toast.error(`Login failed: ${getErrorMessage(error)}`)
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      toast.success('Successfully logged out')
    } catch (error: unknown) {
      toast.error(`Logout failed: ${getErrorMessage(error)}`)
    }
  }

  return { session, user, loading, signInWithGoogle, signOut }
}
