import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, Users, MapPin, Phone, Mail, MessageCircle, CheckCircle, XCircle, Filter } from 'lucide-react'
import toast from 'react-hot-toast'

interface Booking {
  id: string
  event_type: string
  event_datetime: string
  venue_address: string
  requirements: string
  status: string
  agreed_price: number
  special_requests: any
  users: {
    full_name: string
    email: string
    phone: string
  }
}

export default function RabbiBookingsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [rabbiId, setRabbiId] = useState<string | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    if (user) {
      loadRabbiProfile()
    }
  }, [user])

  useEffect(() => {
    if (rabbiId) {
      loadBookings()
    }
  }, [rabbiId, filter])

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

  const loadBookings = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('events')
        .select(`
          *,
          users!inner(full_name, email, phone)
        `)
        .eq('rabbi_id', rabbiId)
        .order('event_datetime', { ascending: true })

      if (filter !== 'all') {
        query = query.eq('status', filter)
      }

      const { data, error } = await query

      if (error) throw error
      setBookings(data || [])
    } catch (error) {
      console.error('Error loading bookings:', error)
      toast.error('שגיאה בטעינת הזמנות')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (bookingId: string, newStatus: string, price?: number) => {
    try {
      const updates: any = { status: newStatus }
      if (price && newStatus === 'confirmed') {
        updates.agreed_price = price
      }

      const { error } = await supabase
        .from('events')
        .update(updates)
        .eq('id', bookingId)

      if (error) throw error

      toast.success('✅ הסטטוס עודכן בהצלחה!')
      loadBookings()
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

  if (!user || loading) {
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8">
          <h1 className="hero-title">📋 כל ההזמנות שלי</h1>
          <p className="hero-subtitle">
            נהל את כל ההזמנות והבקשות שלך במקום אחד
          </p>
        </div>

        {/* Filters */}
        <GlassCard className="mb-6">
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="w-5 h-5 text-israeli-blue" />
            <span className="font-black text-israeli-blue">סינון:</span>
            
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-black transition-all ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white'
                  : 'bg-white/50 text-israeli-blue hover:bg-white/70'
              }`}
            >
              הכל ({bookings.length})
            </button>
            
            <button
              onClick={() => setFilter('requested')}
              className={`px-4 py-2 rounded-lg font-black transition-all ${
                filter === 'requested'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-white/50 text-israeli-blue hover:bg-white/70'
              }`}
            >
              ⏳ ממתינות
            </button>
            
            <button
              onClick={() => setFilter('confirmed')}
              className={`px-4 py-2 rounded-lg font-black transition-all ${
                filter === 'confirmed'
                  ? 'bg-green-500 text-white'
                  : 'bg-white/50 text-israeli-blue hover:bg-white/70'
              }`}
            >
              ✅ מאושרות
            </button>
            
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-black transition-all ${
                filter === 'completed'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/50 text-israeli-blue hover:bg-white/70'
              }`}
            >
              🎉 הושלמו
            </button>
          </div>
        </GlassCard>

        {/* Bookings List */}
        {bookings.length === 0 && (
          <GlassCard className="text-center py-12">
            <div className="text-6xl mb-4 opacity-30">📭</div>
            <p className="text-israeli-blue-light font-semibold text-lg">
              אין הזמנות להצגה
            </p>
          </GlassCard>
        )}

        <div className="space-y-4">
          {bookings.map((booking) => (
            <GlassCard key={booking.id}>
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Side - Event Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-black text-israeli-blue">
                      {getEventTypeLabel(booking.event_type)}
                    </span>
                    {getStatusBadge(booking.status)}
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                      <Calendar className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>
                        {new Date(booking.event_datetime).toLocaleDateString('he-IL', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                        {' '}
                        בשעה{' '}
                        {new Date(booking.event_datetime).toLocaleTimeString('he-IL', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>

                    <div className="flex items-start gap-2 text-israeli-blue-light font-semibold">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{booking.venue_address}</span>
                    </div>

                    {booking.requirements && (
                      <div className="p-3 bg-israeli-blue/5 rounded-lg">
                        <span className="font-black text-israeli-blue text-xs block mb-1">
                          📝 הערות:
                        </span>
                        <p className="text-israeli-blue-light font-semibold text-sm">
                          {booking.requirements}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side - Customer Info & Actions */}
                <div className="lg:w-80 space-y-4">
                  {/* Customer Info */}
                  <div className="p-4 bg-white/50 rounded-xl">
                    <h4 className="font-black text-israeli-blue mb-3">פרטי הלקוח:</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-israeli-blue-light font-semibold">
                        <Users className="w-4 h-4" />
                        {booking.users?.full_name}
                      </div>
                      <div className="flex items-center gap-2 text-israeli-blue-light font-semibold">
                        <Phone className="w-4 h-4" />
                        <a href={`tel:${booking.users?.phone}`} className="hover:text-israeli-blue">
                          {booking.users?.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-israeli-blue-light font-semibold">
                        <Mail className="w-4 h-4" />
                        <a href={`mailto:${booking.users?.email}`} className="hover:text-israeli-blue truncate">
                          {booking.users?.email}
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {booking.status === 'requested' && (
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          const price = prompt('הזן מחיר מוסכם (₪):')
                          if (price) {
                            handleStatusUpdate(booking.id, 'confirmed', parseFloat(price))
                          }
                        }}
                        className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-black hover:shadow-xl transition-all"
                      >
                        <CheckCircle className="w-5 h-5 inline-block ml-2" />
                        אשר הזמנה
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('האם אתה בטוח שברצונך לדחות בקשה זו?')) {
                            handleStatusUpdate(booking.id, 'cancelled')
                          }
                        }}
                        className="w-full px-4 py-3 bg-red-100 text-red-600 rounded-xl font-black hover:bg-red-200 transition-all"
                      >
                        <XCircle className="w-5 h-5 inline-block ml-2" />
                        דחה
                      </button>
                    </div>
                  )}

                  {booking.status === 'confirmed' && (
                    <div className="space-y-2">
                      <button
                        onClick={() => handleStatusUpdate(booking.id, 'completed')}
                        className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-black hover:shadow-xl transition-all"
                      >
                        🎉 סמן כהושלם
                      </button>
                      {booking.agreed_price && (
                        <div className="text-center p-3 bg-green-50 rounded-lg">
                          <span className="text-sm font-bold text-green-700">
                            מחיר: ₪{booking.agreed_price.toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>
                  )}

                  <button className="w-full px-4 py-2 bg-white/50 text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    שלח הודעה
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </Layout>
  )
}

