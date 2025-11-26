import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import StepIndicator from '@/components/StepIndicator'
import SuccessAnimation from '@/components/SuccessAnimation'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'
import { Calendar, Clock, MapPin, User, Phone, FileText, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react'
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
    guestCount: '',
    fullName: '',
    phone: '',
    email: '',
    notes: ''
  })

  const [availableDates, setAvailableDates] = useState<string[]>([])
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)

  useEffect(() => {
    if (id) {
      loadRabbi()
      loadAvailability()
    }
  }, [id])

  useEffect(() => {
    if (user) {
      setBookingData(prev => ({
        ...prev,
        fullName: user.user_metadata?.full_name || '',
        email: user.email || '',
        phone: user.user_metadata?.phone || ''
      }))
    }
  }, [user])

  useEffect(() => {
    if (bookingData.eventDate && bookingData.eventTime) {
      checkAvailability()
    }
  }, [bookingData.eventDate, bookingData.eventTime])

  const loadAvailability = async () => {
    try {
      const { data, error } = await supabase
        .from('availability')
        .select('date, status')
        .eq('rabbi_id', id)
        .eq('status', 'available')
        .gte('date', new Date().toISOString().split('T')[0])
        .order('date', { ascending: true })

      if (error) throw error
      const dates = data?.map(d => d.date) || []
      setAvailableDates(dates)
    } catch (error) {
      console.error('Error loading availability:', error)
    }
  }

  const checkAvailability = async () => {
    try {
      const { data, error } = await supabase
        .from('availability')
        .select('status')
        .eq('rabbi_id', id)
        .eq('date', bookingData.eventDate)
        .single()

      if (error || !data) {
        setIsAvailable(false)
        return
      }

      setIsAvailable(data.status === 'available')
    } catch (error) {
      setIsAvailable(false)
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
      if (!bookingData.eventType) {
        toast.error('אנא בחר סוג אירוע')
        return false
      }
      if (!bookingData.eventDate) {
        toast.error('אנא בחר תאריך אירוע')
        return false
      }
      if (!bookingData.eventTime) {
        toast.error('אנא בחר שעת אירוע')
        return false
      }
      return true
    }

    if (step === 2) {
      if (!bookingData.location) {
        toast.error('אנא הזן מיקום האירוע')
        return false
      }
      if (!bookingData.guestCount) {
        toast.error('אנא הזן מספר אורחים משוער')
        return false
      }
      return true
    }

    if (step === 3) {
      if (!bookingData.fullName) {
        toast.error('אנא הזן שם מלא')
        return false
      }
      if (!bookingData.phone) {
        toast.error('אנא הזן מספר טלפון')
        return false
      }
      if (!bookingData.email) {
        toast.error('אנא הזן כתובת מייל')
        return false
      }
      return true
    }

    return true
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4))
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

    if (!validateStep(3)) return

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
            guest_count: parseInt(bookingData.guestCount) || null,
            special_requests: { notes: bookingData.notes },
            status: 'requested'
          }
        ])
        .select()

      if (error) throw error

      setShowSuccess(true)
      
      setTimeout(() => {
        router.push('/dashboard')
      }, 3000)

    } catch (error: any) {
      console.error('Error creating booking:', error)
      toast.error('שגיאה ביצירת ההזמנה: ' + (error.message || 'נסה שוב מאוחר יותר'))
    } finally {
      setSubmitting(false)
    }
  }

  const getEstimatedPrice = () => {
    if (!rabbi?.base_prices) return null
    
    const eventTypeKey = bookingData.eventType.toLowerCase().replace(' ', '_')
    return rabbi.base_prices[eventTypeKey] || rabbi.base_prices.general || 3500
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-slate-600 font-bold text-lg">טוען פרטי רב...</p>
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
            <h3 className="text-2xl font-black gradient-text-israeli mb-3">הרב לא נמצא</h3>
            <p className="text-slate-600 mb-6">ייתכן שהפרופיל הוסר או שהקישור שגוי</p>
            <button onClick={() => router.push('/search')} className="btn-israeli px-8">
              חזור לחיפוש
            </button>
          </GlassCard>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Success Animation Overlay */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            >
              <SuccessAnimation 
                title="ההזמנה נשלחה בהצלחה!"
                message="הרב יצור איתך קשר בקרוב"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-black gradient-text-israeli mb-3">
            הזמנת {rabbi.users?.full_name}
          </h1>
          <p className="text-slate-600 text-lg">
            מלא את הפרטים ונשלח את בקשתך לרב
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <StepIndicator
            steps={[
              { label: 'פרטי אירוע', number: 1 },
              { label: 'מיקום ואורחים', number: 2 },
              { label: 'פרטים אישיים', number: 3 },
              { label: 'אישור', number: 4 }
            ]}
            currentStep={currentStep}
          />
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                {/* Step 1: Event Details */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <GlassCard>
                      <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                        <Calendar className="w-6 h-6" />
                        פרטי האירוע
                      </h2>

                      <div className="space-y-6">
                        {/* Event Type */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            סוג אירוע *
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {['חתונה', 'ברית', 'בר מצווה', 'בת מצווה', 'הכנסת ספר תורה', 'אחר'].map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setBookingData({ ...bookingData, eventType: type })}
                                className={`p-4 rounded-xl font-bold transition-all ${
                                  bookingData.eventType === type
                                    ? 'bg-israeli-blue text-white shadow-lg'
                                    : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-israeli-blue'
                                }`}
                              >
                                {type === 'חתונה' && '💍'} {type === 'ברית' && '👶'}
                                {type === 'בר מצווה' && '🎂'} {type === 'בת מצווה' && '🎉'}
                                {type === 'הכנסת ספר תורה' && '📜'} {type === 'אחר' && '✨'}
                                <br />
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Date */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            תאריך האירוע *
                          </label>
                          <input
                            type="date"
                            value={bookingData.eventDate}
                            onChange={(e) => setBookingData({ ...bookingData, eventDate: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                            className="input-field w-full"
                          />
                        </div>

                        {/* Time */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            שעת האירוע *
                          </label>
                          <input
                            type="time"
                            value={bookingData.eventTime}
                            onChange={(e) => setBookingData({ ...bookingData, eventTime: e.target.value })}
                            className="input-field w-full"
                          />
                        </div>

                        {/* Availability Indicator */}
                        {bookingData.eventDate && bookingData.eventTime && (
                          <div className={`p-4 rounded-xl flex items-center gap-3 ${
                            isAvailable 
                              ? 'bg-green-50 text-green-700' 
                              : 'bg-red-50 text-red-700'
                          }`}>
                            {isAvailable ? (
                              <>
                                <CheckCircle className="w-6 h-6" />
                                <span className="font-bold">הרב זמין בתאריך זה! ✅</span>
                              </>
                            ) : (
                              <>
                                <Clock className="w-6 h-6" />
                                <span className="font-bold">הרב אינו זמין בתאריך זה. אנא בחר תאריך אחר.</span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                )}

                {/* Step 2: Location & Guests */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <GlassCard>
                      <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                        <MapPin className="w-6 h-6" />
                        מיקום ואורחים
                      </h2>

                      <div className="space-y-6">
                        {/* Location */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            <MapPin className="inline-block w-4 h-4 ml-1" />
                            מיקום האירוע *
                          </label>
                          <input
                            type="text"
                            value={bookingData.location}
                            onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                            placeholder="כתובת מלאה של האולם/בית הכנסת"
                            className="input-field w-full"
                          />
                        </div>

                        {/* Guest Count */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            <Users className="inline-block w-4 h-4 ml-1" />
                            מספר אורחים משוער *
                          </label>
                          <input
                            type="number"
                            value={bookingData.guestCount}
                            onChange={(e) => setBookingData({ ...bookingData, guestCount: e.target.value })}
                            placeholder="מספר אורחים"
                            min="1"
                            className="input-field w-full"
                          />
                          <p className="text-sm text-slate-500 mt-2">
                            💡 המחיר עשוי להשתנות בהתאם למספר האורחים
                          </p>
                        </div>

                        {/* Notes */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            <FileText className="inline-block w-4 h-4 ml-1" />
                            הערות ובקשות מיוחדות
                          </label>
                          <textarea
                            value={bookingData.notes}
                            onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                            placeholder="פרט כאן כל בקשה מיוחדת או מידע רלוונטי..."
                            rows={5}
                            className="input-field w-full"
                          />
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
                    <GlassCard>
                      <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                        <User className="w-6 h-6" />
                        פרטים אישיים
                      </h2>

                      <div className="space-y-6">
                        {/* Full Name */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            שם מלא *
                          </label>
                          <input
                            type="text"
                            value={bookingData.fullName}
                            onChange={(e) => setBookingData({ ...bookingData, fullName: e.target.value })}
                            placeholder="שם מלא"
                            className="input-field w-full"
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            <Phone className="inline-block w-4 h-4 ml-1" />
                            טלפון *
                          </label>
                          <input
                            type="tel"
                            value={bookingData.phone}
                            onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                            placeholder="05X-XXXXXXX"
                            className="input-field w-full"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-slate-700 font-bold mb-2">
                            מייל *
                          </label>
                          <input
                            type="email"
                            value={bookingData.email}
                            onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                            placeholder="email@example.com"
                            className="input-field w-full"
                          />
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                )}

                {/* Step 4: Review & Confirm */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <GlassCard>
                      <h2 className="text-2xl font-black text-israeli-blue mb-6 flex items-center gap-2">
                        <CheckCircle className="w-6 h-6" />
                        סיכום וא ישור
                      </h2>

                      <div className="space-y-6">
                        {/* Event Summary */}
                        <div className="bg-blue-50 p-6 rounded-xl">
                          <h3 className="font-black text-israeli-blue mb-4">📋 פרטי האירוע</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-slate-600">סוג אירוע:</span>
                              <span className="font-bold">{bookingData.eventType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">תאריך:</span>
                              <span className="font-bold">
                                {new Date(bookingData.eventDate).toLocaleDateString('he-IL')}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">שעה:</span>
                              <span className="font-bold">{bookingData.eventTime}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">מיקום:</span>
                              <span className="font-bold">{bookingData.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">אורחים:</span>
                              <span className="font-bold">{bookingData.guestCount}</span>
                            </div>
                          </div>
                        </div>

                        {/* Personal Summary */}
                        <div className="bg-purple-50 p-6 rounded-xl">
                          <h3 className="font-black text-purple-700 mb-4">👤 פרטיך</h3>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-slate-600">שם:</span>
                              <span className="font-bold">{bookingData.fullName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">טלפון:</span>
                              <span className="font-bold">{bookingData.phone}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">מייל:</span>
                              <span className="font-bold">{bookingData.email}</span>
                            </div>
                          </div>
                        </div>

                        {/* Notes */}
                        {bookingData.notes && (
                          <div className="bg-yellow-50 p-6 rounded-xl">
                            <h3 className="font-black text-yellow-700 mb-4">📝 הערות</h3>
                            <p className="text-slate-600 whitespace-pre-line">{bookingData.notes}</p>
                          </div>
                        )}

                        {/* Terms */}
                        <div className="bg-green-50 p-6 rounded-xl text-sm">
                          <h3 className="font-black text-green-700 mb-3">✅ תנאים חשובים</h3>
                          <ul className="space-y-2 text-slate-600">
                            <li>• הרב יאשר את ההזמנה תוך 24 שעות</li>
                            <li>• המחיר המדויק ייקבע לאחר שיחה עם הרב</li>
                            <li>• ניתן לבטל עד 48 שעות לפני האירוע ללא עלות</li>
                            <li>• התשלום יבוצע רק לאחר אישור הרב</li>
                          </ul>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-6">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all"
                  >
                    <ArrowRight className="inline-block w-5 h-5 ml-2" />
                    חזור
                  </button>
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="btn-israeli px-8 py-3 mr-auto"
                  >
                    המשך
                    <ArrowLeft className="inline-block w-5 h-5 mr-2" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-israeli px-8 py-3 mr-auto disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <div className="spinner inline-block w-5 h-5 ml-2"></div>
                        שולח...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="inline-block w-5 h-5 ml-2" />
                        שלח בקשה
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Sidebar - Rabbi Info & Price */}
            <div className="lg:col-span-1">
              <GlassCard className="sticky top-24 p-6">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-israeli-blue to-blue-400 rounded-full mx-auto mb-3 flex items-center justify-center text-3xl shadow-xl">
                    {rabbi.users?.full_name?.[0] || '👨‍🦳'}
                  </div>
                  <h3 className="font-black text-israeli-blue text-lg">
                    {rabbi.users?.full_name}
                  </h3>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-slate-600">
                      {rabbi.rating_avg?.toFixed(1) || '5.0'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 mb-6 pb-6 border-b border-slate-200">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>רב מאומת</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>תגובה תוך {rabbi.response_time_hours || 24} שעות</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    <span>עד {rabbi.travel_radius_km || 50} ק"מ</span>
                  </div>
                </div>

                {getEstimatedPrice() && (
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl text-center">
                    <div className="text-sm text-slate-600 font-semibold mb-2">
                      מחיר משוער
                    </div>
                    <div className="text-4xl font-black gradient-text-israeli mb-2">
                      ₪{getEstimatedPrice()?.toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-500">
                      * המחיר הסופי ייקבע עם הרב
                    </div>
                  </div>
                )}

                <div className="mt-6 text-xs text-slate-500 text-center">
                  <CheckCircle className="w-4 h-4 inline-block ml-1 text-green-600" />
                  תשלום מאובטח 100%
                </div>
              </GlassCard>
            </div>
          </div>
        </form>
      </div>
    </Layout>
  )
}
