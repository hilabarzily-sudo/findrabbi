import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { BarChart3, TrendingUp, Calendar, DollarSign, Users, Star } from 'lucide-react'
import toast from 'react-hot-toast'

export default function RabbiAnalyticsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [rabbiId, setRabbiId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    totalEvents: 0,
    monthlyEvents: 0,
    conversionRate: 0,
    averagePrice: 0,
    popularEventType: '',
    peakMonth: '',
    responseRate: 0,
    profileViews: 0
  })
  const [eventsByType, setEventsByType] = useState<Record<string, number>>({})
  const [revenueByMonth, setRevenueByMonth] = useState<Record<string, number>>({})

  useEffect(() => {
    if (user) {
      loadRabbiProfile()
    }
  }, [user])

  useEffect(() => {
    if (rabbiId) {
      loadAnalytics()
    }
  }, [rabbiId])

  const loadRabbiProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select('id')
        .eq('user_id', user?.id)
        .single()

      if (error) throw error
      setRabbiId(data.id)
    } catch (error) {
      console.error('Error loading rabbi profile:', error)
      toast.error('שגיאה בטעינת פרופיל')
    }
  }

  const loadAnalytics = async () => {
    setLoading(true)
    try {
      // Get all events
      const { data: events, error } = await supabase
        .from('events')
        .select('*')
        .eq('rabbi_id', rabbiId)

      if (error) throw error

      const now = new Date()
      const thisMonth = now.getMonth()
      const thisYear = now.getFullYear()

      // Calculate metrics
      const completedEvents = events?.filter((e: any) => e.status === 'completed') || []
      const requestedEvents = events?.filter((e: any) => e.status === 'requested') || []
      const confirmedEvents = events?.filter((e: any) => e.status === 'confirmed') || []

      const totalRevenue = completedEvents.reduce((sum: number, e: any) => sum + (parseFloat(e.agreed_price) || 0), 0)
      
      const monthlyEvents = completedEvents.filter((e: any) => {
        const date = new Date(e.event_datetime)
        return date.getMonth() === thisMonth && date.getFullYear() === thisYear
      })

      const monthlyRevenue = monthlyEvents.reduce((sum: number, e: any) => sum + (parseFloat(e.agreed_price) || 0), 0)

      const conversionRate = requestedEvents.length > 0 
        ? ((confirmedEvents.length + completedEvents.length) / requestedEvents.length) * 100 
        : 0

      const averagePrice = completedEvents.length > 0 
        ? totalRevenue / completedEvents.length 
        : 0

      // Events by type
      const byType: Record<string, number> = {}
      completedEvents.forEach((e: any) => {
        byType[e.event_type] = (byType[e.event_type] || 0) + 1
      })

      const popularType = Object.entries(byType).sort((a, b) => b[1] - a[1])[0]?.[0] || ''

      // Revenue by month
      const byMonth: Record<string, number> = {}
      completedEvents.forEach(e => {
        const date = new Date(e.event_datetime)
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        byMonth[monthKey] = (byMonth[monthKey] || 0) + (parseFloat(e.agreed_price) || 0)
      })

      const peakMonth = Object.entries(byMonth).sort((a, b) => b[1] - a[1])[0]?.[0] || ''

      setAnalytics({
        totalRevenue,
        monthlyRevenue,
        totalEvents: completedEvents.length,
        monthlyEvents: monthlyEvents.length,
        conversionRate,
        averagePrice,
        popularEventType: popularType,
        peakMonth,
        responseRate: 100, // This would need real data
        profileViews: 0 // This would need real data
      })

      setEventsByType(byType)
      setRevenueByMonth(byMonth)
    } catch (error) {
      console.error('Error loading analytics:', error)
      toast.error('שגיאה בטעינת נתונים')
    } finally {
      setLoading(false)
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

  if (loading) {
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8">
          <h1 className="hero-title">📊 נתונים וסטטיסטיקות</h1>
          <p className="hero-subtitle">
            צפה בביצועים שלך ובמגמות העסקיות
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <GlassCard className="text-center">
            <DollarSign className="w-10 h-10 mx-auto mb-3 text-green-500" />
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              ₪{analytics.totalRevenue.toLocaleString()}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light mb-1">
              סה"כ הכנסות
            </div>
            <div className="text-xs text-green-600 font-bold">
              ₪{analytics.monthlyRevenue.toLocaleString()} החודש
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <Calendar className="w-10 h-10 mx-auto mb-3 text-blue-500" />
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              {analytics.totalEvents}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light mb-1">
              אירועים הושלמו
            </div>
            <div className="text-xs text-blue-600 font-bold">
              {analytics.monthlyEvents} החודש
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <TrendingUp className="w-10 h-10 mx-auto mb-3 text-purple-500" />
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              {analytics.conversionRate.toFixed(0)}%
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              שיעור המרה
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <DollarSign className="w-10 h-10 mx-auto mb-3 text-yellow-500" />
            <div className="text-3xl font-black gradient-text-israeli mb-2">
              ₪{analytics.averagePrice.toLocaleString()}
            </div>
            <div className="text-sm font-bold text-israeli-blue-light">
              מחיר ממוצע
            </div>
          </GlassCard>
        </div>

        {/* Event Types Distribution */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-black text-israeli-blue mb-6">
            🎯 התפלגות אירועים לפי סוג
          </h2>
          <div className="space-y-4">
            {Object.entries(eventsByType).length === 0 && (
              <p className="text-center text-israeli-blue-light font-semibold py-8">
                אין נתונים עדיין
              </p>
            )}
            {Object.entries(eventsByType)
              .sort((a, b) => b[1] - a[1])
              .map(([type, count]) => {
                const total = Object.values(eventsByType).reduce((sum, c) => sum + c, 0)
                const percentage = (count / total) * 100
                return (
                  <div key={type} className="flex items-center gap-4">
                    <span className="text-lg font-black text-israeli-blue w-48">
                      {getEventTypeLabel(type)}
                    </span>
                    <div className="flex-1 h-8 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-israeli-blue to-israeli-blue-light flex items-center px-4 text-white font-black text-sm transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      >
                        {percentage > 15 && `${percentage.toFixed(0)}%`}
                      </div>
                    </div>
                    <span className="text-lg font-black text-israeli-blue w-12 text-center">
                      {count}
                    </span>
                  </div>
                )
              })}
          </div>
        </GlassCard>

        {/* Monthly Revenue */}
        <GlassCard className="mb-8">
          <h2 className="text-2xl font-black text-israeli-blue mb-6">
            💰 הכנסות לפי חודש
          </h2>
          <div className="space-y-3">
            {Object.entries(revenueByMonth).length === 0 && (
              <p className="text-center text-israeli-blue-light font-semibold py-8">
                אין נתונים עדיין
              </p>
            )}
            {Object.entries(revenueByMonth)
              .sort((a, b) => b[0].localeCompare(a[0]))
              .slice(0, 12)
              .map(([month, revenue]) => {
                const maxRevenue = Math.max(...Object.values(revenueByMonth))
                const percentage = (revenue / maxRevenue) * 100
                return (
                  <div key={month} className="flex items-center gap-4">
                    <span className="text-sm font-black text-israeli-blue w-24">
                      {month}
                    </span>
                    <div className="flex-1 h-6 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-black text-israeli-blue w-28 text-left">
                      ₪{revenue.toLocaleString()}
                    </span>
                  </div>
                )
              })}
          </div>
        </GlassCard>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard>
            <h3 className="text-lg font-black text-israeli-blue mb-4">
              🎯 תובנות מרכזיות
            </h3>
            <ul className="space-y-3 text-sm">
              {analytics.popularEventType && (
                <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                  <span className="text-lg">🏆</span>
                  <span>
                    סוג האירוע הפופולרי ביותר:{' '}
                    <strong className="text-israeli-blue">
                      {getEventTypeLabel(analytics.popularEventType)}
                    </strong>
                  </span>
                </li>
              )}
              {analytics.conversionRate > 50 && (
                <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                  <span className="text-lg">✅</span>
                  <span>
                    שיעור המרה מעולה - {analytics.conversionRate.toFixed(0)}%
                  </span>
                </li>
              )}
              {analytics.averagePrice > 0 && (
                <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                  <span className="text-lg">💰</span>
                  <span>
                    מחיר ממוצע לאירוע: ₪{analytics.averagePrice.toLocaleString()}
                  </span>
                </li>
              )}
            </ul>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-black text-israeli-blue mb-4">
              📈 המלצות לשיפור
            </h3>
            <ul className="space-y-3 text-sm">
              {analytics.conversionRate < 50 && (
                <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                  <span className="text-lg">⚡</span>
                  <span>שפר זמני תגובה להגדיל המרות</span>
                </li>
              )}
              {analytics.monthlyEvents < 5 && (
                <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                  <span className="text-lg">📅</span>
                  <span>עדכן זמינות כדי לקבל יותר הזמנות</span>
                </li>
              )}
              <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                <span className="text-lg">💬</span>
                <span>בקש ביקורות מלקוחות מרוצים</span>
              </li>
              <li className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                <span className="text-lg">📸</span>
                <span>הוסף תמונות לפרופיל למשוך לקוחות</span>
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </Layout>
  )
}

