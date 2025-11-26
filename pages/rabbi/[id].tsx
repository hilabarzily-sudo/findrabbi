import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { MapPin, Star, Clock, Shield, Calendar, MessageCircle, Award, Users, TrendingUp, CheckCircle, Phone, Mail, Heart } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import FloatingCTA from '@/components/FloatingCTA'
import Tooltip from '@/components/Tooltip'
import EmptyState from '@/components/EmptyState'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function RabbiProfilePage() {
  const router = useRouter()
  const { id } = router.query
  const [rabbi, setRabbi] = useState<any>(null)
  const [reviews, setReviews] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'availability'>('about')

  useEffect(() => {
    if (id) {
      loadRabbi()
      loadReviews()
    }
  }, [id])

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

  const loadReviews = async () => {
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          users!customer_id(full_name)
        `)
        .eq('rabbi_id', id)
        .order('created_at', { ascending: false })
        .limit(5)

      if (error) throw error
      setReviews(data || [])
    } catch (error) {
      console.error('Error loading reviews:', error)
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-slate-600 font-bold text-lg">טוען פרטי רב...</p>
        </div>
      </Layout>
    )
  }

  if (!rabbi) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto px-4 py-20">
          <EmptyState
            icon="❌"
            title="הרב לא נמצא"
            description="ייתכן שהפרופיל הוסר או שהקישור שגוי"
            actionText="חזור לחיפוש"
            actionLink="/search"
          />
        </div>
      </Layout>
    )
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return 'text-green-600'
    if (rating >= 4.0) return 'text-blue-600'
    return 'text-yellow-600'
  }

  return (
    <Layout>
      <div className="relative z-10">
        {/* Hero Section - Enhanced */}
        <section className="relative overflow-hidden bg-gradient-to-br from-israeli-cream via-white to-blue-50 py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Avatar & Basic Info */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex-shrink-0"
              >
                <div className="relative">
                  <div className="w-40 h-40 bg-gradient-to-br from-israeli-blue to-blue-400 rounded-2xl flex items-center justify-center text-7xl shadow-2xl border-4 border-white">
                    {rabbi.users?.full_name?.[0] || '👨‍🦳'}
                  </div>
                  {rabbi.verified_status === 'verified' && (
                    <Tooltip content="רב מאומת">
                      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl border-4 border-white">
                        <CheckCircle className="w-7 h-7 text-white" />
                      </div>
                    </Tooltip>
                  )}
                </div>
              </motion.div>

              {/* Main Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex-1"
              >
                <h1 className="text-4xl md:text-5xl font-black gradient-text-israeli mb-3">
                  {rabbi.users?.full_name || 'הרב'}
                </h1>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {rabbi.denomination && (
                    <span className="px-4 py-2 bg-blue-100 text-israeli-blue text-sm font-bold rounded-lg">
                      🕎 {
                        rabbi.denomination === 'orthodox' ? 'אורתודוכסי' :
                        rabbi.denomination === 'conservative' ? 'קונסרבטיבי' :
                        rabbi.denomination === 'reform' ? 'רפורמי' :
                        rabbi.denomination === 'haredi' ? 'חרדי' :
                        rabbi.denomination === 'sephardic' ? 'ספרדי' : rabbi.denomination
                      }
                    </span>
                  )}
                  {rabbi.experience_years && (
                    <span className="px-4 py-2 bg-purple-100 text-purple-700 text-sm font-bold rounded-lg">
                      📚 {rabbi.experience_years} שנות ניסיון
                    </span>
                  )}
                  {rabbi.instant_booking && (
                    <span className="px-4 py-2 bg-green-100 text-green-700 text-sm font-bold rounded-lg">
                      ⚡ הזמנה מיידית
                    </span>
                  )}
                </div>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-6 h-6 ${
                            star <= (rabbi.rating_avg || 5)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className={`text-2xl font-black ${getRatingColor(rabbi.rating_avg || 5)}`}>
                      {rabbi.rating_avg?.toFixed(1) || '5.0'}
                    </span>
                  </div>
                  <span className="text-slate-600 font-semibold">
                    ({rabbi.reviews_count || 0} ביקורות)
                  </span>
                </div>

                {/* Short Description */}
                {rabbi.about && (
                  <p className="text-lg text-slate-600 leading-relaxed mb-6 line-clamp-3">
                    {rabbi.about}
                  </p>
                )}

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Link href={`/booking/${rabbi.id}`}>
                    <button className="btn-israeli px-8 py-3 text-lg">
                      <Calendar className="inline-block w-5 h-5 ml-2" />
                      הזמן עכשיו
                    </button>
                  </Link>
                  <button className="px-8 py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all">
                    <MessageCircle className="inline-block w-5 h-5 ml-2" />
                    שלח הודעה
                  </button>
                  <button className="px-4 py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-red-50 hover:text-red-600 transition-all">
                    <Heart className="inline-block w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Cards */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard className="text-center p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black gradient-text-israeli mb-1">
                  {rabbi.completion_rate || 98}%
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  שיעור השלמה
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              <GlassCard className="text-center p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black gradient-text-israeli mb-1">
                  {rabbi.reviews_count || 0}
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  ביקורות
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <GlassCard className="text-center p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black gradient-text-israeli mb-1">
                  {rabbi.response_time_hours || 24}ש'
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  זמן תגובה
                </div>
              </GlassCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <GlassCard className="text-center p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-black gradient-text-israeli mb-1">
                  {rabbi.travel_radius_km || 50}
                </div>
                <div className="text-sm text-slate-600 font-semibold">
                  ק"מ רדיוס
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Tabs */}
              <div className="flex gap-2 border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`px-6 py-3 font-bold transition-all ${
                    activeTab === 'about'
                      ? 'text-israeli-blue border-b-2 border-israeli-blue'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  📋 אודות
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`px-6 py-3 font-bold transition-all ${
                    activeTab === 'reviews'
                      ? 'text-israeli-blue border-b-2 border-israeli-blue'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  ⭐ ביקורות ({reviews.length})
                </button>
                <button
                  onClick={() => setActiveTab('availability')}
                  className={`px-6 py-3 font-bold transition-all ${
                    activeTab === 'availability'
                      ? 'text-israeli-blue border-b-2 border-israeli-blue'
                      : 'text-slate-500 hover:text-slate-700'
                  }`}
                >
                  📅 זמינות
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'about' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* About */}
                  {rabbi.about && (
                    <GlassCard>
                      <h3 className="text-2xl font-black text-israeli-blue mb-4">
                        אודות הרב
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
                        {rabbi.about}
                      </p>
                    </GlassCard>
                  )}

                  {/* Specialties */}
                  {rabbi.specialties && rabbi.specialties.length > 0 && (
                    <GlassCard>
                      <h3 className="text-2xl font-black text-israeli-blue mb-4">
                        🎯 התמחויות
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {rabbi.specialties.map((specialty: string, index: number) => (
                          <span
                            key={index}
                            className="px-4 py-2 bg-blue-50 text-israeli-blue rounded-lg font-semibold"
                          >
                            {specialty}
                          </span>
                        ))}
                      </div>
                    </GlassCard>
                  )}

                  {/* Languages */}
                  <GlassCard>
                    <h3 className="text-2xl font-black text-israeli-blue mb-4">
                      🗣️ שפות
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {(rabbi.languages || ['hebrew']).map((lang: string) => (
                        <span
                          key={lang}
                          className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg font-semibold"
                        >
                          {lang === 'hebrew' && '🇮🇱 עברית'}
                          {lang === 'english' && '🇺🇸 אנגלית'}
                          {lang === 'russian' && '🇷🇺 רוסית'}
                          {lang === 'french' && '🇫🇷 צרפתית'}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <GlassCard key={review.id} className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <div className="font-black text-israeli-blue text-lg">
                              {review.users?.full_name || 'לקוח'}
                            </div>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? 'fill-yellow-400 text-yellow-400'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <span className="text-sm text-slate-500">
                            {new Date(review.created_at).toLocaleDateString('he-IL')}
                          </span>
                        </div>
                        <p className="text-slate-600 leading-relaxed">{review.text}</p>
                        {review.verified && (
                          <div className="mt-3 flex items-center gap-2 text-green-600 text-sm font-semibold">
                            <CheckCircle className="w-4 h-4" />
                            ביקורת מאומתת
                          </div>
                        )}
                      </GlassCard>
                    ))
                  ) : (
                    <EmptyState
                      icon="⭐"
                      title="אין ביקורות עדיין"
                      description="היה הראשון לכתוב ביקורת על הרב!"
                    />
                  )}
                </motion.div>
              )}

              {activeTab === 'availability' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <GlassCard className="text-center py-12">
                    <Calendar className="w-16 h-16 text-israeli-blue mx-auto mb-4" />
                    <h3 className="text-2xl font-black text-israeli-blue mb-3">
                      בדוק זמינות
                    </h3>
                    <p className="text-slate-600 mb-6">
                      לחץ "הזמן עכשיו" כדי לבדוק את הזמינות המלאה
                    </p>
                    <Link href={`/booking/${rabbi.id}`}>
                      <button className="btn-israeli px-8 py-3">
                        צפה בזמינות מלאה
                      </button>
                    </Link>
                  </GlassCard>
                </motion.div>
              )}
            </div>

            {/* Right Column - Booking Card */}
            <div className="lg:col-span-1">
              <GlassCard className="sticky top-24 p-6">
                <h3 className="text-2xl font-black text-israeli-blue mb-4">
                  💰 מחירים
                </h3>
                
                <div className="space-y-3 mb-6">
                  {rabbi.base_prices?.wedding && (
                    <div className="flex justify-between items-center py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">💍 חתונה</span>
                      <span className="text-xl font-black text-israeli-blue">
                        ₪{rabbi.base_prices.wedding.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {rabbi.base_prices?.brit && (
                    <div className="flex justify-between items-center py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">👶 ברית</span>
                      <span className="text-xl font-black text-israeli-blue">
                        ₪{rabbi.base_prices.brit.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {rabbi.base_prices?.bar_mitzvah && (
                    <div className="flex justify-between items-center py-2 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">🎂 בר מצווה</span>
                      <span className="text-xl font-black text-israeli-blue">
                        ₪{rabbi.base_prices.bar_mitzvah.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="text-sm text-slate-500 mb-6 p-3 bg-blue-50 rounded-lg">
                  💡 המחירים משתנים לפי גודל האירוע והמיקום
                </div>

                <Link href={`/booking/${rabbi.id}`}>
                  <button className="btn-israeli w-full py-4 text-lg mb-3">
                    <Calendar className="inline-block w-5 h-5 ml-2" />
                    הזמן עכשיו
                  </button>
                </Link>

                <button className="w-full py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all">
                  <MessageCircle className="inline-block w-5 h-5 ml-2" />
                  שאל שאלה
                </button>

                <div className="mt-6 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-green-600 font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    ביטול חינם עד 48 שעות
                  </div>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold">
                    <Shield className="w-4 h-4" />
                    תשלום מאובטח
                  </div>
                  <div className="flex items-center gap-2 text-purple-600 font-semibold">
                    <Award className="w-4 h-4" />
                    רב מאומת
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Floating CTA */}
        <FloatingCTA
          type="book"
          text="הזמן עכשיו"
          link={`/booking/${rabbi.id}`}
        />
      </div>
    </Layout>
  )
}
