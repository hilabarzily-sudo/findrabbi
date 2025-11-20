import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { User, Mail, Phone, Calendar, Edit } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const router = useRouter()
  const { user, signOut } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [events, setEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadProfileData()
  }, [user])

  const loadProfileData = async () => {
    if (!user) return

    try {
      // Load user profile
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()

      if (userError) throw userError
      setProfile(userData)

      // Load recent events
      const { data: eventsData, error: eventsError } = await supabase
        .from('events')
        .select(`
          *,
          rabbis(
            users!inner(full_name)
          )
        `)
        .eq('customer_id', user.id)
        .order('event_datetime', { ascending: false })
        .limit(3)

      if (eventsError) throw eventsError
      setEvents(eventsData || [])
    } catch (error) {
      console.error('Error loading profile:', error)
      toast.error('שגיאה בטעינת פרופיל')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    if (confirm('❓ האם אתה בטוח שברצונך לצאת?')) {
      await signOut()
      toast.success('👋 התנתקת בהצלחה')
      router.push('/')
    }
  }

  const getEventTypeEmoji = (type: string) => {
    const emojis: any = {
      'wedding': '💍',
      'brit': '👶',
      'bar_bat_mitzvah': '🎂',
      'engagement': '💕',
      'memorial': '🕯️',
      'shabbat_chatan': '🌅'
    }
    return emojis[type] || '🎉'
  }

  const getStatusBadge = (status: string) => {
    const badges: any = {
      'requested': { text: '⏳ ממתין', color: 'text-yellow-600' },
      'pending': { text: '⏳ ממתין', color: 'text-yellow-600' },
      'confirmed': { text: '✓ אושר', color: 'text-israeli-blue-light' },
      'cancelled': { text: '✕ בוטל', color: 'text-red-600' },
      'completed': { text: '✓ הושלם', color: 'text-green-600' }
    }
    return badges[status] || { text: status, color: 'text-gray-600' }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-israeli-blue-light font-bold text-lg">טוען פרופיל...</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Profile Header */}
        <div className="hero-section mb-8 text-center">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-white/80 backdrop-blur-xl rounded-full mx-auto mb-5 flex items-center justify-center text-6xl shadow-xl border-4 border-white/50 animate-float">
              {profile?.full_name?.[0] || '👤'}
            </div>
          </div>
          <h1 className="hero-title text-4xl mb-3">
            {profile?.full_name || user?.email?.split('@')[0]}
          </h1>
          <p className="hero-subtitle text-lg">
            לקוח מאומת ✓
          </p>
          <div className="flex justify-center gap-3 flex-wrap mt-5">
            <span className="badge">📅 {events.length} אירועים</span>
            <span className="badge">⭐ VIP</span>
            <span className="badge">
              📆 הצטרף ב-{new Date(profile?.created_at).toLocaleDateString('he-IL', { month: 'long', year: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Account Details */}
        <GlassCard className="mb-6">
          <h3 className="text-xl font-black text-israeli-blue mb-5 flex items-center gap-2">
            👤 פרטי חשבון
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold flex items-center gap-2">
                <Mail className="w-4 h-4" />
                אימייל
              </span>
              <span className="font-black text-israeli-blue">
                {user?.email}
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold flex items-center gap-2">
                <Phone className="w-4 h-4" />
                טלפון
              </span>
              <span className="font-black text-israeli-blue">
                {profile?.phone || 'לא הוגדר'}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-israeli-blue-light font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                הצטרפות
              </span>
              <span className="font-black text-israeli-blue">
                {new Date(profile?.created_at).toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Recent Bookings */}
        {events.length > 0 && (
          <GlassCard className="mb-6">
            <h3 className="text-xl font-black text-israeli-blue mb-5 flex items-center gap-2">
              📋 הזמנות אחרונות
            </h3>
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex justify-between items-center py-3 border-b border-israeli-blue/10 last:border-b-0"
                >
                  <span className="text-israeli-blue-light font-semibold">
                    {getEventTypeEmoji(event.event_type)}
                    {' '}
                    {event.event_type === 'wedding' && 'חתונה'}
                    {event.event_type === 'brit' && 'ברית מילה'}
                    {event.event_type === 'bar_bat_mitzvah' && 'בר/בת מצווה'}
                    {event.event_type === 'engagement' && 'אירוסין'}
                    {event.event_type === 'memorial' && 'אזכרה'}
                    {event.event_type === 'shabbat_chatan' && 'שבת חתן/כלה'}
                    {' • '}
                    {new Date(event.event_datetime).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric', year: '2-digit' })}
                  </span>
                  <span className={`font-black ${getStatusBadge(event.status).color}`}>
                    {getStatusBadge(event.status).text}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Actions */}
        <div className="space-y-4">
          <button
            onClick={() => toast('⚙️ עריכת פרופיל (בפיתוח)')}
            className="w-full py-4 px-6 bg-white/50 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all flex items-center justify-center gap-2"
          >
            <Edit className="w-5 h-5" />
            ערוך פרופיל
          </button>
          <button
            onClick={handleLogout}
            className="btn-israeli w-full py-4 bg-red-500 hover:bg-red-600"
          >
            🚪 יציאה מהחשבון
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
          <div className="stat-card">
            <div className="stat-number">{events.length}</div>
            <div className="stat-label">אירועים</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{events.filter(e => e.status === 'confirmed').length}</div>
            <div className="stat-label">מאושרים</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{events.filter(e => e.status === 'completed').length}</div>
            <div className="stat-label">הושלמו</div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
