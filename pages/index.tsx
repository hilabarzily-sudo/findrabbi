import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, Calendar, MapPin, Star, CheckCircle, ArrowLeft, Phone, Mail, Shield, Award, Clock, Users, Heart, Zap, TrendingUp } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function HomePage() {
  const router = useRouter()
  const [searchData, setSearchData] = useState({
    eventType: '',
    date: '',
    location: ''
  })
  const [featuredRabbis, setFeaturedRabbis] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  React.useEffect(() => {
    loadFeaturedRabbis()
  }, [])

  const loadFeaturedRabbis = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select(`
          *,
          users!inner(full_name, email)
        `)
        .eq('verified_status', 'verified')
        .order('rating_avg', { ascending: false })
        .limit(6)

      if (error) {
        console.error('Error loading featured rabbis:', error)
        // Don't show error to user if no rabbis found - it's expected on first run
        setFeaturedRabbis([])
        return
      }
      setFeaturedRabbis(data || [])
    } catch (error) {
      console.error('Error loading featured rabbis:', error)
      setFeaturedRabbis([])
    }
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!searchData.eventType || !searchData.date || !searchData.location) {
      toast.error('⚠️ נא למלא את כל השדות')
      return
    }

    setLoading(true)

    try {
      const params = new URLSearchParams()
      if (searchData.eventType) params.append('type', searchData.eventType)
      if (searchData.date) params.append('date', searchData.date)
      if (searchData.location) params.append('location', searchData.location)

      toast.success('🔍 מחפש רבנים זמינים...')
      setTimeout(() => {
        router.push(`/search?${params.toString()}`)
      }, 500)
    } catch (error) {
      toast.error('שגיאה בחיפוש')
    } finally {
      setLoading(false)
    }
  }

  // Quick search by event type
  const quickSearch = (eventType: string) => {
    router.push(`/search?type=${eventType}`)
  }

  return (
    <Layout>
      <div className="relative z-10">
        {/* Hero Section - Improved */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <div className="text-center mb-12">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-black mb-6"
              >
                <span className="gradient-text-israeli">מצא את הרב המושלם</span>
                <br />
                <span className="text-slate-700">לאירוע שלך</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-2xl text-slate-600 font-medium mb-8 max-w-3xl mx-auto"
              >
                פלטפורמה מובילה בישראל לחיבור בין משפחות לרבנים מומחים
                <br />
                <span className="text-israeli-blue font-bold">למפגשים משמעותיים בחיים</span>
              </motion.p>

              {/* Trust Badges */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-6 mb-10"
              >
                <div className="flex items-center gap-2 text-slate-600 font-semibold">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>750+ רבנים מאומתים</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-semibold">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span>4.9 דירוג ממוצע</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-semibold">
                  <Users className="w-5 h-5 text-blue-500" />
                  <span>4,250+ אירועים</span>
                </div>
              </motion.div>

              {/* Quick Action Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
              >
                <Link href="/search" className="w-full sm:w-auto">
                  <button className="btn-israeli w-full sm:w-auto px-10 py-4 text-lg">
                    <Search className="inline-block w-5 h-5 ml-2" />
                    חפש רב עכשיו
                  </button>
                </Link>
                <Link href="/about" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-10 py-4 text-lg bg-white/90 hover:bg-white text-israeli-blue font-bold rounded-xl transition-all border-2 border-israeli-blue/20">
                    <Heart className="inline-block w-5 h-5 ml-2" />
                    איך זה עובד?
                  </button>
                </Link>
              </motion.div>
            </div>

            {/* Quick Event Type Selection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <GlassCard className="max-w-5xl mx-auto">
                <h3 className="text-lg font-bold text-israeli-blue mb-4 text-center">
                  🎯 חיפוש מהיר לפי סוג אירוע
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  <button
                    onClick={() => quickSearch('wedding')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">💍</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">חתונה</div>
                  </button>
                  <button
                    onClick={() => quickSearch('brit')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">👶</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">ברית מילה</div>
                  </button>
                  <button
                    onClick={() => quickSearch('bar_bat_mitzvah')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">🎂</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">בר/בת מצווה</div>
                  </button>
                  <button
                    onClick={() => quickSearch('engagement')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">💕</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">אירוסין</div>
                  </button>
                  <button
                    onClick={() => quickSearch('memorial')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">🕯️</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">אזכרה</div>
                  </button>
                  <button
                    onClick={() => quickSearch('shabbat_chatan')}
                    className="p-4 bg-white/70 hover:bg-white rounded-xl transition-all text-center border-2 border-transparent hover:border-israeli-blue group"
                  >
                    <div className="text-3xl mb-2">🌅</div>
                    <div className="text-sm font-bold text-israeli-blue group-hover:scale-110 transition-transform">שבת חתן</div>
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-gradient-to-b from-white/50 to-transparent py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black gradient-text-israeli text-center mb-12">
              למה לבחור ב-Find My Rabbi?
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <GlassCard className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-black text-israeli-blue mb-2">מאומתים ומהימנים</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  כל הרבנים עוברים תהליך אימות מקיף ומדויק
                </p>
              </GlassCard>

              <GlassCard className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-black text-israeli-blue mb-2">מענה מהיר</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  קבל תשובה תוך 24 שעות או פחות
                </p>
              </GlassCard>

              <GlassCard className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-black text-israeli-blue mb-2">איכות מובטחת</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  ביקורות אמיתיות ודירוגים שקופים
                </p>
              </GlassCard>

              <GlassCard className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-black text-israeli-blue mb-2">התאמה אישית</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  מצא את הרב המתאים בדיוק לצרכים שלך
                </p>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* Featured Rabbis */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl md:text-4xl font-black gradient-text-israeli">
                ⭐ רבנים מובילים
              </h2>
              <Link
                href="/search"
                className="flex items-center gap-2 text-israeli-blue font-bold hover:text-israeli-blue-600 transition-colors group"
              >
                <span>הצג הכל</span>
                <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-4px] transition-transform" />
              </Link>
            </div>

            {featuredRabbis.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredRabbis.map((rabbi, index) => (
                  <motion.div
                    key={rabbi.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard className="hover:shadow-xl transition-all cursor-pointer h-full flex flex-col">
                      <Link href={`/rabbi/${rabbi.id}`} className="flex-1 flex flex-col">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-16 bg-gradient-to-br from-israeli-blue to-blue-400 rounded-xl flex items-center justify-center text-3xl shadow-lg">
                              👨‍🦳
                            </div>
                            <div>
                              <h3 className="text-lg font-black text-israeli-blue">
                                {rabbi.users?.full_name || 'הרב'}
                              </h3>
                              <div className="flex items-center gap-1 text-sm">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-bold text-slate-700">
                                  {rabbi.rating_avg?.toFixed(1) || '5.0'}
                                </span>
                                <span className="text-slate-500">
                                  ({rabbi.reviews_count || 0})
                                </span>
                              </div>
                            </div>
                          </div>
                          {rabbi.verified_status === 'verified' && (
                            <div className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" />
                              מאומת
                            </div>
                          )}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {rabbi.denomination && (
                            <span className="px-3 py-1 bg-blue-50 text-israeli-blue text-xs font-bold rounded-lg">
                              {rabbi.denomination === 'orthodox' && '🕎 אורתודוכסי'}
                              {rabbi.denomination === 'conservative' && '📚 קונסרבטיבי'}
                              {rabbi.denomination === 'reform' && '🌟 רפורמי'}
                              {rabbi.denomination === 'haredi' && '📖 חרדי'}
                              {rabbi.denomination === 'sephardic' && '🕌 ספרדי'}
                            </span>
                          )}
                          {rabbi.experience_years && (
                            <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg">
                              {rabbi.experience_years} שנות ניסיון
                            </span>
                          )}
                        </div>

                        {/* Description */}
                        {rabbi.about && (
                          <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-1">
                            {rabbi.about}
                          </p>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                          <div>
                            <div className="text-xs text-slate-500 mb-1">מחיר התחלתי</div>
                            <div className="text-2xl font-black gradient-text-israeli">
                              ₪{rabbi.base_price?.toLocaleString() || '2,500'}
                            </div>
                          </div>
                          <button className="px-6 py-2 bg-gradient-to-r from-israeli-blue to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all">
                            הזמן עכשיו
                          </button>
                        </div>
                      </Link>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="spinner mx-auto mb-6"></div>
                <p className="text-slate-600 font-semibold text-lg">
                  טוען רבנים מומלצים...
                </p>
              </div>
            )}

            {/* View All CTA */}
            {featuredRabbis.length > 0 && (
              <div className="text-center mt-10">
                <Link href="/search">
                  <button className="btn-israeli px-12 py-4 text-lg">
                    <Search className="inline-block w-5 h-5 ml-2" />
                    צפה בכל הרבנים ({750}+)
                  </button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* How It Works - Visual Timeline */}
        <section className="bg-gradient-to-b from-white/30 to-transparent py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black gradient-text-israeli text-center mb-12">
              איך זה עובד? 3 צעדים פשוטים
            </h2>
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-israeli-blue via-blue-400 to-israeli-blue transform -translate-y-1/2 z-0"></div>
              
              <div className="grid md:grid-cols-3 gap-8 relative z-10">
                <GlassCard className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-xl">
                    1
                  </div>
                  <div className="text-5xl mb-4">🔍</div>
                  <h3 className="text-xl font-black text-israeli-blue mb-3">
                    חפש וסנן
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    הזן את סוג האירוע, תאריך ומיקום. המערכת תציג לך רבנים זמינים המתאימים בדיוק לצרכים שלך
                  </p>
                </GlassCard>

                <GlassCard className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-xl">
                    2
                  </div>
                  <div className="text-5xl mb-4">📋</div>
                  <h3 className="text-xl font-black text-israeli-blue mb-3">
                    השווה ובחר
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    עיין בפרופילים מפורטים, קרא ביקורות אמיתיות, השווה מחירים ובחר את הרב המושלם
                  </p>
                </GlassCard>

                <GlassCard className="text-center">
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-black shadow-xl">
                    3
                  </div>
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-black text-israeli-blue mb-3">
                    הזמן ותהנה
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    שלח בקשה ישירה לרב, קבל אישור תוך 24 שעות ותהנה מאירוע מושלם ומשמעותי
                  </p>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-black gradient-text-israeli text-center mb-12">
              💬 מה אומרים עלינו
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <GlassCard>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 leading-relaxed">
                  "מצאנו רב מדהים לחתונה שלנו תוך פחות מיום! השירות מעולה והממשק נוח מאוד. ממליצים בחום!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                    ד.כ
                  </div>
                  <div>
                    <div className="font-bold text-israeli-blue">דוד ורחל כהן</div>
                    <div className="text-xs text-slate-500">חתונה • תל אביב</div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 leading-relaxed">
                  "הפלטפורמה הכי מקצועית שראיתי. קיבלנו כמה הצעות מרבנים איכותיים והבחירה הייתה קלה וברורה."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    מ.ל
                  </div>
                  <div>
                    <div className="font-bold text-israeli-blue">משה ושרה לוי</div>
                    <div className="text-xs text-slate-500">בר מצווה • ירושלים</div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard>
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-4 leading-relaxed">
                  "כרב, הפלטפורמה עזרה לי להגיע ליותר משפחות ולנהל את הזמנים שלי בצורה יעילה. תודה רבה!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-white font-bold">
                    א.ש
                  </div>
                  <div>
                    <div className="font-bold text-israeli-blue">הרב אברהם שמעון</div>
                    <div className="text-xs text-slate-500">רב • חיפה</div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>

        {/* Final CTA - Prominent */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="text-center p-12 bg-gradient-to-br from-white/90 to-white/70">
              <div className="text-6xl mb-6">🎉</div>
              <h2 className="text-4xl md:text-5xl font-black gradient-text-israeli mb-6">
                מוכנים להתחיל?
              </h2>
              <p className="text-xl text-slate-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                הצטרף ל-<span className="font-black text-israeli-blue">אלפי משפחות מרוצות</span> שמצאו את הרב המושלם דרכנו
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Link href="/search" className="w-full sm:w-auto">
                  <button className="btn-israeli w-full sm:w-auto px-12 py-5 text-xl">
                    <Search className="inline-block w-6 h-6 ml-2" />
                    מצא רב עכשיו
                  </button>
                </Link>
                <Link href="/auth/register" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto px-12 py-5 text-xl bg-white text-israeli-blue font-black rounded-xl transition-all border-2 border-israeli-blue hover:bg-israeli-blue hover:text-white">
                    <Users className="inline-block w-6 h-6 ml-2" />
                    הצטרף חינם
                  </button>
                </Link>
              </div>

              <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>ללא עמלה נסתרת</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>תשובה תוך 24 שעות</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>רבנים מאומתים בלבד</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* For Rabbis CTA */}
        <section className="py-16 bg-gradient-to-b from-blue-50/50 to-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="flex flex-col md:flex-row items-center gap-8 p-8">
              <div className="flex-1">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-white font-black rounded-full mb-4 text-sm">
                  👨‍🦳 לרבנים
                </div>
                <h3 className="text-3xl font-black gradient-text-israeli mb-4">
                  הצטרף אלינו כרב
                </h3>
                <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                  קבל חשיפה לאלפי משפחות מחפשות, נהל את הזמנים שלך בקלות ובנה את המוניטין שלך באופן מקצועי
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>פרופיל מקצועי מלא</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>ניהול זמנים וזמינות</span>
                  </li>
                  <li className="flex items-center gap-2 text-slate-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>סטטיסטיקות ותובנות</span>
                  </li>
                </ul>
                <Link href="/auth/register">
                  <button className="btn-israeli">
                    הרשם כרב עכשיו
                  </button>
                </Link>
              </div>
              <div className="flex-shrink-0">
                <div className="relative w-64 h-64">
                  <div className="absolute inset-0 bg-gradient-to-br from-israeli-blue to-blue-400 rounded-3xl transform rotate-6"></div>
                  <div className="absolute inset-0 bg-white/90 backdrop-blur-xl rounded-3xl flex items-center justify-center text-9xl">
                    👨‍🦳
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </div>

      {/* Floating CTA */}
      <FloatingCTA
        type="search"
        text="חפש רבנים"
        link="/search"
      />
    </Layout>
  )
}
