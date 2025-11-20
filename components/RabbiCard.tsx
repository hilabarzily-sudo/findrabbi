import React from 'react'
import Link from 'next/link'
import { Star, MapPin, Calendar, CheckCircle, Heart } from 'lucide-react'
import { motion } from 'framer-motion'

interface RabbiCardProps {
  rabbi: {
    id: string
    users: {
      full_name: string
    }
    denomination: string
    rating_avg: number
    reviews_count: number
    base_price: number
    verified_status: string
    event_types: string[]
  }
}

export default function RabbiCard({ rabbi }: RabbiCardProps) {
  const [isFavorite, setIsFavorite] = React.useState(false)

  const getDenominationLabel = (denomination: string) => {
    const labels: Record<string, string> = {
      orthodox: 'אורתודוקסי',
      conservative: 'קונסרבטיבי',
      reform: 'רפורמי',
      secular: 'חילוני'
    }
    return labels[denomination] || denomination
  }

  const getEventTypeLabel = (type: string) => {
    const types: Record<string, string> = {
      wedding: '💍 חתונה',
      brit: '👶 ברית',
      bar_bat_mitzvah: '🎂 בר/בת מצווה',
      engagement: '💕 אירוסין',
      memorial: '🕯️ אזכרה',
      shabbat_chatan: '🌅 שבת חתן'
    }
    return types[type] || type
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="relative group"
    >
      {/* Favorite Button */}
      <button
        onClick={() => setIsFavorite(!isFavorite)}
        className="absolute top-4 left-4 z-10 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-all shadow-lg"
      >
        <Heart
          className={`w-5 h-5 transition-all ${
            isFavorite
              ? 'fill-red-500 text-red-500'
              : 'text-gray-400'
          }`}
        />
      </button>

      {/* Card */}
      <Link href={`/rabbi/${rabbi.id}`}>
        <div className="glass-card p-6 hover:shadow-2xl transition-all cursor-pointer h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-black text-israeli-blue">
                  {rabbi.users?.full_name || 'רב'}
                </h3>
                {rabbi.verified_status === 'verified' && (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                )}
              </div>
              <span className="inline-block px-3 py-1 bg-israeli-blue/10 text-israeli-blue text-xs font-bold rounded-full">
                {getDenominationLabel(rabbi.denomination)}
              </span>
            </div>

            {/* Avatar */}
            <div className="w-16 h-16 bg-gradient-to-br from-israeli-blue to-israeli-blue-light rounded-full flex items-center justify-center text-white text-2xl font-black shadow-lg">
              {rabbi.users?.full_name?.[0] || '👨‍🦳'}
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-black text-israeli-blue">
                {rabbi.rating_avg?.toFixed(1) || '5.0'}
              </span>
            </div>
            <span className="text-sm text-israeli-blue-light font-semibold">
              ({rabbi.reviews_count || 0} ביקורות)
            </span>
          </div>

          {/* Event Types */}
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {rabbi.event_types?.slice(0, 3).map((type) => (
                <span
                  key={type}
                  className="text-xs bg-white/50 px-2 py-1 rounded-lg text-israeli-blue font-semibold"
                >
                  {getEventTypeLabel(type)}
                </span>
              ))}
              {rabbi.event_types?.length > 3 && (
                <span className="text-xs bg-white/50 px-2 py-1 rounded-lg text-israeli-blue font-semibold">
                  +{rabbi.event_types.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-israeli-blue/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-israeli-blue-light" />
              <span className="text-sm font-semibold text-israeli-blue-light">
                זמין
              </span>
            </div>
            {rabbi.base_price && (
              <div className="text-left">
                <div className="text-sm text-israeli-blue-light font-semibold">
                  החל מ-
                </div>
                <div className="text-xl font-black gradient-text-israeli">
                  ₪{rabbi.base_price.toLocaleString()}
                </div>
              </div>
            )}
          </div>

          {/* CTA */}
          <button className="btn-israeli w-full mt-4">
            📅 הזמן עכשיו
          </button>
        </div>
      </Link>
    </motion.div>
  )
}

