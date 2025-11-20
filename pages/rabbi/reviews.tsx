import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Star, TrendingUp, Award, MessageCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface Review {
  id: string
  rating: number
  review_text: string
  created_at: string
  users: {
    full_name: string
  }
  events: {
    event_type: string
  }
}

export default function RabbiReviewsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [rabbiId, setRabbiId] = useState<string | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [stats, setStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    fiveStars: 0,
    fourStars: 0,
    threeStars: 0,
    twoStars: 0,
    oneStar: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadRabbiProfile()
    }
  }, [user])

  useEffect(() => {
    if (rabbiId) {
      loadReviews()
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
          totalReviews: data.reviews_count || 0
        }))
      }
    } catch (error) {
      console.error('Error loading rabbi profile:', error)
      toast.error('שגיאה בטעינת פרופיל')
    }
  }

  const loadReviews = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select(`
          *,
          users!inner(full_name),
          events!inner(event_type)
        `)
        .eq('rabbi_id', rabbiId)
        .order('created_at', { ascending: false })

      if (error) throw error

      setReviews(data || [])

      // Calculate rating distribution
      const distribution = {
        fiveStars: 0,
        fourStars: 0,
        threeStars: 0,
        twoStars: 0,
        oneStar: 0
      }

      data?.forEach(review => {
        if (review.rating === 5) distribution.fiveStars++
        else if (review.rating === 4) distribution.fourStars++
        else if (review.rating === 3) distribution.threeStars++
        else if (review.rating === 2) distribution.twoStars++
        else if (review.rating === 1) distribution.oneStar++
      })

      setStats(prev => ({ ...prev, ...distribution }))
    } catch (error) {
      console.error('Error loading reviews:', error)
      toast.error('שגיאה בטעינת ביקורות')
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

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    )
  }

  const renderRatingBar = (count: number, total: number, label: string) => {
    const percentage = total > 0 ? (count / total) * 100 : 0
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-israeli-blue w-16">{label}</span>
        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className="text-sm font-bold text-israeli-blue-light w-12 text-right">
          {count}
        </span>
      </div>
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

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8">
          <h1 className="hero-title">⭐ הביקורות שלי</h1>
          <p className="hero-subtitle">
            צפה בכל הביקורות והדירוגים שקיבלת מלקוחות
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Overall Rating */}
          <GlassCard className="text-center lg:col-span-1">
            <div className="text-6xl font-black gradient-text-israeli mb-3">
              {stats.averageRating.toFixed(1)}
            </div>
            {renderStars(Math.round(stats.averageRating))}
            <p className="text-sm font-bold text-israeli-blue-light mt-3">
              מבוסס על {stats.totalReviews} ביקורות
            </p>
          </GlassCard>

          {/* Rating Distribution */}
          <GlassCard className="lg:col-span-2">
            <h3 className="text-lg font-black text-israeli-blue mb-4">
              📊 פילוח דירוגים
            </h3>
            <div className="space-y-3">
              {renderRatingBar(stats.fiveStars, stats.totalReviews, '⭐⭐⭐⭐⭐')}
              {renderRatingBar(stats.fourStars, stats.totalReviews, '⭐⭐⭐⭐')}
              {renderRatingBar(stats.threeStars, stats.totalReviews, '⭐⭐⭐')}
              {renderRatingBar(stats.twoStars, stats.totalReviews, '⭐⭐')}
              {renderRatingBar(stats.oneStar, stats.totalReviews, '⭐')}
            </div>
          </GlassCard>
        </div>

        {/* Reviews List */}
        <GlassCard>
          <h2 className="text-2xl font-black text-israeli-blue mb-6">
            💬 כל הביקורות
          </h2>

          {reviews.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-30">📭</div>
              <p className="text-israeli-blue-light font-semibold">
                עדיין אין ביקורות
              </p>
              <p className="text-sm text-israeli-blue-light mt-2">
                ביקורות יופיעו כאן לאחר שלקוחות יסיימו אירועים וידרגו אותך
              </p>
            </div>
          )}

          <div className="space-y-4">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="p-5 bg-white/50 rounded-xl border border-israeli-blue/10 hover:bg-white/70 transition-all"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-black text-israeli-blue">
                        {review.users?.full_name}
                      </span>
                      <span className="text-xs text-israeli-blue-light font-semibold">
                        {getEventTypeLabel(review.events?.event_type)}
                      </span>
                    </div>
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-xs text-israeli-blue-light font-semibold">
                    {new Date(review.created_at).toLocaleDateString('he-IL')}
                  </span>
                </div>

                {review.review_text && (
                  <p className="text-israeli-blue-light font-semibold leading-relaxed">
                    {review.review_text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Tips */}
        {stats.averageRating < 4.5 && (
          <GlassCard className="mt-6">
            <h3 className="text-lg font-black text-israeli-blue mb-3">
              💡 טיפים לשיפור הדירוג
            </h3>
            <ul className="space-y-2 text-sm text-israeli-blue-light font-semibold">
              <li className="flex items-start gap-2">
                <span className="text-lg">✅</span>
                <span>תקשר עם לקוחות באופן קבוע לפני האירוע</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg">⏰</span>
                <span>הגע לאירועים בזמן - זה מאוד משפיע על הדירוג</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg">💬</span>
                <span>התאם את הטקס לאופי המשפחה והאירוע</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg">🎯</span>
                <span>בקש משוב מלקוחות להבין איך לשפר</span>
              </li>
            </ul>
          </GlassCard>
        )}
      </div>
    </Layout>
  )
}

