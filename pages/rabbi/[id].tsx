import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { MapPin, Star, Clock, Shield, Calendar, MessageCircle } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'

export default function RabbiProfilePage() {
  const router = useRouter()
  const { id } = router.query
  const [rabbi, setRabbi] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadRabbi()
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

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-israeli-blue-light font-bold text-lg">טוען פרטי רב...</p>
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
            <p className="text-israeli-blue-light font-semibold mb-6">
              ייתכן שהפרופיל הוסר או שהקישור שגוי
            </p>
            <Link href="/search">
              <button className="btn-israeli inline-block px-8">
                חזור לחיפוש
              </button>
            </Link>
          </GlassCard>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Profile Header - Glassmorphism */}
        <div className="hero-section mb-8 text-center">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-white/80 backdrop-blur-xl rounded-full mx-auto mb-5 flex items-center justify-center text-6xl shadow-xl border-4 border-white/50 animate-float">
              {rabbi.users?.full_name?.[0] || '👨‍🦳'}
            </div>
          </div>
          <h1 className="hero-title text-4xl mb-3">
            {rabbi.users?.full_name || 'הרב'}
          </h1>
          <p className="hero-subtitle text-lg mb-5">
            {rabbi.denomination === 'orthodox' && 'רב אורתודוכסי'}
            {rabbi.denomination === 'conservative' && 'רב קונסרבטיבי'}
            {rabbi.denomination === 'reform' && 'רב רפורמי'}
            {rabbi.denomination === 'haredi' && 'רב חרדי'}
            {rabbi.denomination === 'sephardic' && 'רב ספרדי'}
            {rabbi.service_areas && ' • '}
            {rabbi.service_areas && JSON.stringify(rabbi.service_areas).substring(0, 30)}
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <span className="badge">✓ מאומת</span>
            <span className="badge">⭐ {rabbi.rating_avg?.toFixed(1) || '4.9'}</span>
            {rabbi.experience_years && (
              <span className="badge">{rabbi.experience_years} שנות ניסיון</span>
            )}
            {rabbi.instant_booking && <span className="badge">⚡ הזמנה מיידית</span>}
          </div>
        </div>

        {/* General Details Card */}
        <GlassCard className="mb-6">
          <h3 className="text-xl font-black text-israeli-blue mb-5 flex items-center gap-2">
            📊 פרטים כלליים
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold">דירוג</span>
              <span className="font-black text-israeli-blue">
                ⭐ {rabbi.rating_avg?.toFixed(1) || '4.9'} ({rabbi.reviews_count || '0'} ביקורות)
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold">שפות</span>
              <span className="font-black text-israeli-blue">
                {rabbi.languages?.map((lang: string) => {
                  if (lang === 'hebrew') return 'עברית'
                  if (lang === 'english') return 'אנגלית'
                  if (lang === 'russian') return 'רוסית'
                  if (lang === 'french') return 'צרפתית'
                  return lang
                }).join(', ') || 'עברית'}
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold">מחיר בסיס</span>
              <span className="font-black rabbi-price">
                ₪{rabbi.base_prices?.wedding || rabbi.base_prices?.general || '3,500'}
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-israeli-blue/10">
              <span className="text-israeli-blue-light font-semibold">אזורי שירות</span>
              <span className="font-black text-israeli-blue">
                {rabbi.travel_radius_km ? `${rabbi.travel_radius_km} ק"מ` : 'גוש דן והמרכז'}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-israeli-blue-light font-semibold">זמן תגובה</span>
              <span className="font-black text-israeli-blue">
                תוך {rabbi.response_time_hours || '24'} שעות
              </span>
            </div>
          </div>
        </GlassCard>

        {/* About Section */}
        <GlassCard className="mb-6">
          <h3 className="text-xl font-black text-israeli-blue mb-4 flex items-center gap-2">
            📖 אודות הרב
          </h3>
          <p className="text-israeli-blue-light font-semibold leading-relaxed">
            {rabbi.about || `רב עם ניסיון של ${rabbi.experience_years || '15'} שנה בליווי טקסים יהודיים ברמה הגבוהה ביותר. מתמחה בחתונות מסורתיות ומודרניות עם גישה חמה, אישית ומכבדת.`}
          </p>
        </GlassCard>

        {/* Services Card */}
        <GlassCard className="mb-6">
          <h3 className="text-xl font-black text-israeli-blue mb-4 flex items-center gap-2">
            💼 שירותים
          </h3>
          <div className="flex flex-wrap gap-3">
            <span className="badge">💍 חתונות</span>
            <span className="badge">👶 ברית מילה</span>
            <span className="badge">🎂 בר/בת מצווה</span>
            <span className="badge">💕 אירוסין</span>
            <span className="badge">🌅 שבת חתן</span>
            {rabbi.kosher_supervision && <span className="badge">✡️ השגחת כשרות</span>}
          </div>
        </GlassCard>

        {/* Specialties */}
        {rabbi.specialties && rabbi.specialties.length > 0 && (
          <GlassCard className="mb-6">
            <h3 className="text-xl font-black text-israeli-blue mb-4 flex items-center gap-2">
              ⭐ התמחויות
            </h3>
            <div className="flex flex-wrap gap-3">
              {rabbi.specialties.map((specialty: string, index: number) => (
                <span key={index} className="badge">{specialty}</span>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Booking CTA */}
        <div className="space-y-4">
          <Link href={`/booking/${rabbi.id}`}>
            <button className="btn-israeli w-full text-lg py-5">
              💌 בקש הצעת מחיר והזמנה
            </button>
          </Link>
          {rabbi.users?.phone && (
            <a href={`tel:${rabbi.users.phone}`}>
              <button className="w-full py-5 px-6 bg-white/50 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all text-lg">
                📞 התקשר עכשיו
              </button>
            </a>
          )}
        </div>

        {/* Additional Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="stat-card">
            <div className="stat-number">{rabbi.completion_rate ? `${(rabbi.completion_rate * 100).toFixed(0)}%` : '95%'}</div>
            <div className="stat-label">שיעור השלמה</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{rabbi.response_time_hours || '2'}</div>
            <div className="stat-label">שעות תגובה</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{rabbi.reviews_count || '143'}</div>
            <div className="stat-label">ביקורות</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{rabbi.verified_status === 'verified' ? '✓' : '⏳'}</div>
            <div className="stat-label">סטטוס אימות</div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-white/50 backdrop-blur-xl text-israeli-blue px-4 py-2 rounded-xl text-sm font-black shadow-lg border border-israeli-blue/20">
    {children}
  </span>
)
