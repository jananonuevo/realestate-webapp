import { useState, useEffect } from 'react'
import { supabase } from '@/shared/lib/supabase'
import { getErrorMessage } from '@/shared/lib/error'
import type { AuthChangeEvent, Session, User } from '@supabase/supabase-js'
import { toast } from 'react-hot-toast'

export const useAuth = () => {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleInitialSession = ({ data }: { data: { session: Session | null } }) => {
      setSession(data.session)
      setUser(data.session?.user ?? null)
      setLoading(false)
    }

    const handleAuthStateChange = (event: AuthChangeEvent, nextSession: Session | null) => {
      if (event === 'SIGNED_IN' && nextSession) {
        toast.success(`Welcome back, ${nextSession.user.user_metadata.full_name || 'Admin'}!`)
      }

      setSession(nextSession)
      setUser(nextSession?.user ?? null)
    }

    supabase.auth.getSession().then(handleInitialSession)

    const { data } = supabase.auth.onAuthStateChange(handleAuthStateChange)

    return () => data.subscription.unsubscribe()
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
