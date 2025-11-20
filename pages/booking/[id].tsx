import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function BookingPage() {
  const router = useRouter()
  const { id } = router.query
  const { user } = useAuth()
  const [rabbi, setRabbi] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [bookingData, setBookingData] = useState({
    eventType: '',
    eventDate: '',
    eventTime: '',
    location: '',
    fullName: '',
    phone: '',
    notes: ''
  })
  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [checkingAvailability, setCheckingAvailability] = useState(false)

  useEffect(() => {
    if (id) {
      loadRabbi()
      loadAvailability()
    }
  }, [id])

  const loadAvailability = async () => {
    try {
      const { data, error } = await supabase
        .from('availability')
        .select('date, is_available')
        .eq('rabbi_id', id)
        .eq('is_available', true)
        .gte('date', new Date().toISOString().split('T')[0])
        .order('date', { ascending: true })

      if (error) throw error
      
      const dates = data?.map(d => d.date) || []
      setAvailableDates(dates)
    } catch (error) {
      console.error('Error loading availability:', error)
    }
  }

  const loadRabbi = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select(`
          *,
          users!inner(full_name, email)
        `)
        .eq('id', id)
        .single()

      if (error) throw error
      setRabbi(data)
    } catch (error) {
      console.error('Error loading rabbi:', error)
      toast.error('שגיאה בטעינת פרטי הרב')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('יש להתחבר כדי לבצע הזמנה')
      router.push('/auth/login')
      return
    }

    // Validation
    if (!bookingData.eventType || !bookingData.eventDate || !bookingData.eventTime || 
        !bookingData.location || !bookingData.fullName || !bookingData.phone) {
      toast.error('⚠️ נא למלא את כל השדות החובה')
      return
    }

    setSubmitting(true)

    try {
      const eventDateTime = new Date(`${bookingData.eventDate}T${bookingData.eventTime}`)

      const { data, error } = await supabase
        .from('events')
        .insert([
          {
            customer_id: user.id,
            rabbi_id: id,
            event_type: bookingData.eventType,
            event_datetime: eventDateTime.toISOString(),
            venue_address: bookingData.location,
            requirements: bookingData.notes,
            status: 'requested',
            special_requests: {
              fullName: bookingData.fullName,
              phone: bookingData.phone
            }
          }
        ])
        .select()

      if (error) throw error

      toast.success('✉️ הבקשה נשלחה לרב בהצלחה!')
      
      // Redirect after short delay
      setTimeout(() => {
        router.push('/messages')
      }, 2000)
    } catch (error) {
      console.error('Error creating booking:', error)
      toast.error('שגיאה בשליחת הבקשה. אנא נסה שוב.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-israeli-blue-light font-bold text-lg">טוען טופס הזמנה...</p>
        </div>
      </Layout>
    )
  }

  if (!rabbi) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-4 py-20">
          <GlassCard className="text-center">
            <div className="text-8xl mb-6 opacity-30">❌</div>
            <h3 className="text-2xl font-black gradient-text-israeli mb-3">
              הרב לא נמצא
            </h3>
            <p className="text-israeli-blue-light font-semibold mb-6">
              ייתכן שהפרופיל הוסר או שהקישור שגוי
            </p>
          </GlassCard>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title">📝 הזמנת רב</h1>
          <p className="hero-subtitle">
            שלח בקשה ל{rabbi.users?.full_name || 'הרב'} ותקבל תשובה תוך {rabbi.response_time_hours || '24'} שעות
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Details Card */}
          <GlassCard>
            <h3 className="text-xl font-black text-israeli-blue mb-5">🎉 פרטי האירוע</h3>

            <div className="space-y-4">
              {/* Event Type */}
              <div>
                <label className="input-label">סוג האירוע *</label>
                <select
                  className="input-field"
                  value={bookingData.eventType}
                  onChange={(e) => setBookingData({ ...bookingData, eventType: e.target.value })}
                  required
                >
                  <option value="">בחר סוג אירוע</option>
                  <option value="wedding">חתונה 💍</option>
                  <option value="brit">ברית מילה 👶</option>
                  <option value="bar_bat_mitzvah">בר/בת מצווה 🎂</option>
                  <option value="engagement">אירוסין 💕</option>
                  <option value="memorial">אזכרה 🕯️</option>
                  <option value="shabbat_chatan">שבת חתן/כלה 🌅</option>
                </select>
              </div>

              {/* Event Date */}
              <div>
                <label className="input-label">תאריך *</label>
                <input
                  type="date"
                  className="input-field"
                  value={bookingData.eventDate}
                  onChange={(e) => setBookingData({ ...bookingData, eventDate: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
                {bookingData.eventDate && availableDates.length > 0 && (
                  <div className="mt-2">
                    {availableDates.includes(bookingData.eventDate) ? (
                      <p className="text-green-600 text-sm font-bold flex items-center gap-1">
                        ✅ הרב זמין בתאריך זה
                      </p>
                    ) : (
                      <p className="text-orange-600 text-sm font-bold flex items-center gap-1">
                        ⚠️ הרב עשוי להיות לא זמין - הבקשה תישלח לאישור
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Event Time */}
              <div>
                <label className="input-label">שעה *</label>
                <input
                  type="time"
                  className="input-field"
                  value={bookingData.eventTime}
                  onChange={(e) => setBookingData({ ...bookingData, eventTime: e.target.value })}
                  required
                />
              </div>

              {/* Location */}
              <div>
                <label className="input-label">מיקום *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="כתובת מדויקת של מקום האירוע"
                  value={bookingData.location}
                  onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                  required
                />
              </div>
            </div>
          </GlassCard>

          {/* Contact Details Card */}
          <GlassCard>
            <h3 className="text-xl font-black text-israeli-blue mb-5">📞 פרטי קשר</h3>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="input-label">שם מלא *</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="שם פרטי ומשפחה"
                  value={bookingData.fullName}
                  onChange={(e) => setBookingData({ ...bookingData, fullName: e.target.value })}
                  required
                />
              </div>

              {/* Phone */}
              <div>
                <label className="input-label">טלפון *</label>
                <input
                  type="tel"
                  className="input-field"
                  placeholder="05X-XXXXXXX"
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                  required
                />
              </div>

              {/* Notes */}
              <div>
                <label className="input-label">הערות והעדפות</label>
                <textarea
                  className="input-field"
                  rows={4}
                  placeholder="פרטים נוספים על האירוע, בקשות מיוחדות, שאלות..."
                  value={bookingData.notes}
                  onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                />
              </div>
            </div>
          </GlassCard>

          {/* Pricing Estimate */}
          {rabbi.base_price && (
            <GlassCard className="text-center">
              <div className="text-sm font-bold text-israeli-blue-light mb-2">
                💰 מחיר בסיס משוער
              </div>
              <div className="text-3xl font-black gradient-text-israeli">
                ₪{rabbi.base_price.toLocaleString()}
              </div>
              <p className="text-xs text-israeli-blue-light mt-2 font-semibold">
                * המחיר הסופי ייקבע בהתאם לפרטי האירוע
              </p>
            </GlassCard>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="btn-israeli w-full text-lg py-5"
            disabled={submitting}
          >
            {submitting ? '⏳ שולח בקשה...' : '✉️ שלח בקשה לרב'}
          </button>

          {/* Info */}
          <GlassCard className="text-center">
            <p className="text-israeli-blue-light font-semibold text-sm">
              💡 <strong>לתשומת ליבך:</strong> הבקשה תישלח ישירות לרב.
              <br />
              תקבל הודעה כאשר הרב יגיב לבקשתך (בדרך כלל תוך {rabbi.response_time_hours || '24'} שעות).
            </p>
          </GlassCard>
        </form>
      </div>
    </Layout>
  )
}
