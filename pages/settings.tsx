import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Bell, Lock, User, Globe, Trash2, Save } from 'lucide-react'

export default function SettingsPage() {
  const router = useRouter()
  const { user, signOut } = useAuth()
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    phone: '',
    locale: 'he'
  })
  const [notifications, setNotifications] = useState({
    email_bookings: true,
    email_messages: true,
    sms_bookings: true,
    sms_reminders: true
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadProfile()
  }, [user])

  const loadProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user?.id)
        .single()

      if (error) throw error

      if (data) {
        setProfile({
          full_name: data.full_name || '',
          email: user?.email || '',
          phone: data.phone || '',
          locale: data.locale || 'he'
        })
      }
    } catch (error) {
      console.error('Error loading profile:', error)
    }
  }

  const handleSaveProfile = async () => {
    setLoading(true)
    try {
      const { error } = await supabase
        .from('users')
        .update({
          full_name: profile.full_name,
          phone: profile.phone,
          locale: profile.locale
        })
        .eq('id', user?.id)

      if (error) throw error

      toast.success('✅ הפרופיל עודכן בהצלחה!')
    } catch (error: any) {
      console.error('Error updating profile:', error)
      toast.error('❌ שגיאה בעדכון פרופיל')
    } finally {
      setLoading(false)
    }
  }

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('❌ הסיסמאות לא תואמות')
      return
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('❌ הסיסמה חייבת להכיל לפחות 6 תווים')
      return
    }

    setLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword
      })

      if (error) throw error

      toast.success('✅ הסיסמה שונתה בהצלחה!')
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      })
    } catch (error: any) {
      console.error('Error changing password:', error)
      toast.error('❌ שגיאה בשינוי סיסמה')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      '⚠️ האם אתה בטוח שברצונך למחוק את החשבון?\n\nפעולה זו בלתי הפיכה ותמחק את כל המידע שלך.'
    )

    if (!confirmed) return

    const doubleConfirm = window.prompt(
      'כתוב "מחק" כדי לאשר את מחיקת החשבון:'
    )

    if (doubleConfirm !== 'מחק') {
      toast.error('מחיקה בוטלה')
      return
    }

    setLoading(true)
    try {
      // Delete user data
      await supabase.from('users').delete().eq('id', user?.id)
      
      // Sign out
      await signOut()
      
      toast.success('החשבון נמחק בהצלחה')
      router.push('/')
    } catch (error: any) {
      console.error('Error deleting account:', error)
      toast.error('❌ שגיאה במחיקת חשבון')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="spinner"></div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="hero-section mb-8">
          <h1 className="hero-title">⚙️ הגדרות</h1>
          <p className="hero-subtitle">
            נהל את הפרופיל והעדפות החשבון שלך
          </p>
        </div>

        {/* Profile Settings */}
        <GlassCard className="mb-6">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-israeli-blue" />
            <h2 className="text-2xl font-black text-israeli-blue">פרטים אישיים</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="input-label">שם מלא *</label>
              <input
                type="text"
                className="input-field"
                value={profile.full_name}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              />
            </div>

            <div>
              <label className="input-label">אימייל</label>
              <input
                type="email"
                className="input-field bg-gray-100"
                value={profile.email}
                disabled
              />
              <p className="text-xs text-slate-500 mt-1">
                לא ניתן לשנות את כתובת האימייל
              </p>
            </div>

            <div>
              <label className="input-label">טלפון</label>
              <input
                type="tel"
                className="input-field"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                placeholder="05X-XXXXXXX"
              />
            </div>

            <div>
              <label className="input-label">שפה</label>
              <select
                className="input-field"
                value={profile.locale}
                onChange={(e) => setProfile({ ...profile, locale: e.target.value })}
              >
                <option value="he">עברית</option>
                <option value="en">English</option>
                <option value="ru">Русский</option>
              </select>
            </div>

            <button
              onClick={handleSaveProfile}
              disabled={loading}
              className="btn-israeli flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {loading ? 'שומר...' : 'שמור שינויים'}
            </button>
          </div>
        </GlassCard>

        {/* Notifications */}
        <GlassCard className="mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-israeli-blue" />
            <h2 className="text-2xl font-black text-israeli-blue">התראות</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-israeli-blue">התראות במייל - הזמנות</div>
                <div className="text-sm text-slate-600">קבל עדכונים על הזמנות חדשות</div>
              </div>
              <input
                type="checkbox"
                checked={notifications.email_bookings}
                onChange={(e) => setNotifications({ ...notifications, email_bookings: e.target.checked })}
                className="w-5 h-5"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-israeli-blue">התראות במייל - הודעות</div>
                <div className="text-sm text-slate-600">קבל עדכונים על הודעות חדשות</div>
              </div>
              <input
                type="checkbox"
                checked={notifications.email_messages}
                onChange={(e) => setNotifications({ ...notifications, email_messages: e.target.checked })}
                className="w-5 h-5"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-israeli-blue">SMS - הזמנות</div>
                <div className="text-sm text-slate-600">קבל SMS על הזמנות חדשות</div>
              </div>
              <input
                type="checkbox"
                checked={notifications.sms_bookings}
                onChange={(e) => setNotifications({ ...notifications, sms_bookings: e.target.checked })}
                className="w-5 h-5"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="font-bold text-israeli-blue">SMS - תזכורות</div>
                <div className="text-sm text-slate-600">קבל תזכורות לפני אירועים</div>
              </div>
              <input
                type="checkbox"
                checked={notifications.sms_reminders}
                onChange={(e) => setNotifications({ ...notifications, sms_reminders: e.target.checked })}
                className="w-5 h-5"
              />
            </div>
          </div>
        </GlassCard>

        {/* Password */}
        <GlassCard className="mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-israeli-blue" />
            <h2 className="text-2xl font-black text-israeli-blue">שינוי סיסמה</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="input-label">סיסמה חדשה *</label>
              <input
                type="password"
                className="input-field"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                placeholder="לפחות 6 תווים"
              />
            </div>

            <div>
              <label className="input-label">אימות סיסמה *</label>
              <input
                type="password"
                className="input-field"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                placeholder="הזן שוב את הסיסמה החדשה"
              />
            </div>

            <button
              onClick={handleChangePassword}
              disabled={loading || !passwordData.newPassword}
              className="btn-israeli flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5" />
              {loading ? 'משנה סיסמה...' : 'שנה סיסמה'}
            </button>
          </div>
        </GlassCard>

        {/* Danger Zone */}
        <GlassCard className="border-2 border-red-200">
          <div className="flex items-center gap-3 mb-6">
            <Trash2 className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-black text-red-600">מחיקת חשבון</h2>
          </div>

          <p className="text-slate-700 mb-4">
            מחיקת החשבון תמחק את כל הנתונים שלך לצמיתות. 
            פעולה זו בלתי הפיכה!
          </p>

          <button
            onClick={handleDeleteAccount}
            disabled={loading}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-all"
          >
            מחק את החשבון שלי
          </button>
        </GlassCard>
      </div>
    </Layout>
  )
}

