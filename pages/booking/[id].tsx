import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import StepIndicator from '@/components/StepIndicator'
import SuccessAnimation from '@/components/SuccessAnimation'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'
import { Calendar, MapPin, Phone, User, FileText, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function BookingPage() {
  const router = useRouter()
  const { id } = router.query
  const { user } = useAuth()
  const [rabbi, setRabbi] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  
  const [bookingData, setBookingData] = useState({
    eventType: '',
    eventDate: '',
    eventTime: '',
    location: '',
    venueAddress: '',
    guestCount: '',
    fullName: '',
    phone: '',
    email: '',
    notes: ''
  })
  
  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null)
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    if (id) {
      loadRabbi()
      loadAvailability()
    }
  }, [id])

  useEffect(() => {
    if (bookingData.eventType && rabbi?.base_prices) {
      calculateEstimatedPrice()
    }
  }, [bookingData.eventType, bookingData.guestCount, rabbi])

  useEffect(() => {
    if (bookingData.eventDate && bookingData.eventTime) {
      checkAvailability()
    }
  }, [bookingData.eventDate, bookingData.eventTime])

  const calculateEstimatedPrice = () => {
    const basePrice = rabbi.base_prices?.[bookingData.eventType] || rabbi.base_prices?.general || 3000
    const guestMultiplier = bookingData.guestCount ? Math.ceil(parseInt(bookingData.guestCount) / 100) : 1
    const estimated = basePrice * guestMultiplier
    setEstimatedPrice(estimated)
  }

  const checkAvailability = async () => {
    try {
      const selectedDateTime = new Date(`${bookingData.eventDate}T${bookingData.eventTime}`)
      const { data, error } = await supabase
        .from('availability')
        .select('*')
        .eq('rabbi_id', id)
        .eq('date', bookingData.eventDate)
        .eq('status', 'available')
        .single()

      if (error || !data) {
        setIsAvailable(false)
      } else {
        setIsAvailable(true)
      }
    } catch (error) {
      setIsAvailable(false)
    }
  }

  const loadAvailability = async () => {
    try {
      const { data, error } = await supabase
        .from('availability')
        .select('date')
        .eq('rabbi_id', id)
        .eq('status', 'available')
        .gte('date', new Date().toISOString().split('T')[0])
        .order('date', { ascending: true })

      if (error) throw error
      const dates = data?.map((d: any) => d.date) || []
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
          users!inner(full_name, email, phone)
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

  const validateStep = (step: number): boolean => {
    if (step === 1) {
      if (!bookingData.eventType || !bookingData.eventDate || !bookingData.eventTime) {
        toast.error('נא למלא את כל שדות האירוע')
        return false
      }
      if (isAvailable === false) {
        toast.error('התאריך והשעה שנבחרו אינם זמינים')
        return false
      }
    }
    if (step === 2) {
      if (!bookingData.location || !bookingData.venueAddress) {
        toast.error('נא למלא את פרטי המיקום')
        return false
      }
    }
    return true
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 3))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('יש להתחבר כדי לבצע הזמנה')
      router.push('/auth/login')
      return
    }

    // Final validation
    if (!bookingData.fullName || !bookingData.phone || !bookingData.email) {
      toast.error('נא למלא את כל הפרטים האישיים')
      return
    }

    setSubmitting(true)

    try {
      const eventDateTime = new Date(`${bookingData.eventDate}T${bookingData.eventTime}`)

      const { error } = await supabase
        .from('events')
        .insert([
          {
            customer_id: user.id,
            rabbi_id: id,
            event_type: bookingData.eventType,
            event_datetime: eventDateTime.toISOString(),
            venue_address: bookingData.venueAddress,
            guest_count: bookingData.guestCount ? parseInt(bookingData.guestCount) : null,
            requirements: bookingData.notes,
            price_offered: estimatedPrice,
            status: 'requested'
          }
        ])

      if (error) throw error

      setShowSuccess(true)
      toast.success('✅ ההזמנה נשלחה בהצלחה!')
      
      setTimeout(() => {
        router.push('/messages')
      }, 3000)
    } catch (error: any) {
      console.error('Error creating booking:', error)
      toast.error('שגיאה ביצירת ההזמנה: ' + error.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-slate-600 font-bold text-lg">טוען...</p>
        </div>
      </Layout>
    )
  }

  if (!rabbi) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <GlassCard>
            <div className="text-8xl mb-6 opacity-30">❌</div>
            <h3 className="text-2xl font-black gradient-text-israeli mb-3">
              הרב לא נמצא
            </h3>
          </GlassCard>
        </div>
      </Layout>
    )
  }

  const steps = [
    { title: 'פרטי אירוע', description: 'תאריך וסוג' },
    { title: 'מיקום', description: 'היכן יתקיים' },
    { title: 'פרטים אישיים', description: 'ליצירת קשר' }
  ]

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-black gradient-text-israeli mb-3">
            הזמנת אירוע
          </h1>
          <p className="text-lg text-slate-600">
            מבצע הזמנה אצל <span className="font-bold text-israeli-blue">{rabbi.users?.full_name}</span>
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-8">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-israeli-blue to-blue-500 transition-all duration-500"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* Step 1: Event Details */}
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlassCard className="p-6 md:p-8">
                  <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                    <Calendar className="w-6 h-6" />
                    פרטי האירוע
                  </h2>

                  <div className="space-y-6">
                    {/* Event Type */}
                    <div>
                      <label className="input-label flex items-center gap-2">
                        🎉 סוג אירוע *
                      </label>
                      <select
                        className="input-field"
                        value={bookingData.eventType}
                        onChange={(e) => setBookingData({ ...bookingData, eventType: e.target.value })}
                        required
                      >
                        <option value="">בחר סוג אירוע</option>
                        <option value="wedding">💍 חתונה</option>
                        <option value="brit">👶 ברית מילה</option>
                        <option value="bar_mitzvah">🎂 בר/בת מצווה</option>
                        <option value="engagement">💕 אירוסין</option>
                        <option value="memorial">🕯️ אזכרה</option>
                        <option value="shabbat_chatan">🌅 שבת חתן</option>
                      </select>
                    </div>

                    {/* Date and Time */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">📅 תאריך *</label>
                        <input
                          type="date"
                          className="input-field"
                          value={bookingData.eventDate}
                          onChange={(e) => setBookingData({ ...bookingData, eventDate: e.target.value })}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div>
                        <label className="input-label">🕐 שעה *</label>
                        <input
                          type="time"
                          className="input-field"
                          value={bookingData.eventTime}
                          onChange={(e) => setBookingData({ ...bookingData, eventTime: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    {/* Availability Indicator */}
                    {bookingData.eventDate && bookingData.eventTime && (
                      <div className={`p-4 rounded-xl ${
                        isAvailable 
                          ? 'bg-green-50 text-green-700' 
                          : isAvailable === false
                          ? 'bg-red-50 text-red-700'
                          : 'bg-blue-50 text-blue-700'
                      }`}>
                        {isAvailable ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-bold">✅ הרב זמין בתאריך ובשעה שנבחרו!</span>
                          </div>
                        ) : isAvailable === false ? (
                          <div className="flex items-center gap-2">
                            <span className="font-bold">❌ הרב לא זמין בתאריך זה. אנא בחר תאריך אחר.</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="font-bold">🔍 בודק זמינות...</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Guest Count */}
                    <div>
                      <label className="input-label">👥 מספר מוזמנים (משוער)</label>
                      <input
                        type="number"
                        className="input-field"
                        placeholder="לדוגמה: 150"
                        value={bookingData.guestCount}
                        onChange={(e) => setBookingData({ ...bookingData, guestCount: e.target.value })}
                        min="1"
                      />
                    </div>

                    {/* Estimated Price */}
                    {estimatedPrice && (
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border-2 border-israeli-blue/20">
                        <div className="text-sm text-slate-600 mb-1">מחיר משוער</div>
                        <div className="text-3xl font-black gradient-text-israeli">
                          ₪{estimatedPrice.toLocaleString()}
                        </div>
                        <div className="text-xs text-slate-500 mt-2">
                          💡 המחיר הסופי ייקבע בשיחה עם הרב
                        </div>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Step 2: Location */}
            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlassCard className="p-6 md:p-8">
                  <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6" />
                    מיקום האירוע
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="input-label">🏙️ עיר/אזור *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="לדוגמה: תל אביב"
                        value={bookingData.location}
                        onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <label className="input-label">📍 כתובת מדויקת *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="לדוגמה: רחוב הרצל 1, תל אביב"
                        value={bookingData.venueAddress}
                        onChange={(e) => setBookingData({ ...bookingData, venueAddress: e.target.value })}
                        required
                      />
                    </div>

                    <div className="p-4 bg-blue-50 rounded-xl text-sm text-slate-600">
                      💡 <strong>טיפ:</strong> ודא שהכתובת נכונה כדי שהרב יוכל להגיע בזמן
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Step 3: Personal Details */}
            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <GlassCard className="p-6 md:p-8 mb-6">
                  <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                    <User className="w-6 h-6" />
                    פרטים אישיים
                  </h2>

                  <div className="space-y-6">
                    <div>
                      <label className="input-label">👤 שם מלא *</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="שם פרטי ושם משפחה"
                        value={bookingData.fullName}
                        onChange={(e) => setBookingData({ ...bookingData, fullName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="input-label">📱 טלפון *</label>
                        <input
                          type="tel"
                          className="input-field"
                          placeholder="050-1234567"
                          value={bookingData.phone}
                          onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <label className="input-label">📧 אימייל *</label>
                        <input
                          type="email"
                          className="input-field"
                          placeholder="email@example.com"
                          value={bookingData.email}
                          onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="input-label flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        הערות / בקשות מיוחדות
                      </label>
                      <textarea
                        className="input-field"
                        rows={4}
                        placeholder="ספר לנו על האירוע ועל בקשות מיוחדות..."
                        value={bookingData.notes}
                        onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                      />
                    </div>
                  </div>
                </GlassCard>

                {/* Summary Card */}
                <GlassCard className="p-6 md:p-8 bg-gradient-to-br from-blue-50 to-purple-50">
                  <h3 className="text-xl font-black text-israeli-blue mb-4">
                    📋 סיכום ההזמנה
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">רב:</span>
                      <span className="font-bold text-israeli-blue">{rabbi.users?.full_name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">סוג אירוע:</span>
                      <span className="font-bold">{bookingData.eventType}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">תאריך ושעה:</span>
                      <span className="font-bold">
                        {new Date(bookingData.eventDate).toLocaleDateString('he-IL')} | {bookingData.eventTime}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">מיקום:</span>
                      <span className="font-bold">{bookingData.location}</span>
                    </div>
                    {estimatedPrice && (
                      <div className="flex justify-between py-2 pt-4">
                        <span className="text-slate-600 font-semibold">מחיר משוער:</span>
                        <span className="text-2xl font-black gradient-text-israeli">
                          ₪{estimatedPrice.toLocaleString()}
                        </span>
                      </div>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all flex items-center gap-2"
              >
                <ArrowRight className="w-5 h-5" />
                חזור
              </button>
            )}

            <div className="mr-auto">
              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn-israeli px-8 py-3 flex items-center gap-2"
                >
                  המשך
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-israeli px-8 py-3 flex items-center gap-2 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <div className="spinner w-5 h-5 border-2"></div>
                      שולח...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      שלח הזמנה
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>

        {/* Success Animation */}
        <SuccessAnimation
          show={showSuccess}
          title="ההזמנה נשלחה בהצלחה!"
          message="הרב יחזור אליך בהקדם. מעביר אותך להודעות..."
        />
      </div>
    </Layout>
  )
}
