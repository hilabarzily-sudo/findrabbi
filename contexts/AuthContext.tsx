import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string, userData: any) => Promise<void>
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  updatePassword: (newPassword: string) => Promise<void>
  updateProfile: (data: any) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      setLoading(true)
      
      // Sign up user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData,
          emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email,
            full_name: userData.full_name,
            phone: userData.phone,
            user_type: userData.user_type || 'customer',
            locale: 'he'
          })

        if (profileError) {
          console.error('Profile creation error:', profileError)
          throw new Error('שגיאה ביצירת פרופיל משתמש: ' + profileError.message)
        }

        // If rabbi, create rabbi profile
        if (userData.user_type === 'rabbi') {
          const { error: rabbiError } = await supabase
            .from('rabbis')
            .insert({
              user_id: authData.user.id,
              denomination: userData.denomination,
              languages: userData.languages || ['hebrew'],
              ordination_year: userData.ordination_year,
              years_experience: userData.experience_years || 0,
              about: userData.about || '',
              verified_status: 'pending'
            })

          if (rabbiError) {
            console.error('Rabbi profile creation error:', rabbiError)
            throw new Error('שגיאה ביצירת פרופיל רב: ' + rabbiError.message)
          }
        }

        // Success! Redirect to home with success message
        toast.success('🎉 ההרשמה הושלמה בהצלחה! ברוך הבא למערכת')
        
        // Small delay to show the toast
        setTimeout(() => {
          router.push('/')
        }, 1000)
      }
    } catch (error: any) {
      console.error('Signup error:', error)
      const errorMessage = error.message || 'שגיאה בהרשמה'
      
      // Better error messages
      if (errorMessage.includes('already registered')) {
        toast.error('❌ המייל כבר רשום במערכת')
      } else if (errorMessage.includes('Password')) {
        toast.error('❌ הסיסמה חייבת להיות באורך 6 תווים לפחות')
      } else if (errorMessage.includes('row-level security')) {
        toast.error('❌ שגיאה בהרשאות. אנא נסה שוב או פנה לתמיכה')
      } else {
        toast.error('❌ ' + errorMessage)
      }
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      setLoading(true)
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      // Success! Show toast and redirect
      toast.success('🎉 התחברת בהצלחה! ברוך הבא')
      
      // Small delay to show the toast
      setTimeout(() => {
        router.push('/')
      }, 1000)
    } catch (error: any) {
      console.error('Login error:', error)
      const errorMessage = error.message || 'שגיאה בהתחברות'
      
      // Better error messages
      if (errorMessage.includes('Invalid login credentials')) {
        toast.error('❌ שם משתמש או סיסמה שגויים')
      } else if (errorMessage.includes('Email not confirmed')) {
        toast.error('❌ נא לאמת את כתובת המייל שלך')
      } else {
        toast.error('❌ ' + errorMessage)
      }
      throw error
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      router.push('/')
      toast.success('התנתקת בהצלחה')
    } catch (error: any) {
      toast.error(error.message || 'שגיאה בהתנתקות')
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (email: string) => {
    try {
      setLoading(true)
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password`
      })

      if (error) throw error
      
      toast.success('נשלח קישור לאיפוס סיסמה לאימייל שלך')
    } catch (error: any) {
      toast.error(error.message || 'שגיאה בשליחת איפוס סיסמה')
    } finally {
      setLoading(false)
    }
  }

  const updatePassword = async (newPassword: string) => {
    try {
      setLoading(true)
      
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      })

      if (error) throw error
      
      toast.success('הסיסמה עודכנה בהצלחה')
      router.push('/dashboard')
    } catch (error: any) {
      toast.error(error.message || 'שגיאה בעדכון סיסמה')
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (data: any) => {
    try {
      setLoading(true)
      
      if (!user) throw new Error('לא מחובר')

      const { error } = await supabase
        .from('users')
        .update(data)
        .eq('id', user.id)

      if (error) throw error
      
      toast.success('הפרופיל עודכן בהצלחה')
    } catch (error: any) {
      toast.error(error.message || 'שגיאה בעדכון פרופיל')
    } finally {
      setLoading(false)
    }
  }

  const value = {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Protected route wrapper
export function withAuth<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  return function ProtectedComponent(props: P) {
    const { user, loading } = useAuth()
    const router = useRouter()

    useEffect(() => {
      if (!loading && !user) {
        router.push('/auth/login')
      }
    }, [user, loading, router])

    if (loading) {
      return (
        <div className="flex items-center justify-center min-h-screen">
          <div className="spinner" />
        </div>
      )
    }

    if (!user) {
      return null
    }

    return <Component {...props} />
  }
}