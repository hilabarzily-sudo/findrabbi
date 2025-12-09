import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [events, setEvents] = useState<any[]>([])
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadDashboardData()
  }, [user])

  const loadDashboardData = async () => {
    if (!user) return

    try {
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
        .limit(10)

      if (eventsError) throw eventsError

      setEvents(eventsData || [])

      // Calculate stats
      const confirmed = eventsData?.filter((e: any) => e.status === 'confirmed').length || 0
      const pending = eventsData?.filter((e: any) => e.status === 'requested' || e.status === 'pending').length || 0
      const cancelled = eventsData?.filter((e: any) => e.status === 'cancelled').length || 0

      setStats({
        total: eventsData?.length || 0,
        confirmed,
        pending,
        cancelled
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
      toast.error('שגיאה בטעינת נתונים')
    } finally {
      setLoading(false)
    }
  }

  const getStatusBadge = (status: string) => {
    const badges: any = {
      'requested': { text: '⏳ ממתין', color: 'text-yellow-600' },
      'pending': { text: '⏳ ממתין', color: 'text-yellow-600' },
      'confirmed': { text: '✓ אושר', color: 'text-green-600' },
      'cancelled': { text: '✕ בוטל', color: 'text-red-600' },
      'completed': { text: '✓ הושלם', color: 'text-blue-600' }
    }
    return badges[status] || { text: status, color: 'text-gray-600' }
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

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title">👋 שלום, {user?.email?.split('@')[0]}!</h1>
          <p className="hero-subtitle">ברוך הבא לדשבורד האישי שלך</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="stat-card">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">סה"כ אירועים</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.confirmed}</div>
            <div className="stat-label">מאושרים</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.pending}</div>
            <div className="stat-label">ממתינים</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{stats.cancelled}</div>
            <div className="stat-label">בוטלו</div>
          </div>
        </div>

        {/* Events List */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-black gradient-text-israeli">
              📅 האירועים שלי
            </h2>
            <Link
              href="/search"
              className="text-israeli-blue-light font-bold hover:text-israeli-blue transition-colors"
            >
              + הזמן רב חדש
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-20">
              <div className="spinner mx-auto mb-6"></div>
              <p className="text-israeli-blue-light font-bold text-lg">טוען אירועים...</p>
            </div>
          ) : events.length > 0 ? (
            <div className="space-y-4">
              {events.map((event) => (
                <GlassCard key={event.id}>
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{getEventTypeEmoji(event.event_type)}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-black text-israeli-blue">
                          {event.event_type === 'wedding' && 'חתונה'}
                          {event.event_type === 'brit' && 'ברית מילה'}
                          {event.event_type === 'bar_bat_mitzvah' && 'בר/בת מצווה'}
                          {event.event_type === 'engagement' && 'אירוסין'}
                          {event.event_type === 'memorial' && 'אזכרה'}
                          {event.event_type === 'shabbat_chatan' && 'שבת חתן/כלה'}
                        </h3>
                        <span className={`font-bold ${getStatusBadge(event.status).color}`}>
                          {getStatusBadge(event.status).text}
                        </span>
                      </div>
                      <p className="text-sm text-israeli-blue-light font-semibold mb-2">
                        📅 {new Date(event.event_datetime).toLocaleDateString('he-IL', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-sm text-israeli-blue-light font-semibold mb-2">
                        👨‍🦳 {event.rabbis?.users?.full_name || 'רב לא צוין'}
                      </p>
                      <p className="text-sm text-israeli-blue-light font-semibold">
                        📍 {event.venue_address}
                      </p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            <GlassCard className="text-center py-20">
              <div className="text-8xl mb-6 opacity-30">📅</div>
              <h3 className="text-2xl font-black gradient-text-israeli mb-3">
                אין אירועים עדיין
              </h3>
              <p className="text-israeli-blue-light font-semibold mb-6">
                התחל לחפש רב לאירוע הבא שלך!
              </p>
              <Link href="/search">
                <button className="btn-israeli inline-block px-8">
                  🔍 חפש רבנים
                </button>
              </Link>
            </GlassCard>
          )}
        </section>
      </div>
    </Layout>
  )
}
