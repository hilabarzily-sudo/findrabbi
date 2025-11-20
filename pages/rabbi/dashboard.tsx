import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { 
  Calendar, 
  MessageCircle, 
  DollarSign, 
  Star, 
  TrendingUp,
  CheckCircle,
  Clock,
  XCircle,
  Users,
  Settings
} from 'lucide-react'
import toast from 'react-hot-toast'

interface Stats {
  totalBookings: number
  pendingRequests: number
  completedEvents: number
  totalEarnings: number
  averageRating: number
  reviewCount: number
}

interface Booking {
  id: string
  event_type: string
  event_datetime: string
  venue_address: string
  status: string
  users: {
    full_name: string
    phone: string
  }
}

export default function RabbiDashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const [rabbiId, setRabbiId] = useState<string | null>(null)
  const [stats, setStats] = useState<Stats>({
    totalBookings: 0,
    pendingRequests: 0,
    completedEvents: 0,
    totalEarnings: 0,
    averageRating: 0,
    reviewCount: 0
  })
  const [recentBookings, setRecentBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadRabbiProfile()
    }
  }, [user])

  useEffect(() => {
    if (rabbiId) {
      loadStats()
      loadRecentBookings()
    }
  }, [rabbiId])

  const loadRabbiProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select('id, rating_avg, reviews_count')
        .eq('user_id', user?.id)
        .single()

      if (error) throw error
      
      if (data) {
        setRabbiId(data.id)
        setStats(prev => ({
          ...prev,
          averageRating: data.rating_avg || 0,
          reviewCount: data.reviews_count || 0
        }))
      }
    } catch (error) {
      console.error('Error loading rabbi profile:', error)
      toast.error('שגיאה בטעינת פרופיל')
    }
  }

  const loadStats = async () => {
    try {
      // Get bookings stats
      const { data: bookings, error } = await supabase
        .from('events')
        .select('status, agreed_price')
        .eq('rabbi_id', rabbiId)

      if (error) throw error

      const pending = bookings?.filter(b => b.status === 'requested').length || 0
      const completed = bookings?.filter(b => b.status === 'completed').length || 0
      const total = bookings?.length || 0
      
      // Calculate earnings (from completed events)
      const earnings = bookings
        ?.filter(b => b.status === 'completed' && b.agreed_price)
        .reduce((sum, b) => sum + (parseFloat(b.agreed_price) || 0), 0) || 0

      setStats(prev => ({
        ...prev,
        totalBookings: total,
        pendingRequests: pending,
        completedEvents: completed,
        totalEarnings: earnings
      }))
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadRecentBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select(`
          id,
          event_type,
          event_datetime,
          venue_address,
          status,
          users!inner(full_name, phone)
        `)
        .eq('rabbi_id', rabbiId)
        .order('created_at', { ascending: false })
        .limit(5)

      if (error) throw error
      setRecentBookings(data || [])
    } catch (error) {
      console.error('Error loading bookings:', error)
    }
  }

  const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('events')
        .update({ status: newStatus })
        .eq('id', bookingId)

      if (error) throw error

      toast.success('✅ הסטטוס עודכן בהצלחה!')
      loadStats()
      loadRecentBookings()
    } catch (error) {
      console.error('Error updating status:', error)
      toast.error('❌ שגיאה בעדכון סטטוס')
    }
  }

  const getEventTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      wedding: '💍 חתונה',
      brit: '👶 ברית מילה',
      bar_bat_mitzvah: '🎂 בר/בת מצווה',
      engagement: '💕 אירוסין',
      memorial: '🕯️ אזכרה',
      shabbat_chatan: '🌅 שבת חתן/כלה'
    }
    return types[type] || type
  }

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string, text: string, label: string }> = {
      requested: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: '⏳ ממתין' },
      confirmed: { bg: 'bg-green-100', text: 'text-green-700', label: '✅ אושר' },
      completed: { bg: 'bg-blue-100', text: 'text-blue-700', label: '🎉 הושלם' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-700', label: '❌ בוטל' }
    }
    const badge = badges[status] || badges.requested
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-black ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    )
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="spinner"></div>
        </div>
      </Layout>
    )
  }

  if (!rabbiId) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20">
          <GlassCard className="text-center">
            <div className="text-8xl mb-6 opacity-30">⚠️</div>
            <h3 className="text-2xl font-black gradient-text-israeli mb-3">
              פרופיל רב לא נמצא
            </h3>
            <p className="text-israeli-blue-light font-semibold mb-6">
              נראה שחשבונך אינו מוגדר כרב במערכת
            </p>
            <Link href="/profile" className="btn-israeli">
              עבור לפרופיל
            </Link>
          </GlassCard>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8">
          <h1 className="hero-title">👨‍🦳 דשבורד רב</h1>
          <p className="hero-subtitle">
            ברוך הבא! כאן תוכל לנהל את כל ההזמנות והפעילויות שלך
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Link href="/rabbi/manage-availability">
            <button className="w-full p-4 bg-gradient-to-br from-israeli-blue to-israeli-blue-light text-white rounded-xl font-black hover:shadow-xl transition-all text-center">
              <Calendar className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">ניהול זמינות</span>
            </button>
          </Link>
          
          <Link href="/rabbi/bookings">
            <button className="w-full p-4 bg-white/60 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/80 transition-all text-center border border-israeli-blue/20">
              <Calendar className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">הזמנות</span>
            </button>
          </Link>
          
          <Link href="/rabbi/reviews">
            <button className="w-full p-4 bg-white/60 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/80 transition-all text-center border border-israeli-blue/20">
              <Star className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">ביקורות</span>
            </button>
          </Link>
          
          <Link href="/rabbi/analytics">
            <button className="w-full p-4 bg-white/60 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/80 transition-all text-center border border-israeli-blue/20">
              <TrendingUp className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">סטטיסטיקות</span>
            </button>
          </Link>
          
          <Link href="/messages">
            <button className="w-full p-4 bg-white/60 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/80 transition-all text-center border border-israeli-blue/20">
              <MessageCircle className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">הודעות</span>
            </button>
          </Link>
          
          <Link href="/profile">
            <button className="w-full p-4 bg-white/60 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/80 transition-all text-center border border-israeli-blue/20">
              <Settings className="w-8 h-8 mx-auto mb-2" />
              <span className="block text-sm">הגדרות</span>
            </button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Pending Requests */}
          <GlassCard className="text-center">
            <div className="text-4xl mb-3">⏳</div>
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              {stats.pendingRequests}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              בקשות ממתינות
            </div>
          </GlassCard>

          {/* Total Bookings */}
          <GlassCard className="text-center">
            <div className="text-4xl mb-3">📅</div>
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              {stats.totalBookings}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              סה"כ הזמנות
            </div>
          </GlassCard>

          {/* Rating */}
          <GlassCard className="text-center">
            <div className="text-4xl mb-3">⭐</div>
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              {stats.averageRating.toFixed(1)}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              דירוג ממוצע ({stats.reviewCount})
            </div>
          </GlassCard>

          {/* Earnings */}
          <GlassCard className="text-center">
            <div className="text-4xl mb-3">💰</div>
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              ₪{stats.totalEarnings.toLocaleString()}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              הכנסות השנה
            </div>
          </GlassCard>
        </div>

        {/* Recent Bookings */}
        <GlassCard>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-black text-israeli-blue">
              📋 בקשות אחרונות
            </h2>
            <Link 
              href="/rabbi/bookings"
              className="text-sm font-bold text-israeli-blue-light hover:text-israeli-blue transition-colors"
            >
              ראה הכל →
            </Link>
          </div>

          {recentBookings.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-30">📭</div>
              <p className="text-israeli-blue-light font-semibold">
                אין בקשות חדשות כרגע
              </p>
            </div>
          )}

          {recentBookings.length > 0 && (
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="p-4 bg-white/50 rounded-xl border border-israeli-blue/10 hover:bg-white/70 transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg font-black text-israeli-blue">
                          {getEventTypeLabel(booking.event_type)}
                        </span>
                        {getStatusBadge(booking.status)}
                      </div>
                      
                      <div className="text-sm space-y-1">
                        <div className="flex items-center gap-2 text-israeli-blue-light font-semibold">
                          <Users className="w-4 h-4" />
                          {booking.users?.full_name}
                        </div>
                        <div className="flex items-center gap-2 text-israeli-blue-light font-semibold">
                          <Calendar className="w-4 h-4" />
                          {new Date(booking.event_datetime).toLocaleDateString('he-IL')}
                          {' '}
                          {new Date(booking.event_datetime).toLocaleTimeString('he-IL', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </div>
                      </div>
                    </div>

                    {booking.status === 'requested' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                          className="px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-black text-sm hover:shadow-lg transition-all"
                        >
                          <CheckCircle className="w-4 h-4 inline-block ml-1" />
                          אשר
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                          className="px-4 py-2 bg-red-100 text-red-600 rounded-lg font-black text-sm hover:bg-red-200 transition-all"
                        >
                          <XCircle className="w-4 h-4 inline-block ml-1" />
                          דחה
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Tips */}
        <GlassCard className="mt-6">
          <h3 className="text-lg font-black text-israeli-blue mb-3">
            💡 טיפים להצלחה
          </h3>
          <ul className="space-y-2 text-sm text-israeli-blue-light font-semibold">
            <li className="flex items-start gap-2">
              <span className="text-lg">✅</span>
              <span>ענה לבקשות תוך 24 שעות כדי למקסם הזמנות</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">📅</span>
              <span>עדכן את הזמינות שלך באופן שוטף</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">⭐</span>
              <span>שמור על דירוג גבוה על ידי שירות מעולה</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">💬</span>
              <span>תקשר עם הלקוחות ובנה קשר אישי</span>
            </li>
          </ul>
        </GlassCard>
      </div>
    </Layout>
  )
}

