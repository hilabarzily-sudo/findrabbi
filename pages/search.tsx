import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { Filter, MapPin, Star, CheckCircle, Calendar, ArrowUpDown, Heart, TrendingUp, Award } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import EmptyState from '@/components/EmptyState'
import FloatingCTA from '@/components/FloatingCTA'
import Tooltip from '@/components/Tooltip'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function SearchPage() {
  const router = useRouter()
  const [rabbis, setRabbis] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    denomination: '',
    languages: '',
    minRating: '',
    maxPrice: '',
    eventType: router.query.type as string || ''
  })
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'experience'>('rating')

  useEffect(() => {
    loadRabbis()
  }, [router.query, sortBy])

  const loadRabbis = async () => {
    setLoading(true)
    try {
      let query = supabase
        .from('rabbis')
        .select(`
          *,
          users!inner(full_name, email)
        `)
        .eq('verified_status', 'verified')

      // Apply filters from URL params
      if (router.query.denomination) {
        query = query.eq('denomination', router.query.denomination)
      }

      // Apply additional filters
      if (filters.denomination) {
        query = query.eq('denomination', filters.denomination)
      }

      if (filters.minRating) {
        query = query.gte('rating_avg', parseFloat(filters.minRating))
      }

      // Sorting
      if (sortBy === 'rating') {
        query = query.order('rating_avg', { ascending: false })
      } else if (sortBy === 'price') {
        query = query.order('base_price', { ascending: true })
      } else if (sortBy === 'experience') {
        query = query.order('experience_years', { ascending: false })
      }

      const { data, error } = await query

      if (error) throw error

      setRabbis(data || [])
      
      if (data && data.length > 0) {
        toast.success(`✓ נמצאו ${data.length} רבנים מתאימים`)
      }
    } catch (error) {
      console.error('Error loading rabbis:', error)
      toast.error('שגיאה בטעינת נתונים')
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    setShowFilters(false)
    loadRabbis()
    toast.success('✓ הסינון הוחל בהצלחה')
  }

  const clearFilters = () => {
    setFilters({ denomination: '', languages: '', minRating: '', maxPrice: '', eventType: '' })
    setShowFilters(false)
    loadRabbis()
    toast.success('✓ הסינונים נוקו')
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

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-black gradient-text-israeli mb-2">
                {loading ? 'מחפש רבנים...' : `✨ ${rabbis.length} רבנים זמינים`}
              </h1>
              {filters.eventType && (
                <p className="text-lg text-slate-600 font-semibold">
                  {getEventTypeLabel(filters.eventType)}
                </p>
              )}
            </div>
            
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`
                  flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all flex-1 md:flex-initial
                  ${showFilters 
                    ? 'bg-gradient-to-r from-israeli-blue to-blue-500 text-white shadow-lg' 
                    : 'bg-white/80 text-israeli-blue border-2 border-israeli-blue/20 hover:bg-white'
                  }
                `}
              >
                <Filter className="w-5 h-5" />
                <span>סינון</span>
              </button>

              <div className="relative flex-1 md:flex-initial">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full md:w-auto px-6 py-3 bg-white/80 border-2 border-israeli-blue/20 text-israeli-blue font-bold rounded-xl appearance-none cursor-pointer hover:bg-white transition-all"
                >
                  <option value="rating">⭐ דירוג</option>
                  <option value="price">💰 מחיר</option>
                  <option value="experience">🎓 ניסיון</option>
                </select>
                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-israeli-blue pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active Filters Pills */}
          {(filters.denomination || filters.languages || filters.minRating || filters.eventType) && (
            <div className="flex flex-wrap gap-2">
              {filters.denomination && (
                <span className="px-4 py-2 bg-blue-100 text-israeli-blue rounded-full text-sm font-bold flex items-center gap-2">
                  {filters.denomination}
                  <button onClick={() => setFilters({ ...filters, denomination: '' })} className="hover:text-red-600">✕</button>
                </span>
              )}
              {filters.languages && (
                <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-bold flex items-center gap-2">
                  {filters.languages}
                  <button onClick={() => setFilters({ ...filters, languages: '' })} className="hover:text-red-600">✕</button>
                </span>
              )}
              {filters.minRating && (
                <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-bold flex items-center gap-2">
                  {filters.minRating}+ ⭐
                  <button onClick={() => setFilters({ ...filters, minRating: '' })} className="hover:text-red-600">✕</button>
                </span>
              )}
              {filters.eventType && (
                <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-bold flex items-center gap-2">
                  {getEventTypeLabel(filters.eventType)}
                  <button onClick={() => setFilters({ ...filters, eventType: '' })} className="hover:text-red-600">✕</button>
                </span>
              )}
              <button onClick={clearFilters} className="px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-bold hover:bg-red-200">
                נקה הכל
              </button>
            </div>
          )}
        </div>

        {/* Enhanced Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <GlassCard className="mb-6 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-israeli-blue flex items-center gap-2">
                  <Filter className="w-6 h-6" />
                  סינון מתקדם
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-slate-400 hover:text-slate-600 text-2xl"
                >
                  ✕
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {/* Event Type */}
                <div>
                  <label className="input-label flex items-center gap-2">
                    🎉 סוג אירוע
                  </label>
                  <select
                    className="input-field"
                    value={filters.eventType}
                    onChange={(e) => setFilters({ ...filters, eventType: e.target.value })}
                  >
                    <option value="">כל הסוגים</option>
                    <option value="wedding">💍 חתונה</option>
                    <option value="brit">👶 ברית מילה</option>
                    <option value="bar_bat_mitzvah">🎂 בר/בת מצווה</option>
                    <option value="engagement">💕 אירוסין</option>
                    <option value="memorial">🕯️ אזכרה</option>
                    <option value="shabbat_chatan">🌅 שבת חתן</option>
                  </select>
                </div>

                {/* Denomination Filter */}
                <div>
                  <label className="input-label flex items-center gap-2">
                    🕎 זרם דתי
                  </label>
                  <select
                    className="input-field"
                    value={filters.denomination}
                    onChange={(e) => setFilters({ ...filters, denomination: e.target.value })}
                  >
                    <option value="">הכל</option>
                    <option value="orthodox">אורתודוכסי</option>
                    <option value="conservative">קונסרבטיבי</option>
                    <option value="reform">רפורמי</option>
                    <option value="haredi">חרדי</option>
                    <option value="sephardic">ספרדי</option>
                  </select>
                </div>

                {/* Languages Filter */}
                <div>
                  <label className="input-label flex items-center gap-2">
                    🗣️ שפות
                  </label>
                  <select
                    className="input-field"
                    value={filters.languages}
                    onChange={(e) => setFilters({ ...filters, languages: e.target.value })}
                  >
                    <option value="">הכל</option>
                    <option value="hebrew">עברית</option>
                    <option value="english">אנגלית</option>
                    <option value="russian">רוסית</option>
                    <option value="french">צרפתית</option>
                  </select>
                </div>

                {/* Min Rating Filter */}
                <div>
                  <label className="input-label flex items-center gap-2">
                    ⭐ דירוג מינימלי
                  </label>
                  <select
                    className="input-field"
                    value={filters.minRating}
                    onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                  >
                    <option value="">הכל</option>
                    <option value="4.5">4.5+ ⭐⭐⭐⭐⭐</option>
                    <option value="4.0">4.0+ ⭐⭐⭐⭐</option>
                    <option value="3.5">3.5+ ⭐⭐⭐</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={applyFilters}
                  className="btn-israeli flex-1"
                >
                  <CheckCircle className="inline-block w-5 h-5 ml-2" />
                  החל סינון
                </button>
                <button
                  onClick={clearFilters}
                  className="px-8 py-3 bg-white/80 text-israeli-blue rounded-xl font-bold hover:bg-white transition-all border-2 border-israeli-blue/20"
                >
                  נקה הכל
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-20">
            <div className="spinner mx-auto mb-6"></div>
            <p className="text-slate-600 font-bold text-lg">
              מחפש רבנים מתאימים עבורך...
            </p>
            <p className="text-slate-500 mt-2">
              רק עוד רגע...
            </p>
          </div>
        )}

        {/* Enhanced Rabbi Cards */}
        {!loading && rabbis.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rabbis.map((rabbi, index) => (
              <motion.div
                key={rabbi.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <GlassCard className="h-full flex flex-col hover:shadow-2xl transition-all group cursor-pointer">
                  <Link href={`/rabbi/${rabbi.id}`} className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-16 h-16 bg-gradient-to-br from-israeli-blue to-blue-400 rounded-xl flex items-center justify-center text-3xl shadow-lg flex-shrink-0">
                          {rabbi.users?.full_name?.[0] || '👨‍🦳'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-black text-israeli-blue truncate group-hover:text-blue-600 transition-colors">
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
                      
                      {/* Verified Badge */}
                      {rabbi.verified_status === 'verified' && (
                        <Tooltip content="רב מאומת">
                          <div className="bg-green-100 text-green-700 p-2 rounded-lg">
                            <CheckCircle className="w-4 h-4" />
                          </div>
                        </Tooltip>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {rabbi.denomination && (
                        <span className="px-3 py-1 bg-blue-50 text-israeli-blue text-xs font-bold rounded-lg">
                          🕎 {rabbi.denomination === 'orthodox' && 'אורתודוכסי'}
                          {rabbi.denomination === 'conservative' && 'קונסרבטיבי'}
                          {rabbi.denomination === 'reform' && 'רפורמי'}
                          {rabbi.denomination === 'haredi' && 'חרדי'}
                          {rabbi.denomination === 'sephardic' && 'ספרדי'}
                        </span>
                      )}
                      {rabbi.experience_years && (
                        <span className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg">
                          📚 {rabbi.experience_years} שנים
                        </span>
                      )}
                      <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-lg">
                        ✅ זמין
                      </span>
                    </div>

                    {/* Description */}
                    {rabbi.about && (
                      <p className="text-sm text-slate-600 mb-4 line-clamp-2 flex-1">
                        {rabbi.about}
                      </p>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 mt-auto">
                      <div>
                        <div className="text-xs text-slate-500 mb-1">מחיר התחלתי</div>
                        <div className="text-2xl font-black gradient-text-israeli">
                          ₪{rabbi.base_price?.toLocaleString() || '2,500'}
                        </div>
                      </div>
                      <button className="px-6 py-2 bg-gradient-to-r from-israeli-blue to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all group-hover:scale-105">
                        צפה בפרופיל
                      </button>
                    </div>
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        )}

        {/* Enhanced Empty State */}
        {!loading && rabbis.length === 0 && (
          <EmptyState
            icon="🔍"
            title="לא נמצאו רבנים"
            description="נסה לשנות את פרמטרי החיפוש או לנקות את הסינונים. אנחנו מוסיפים רבנים חדשים כל הזמן!"
            actionText="חזור לדף הבית"
            actionLink="/"
          />
        )}

        {/* Floating CTA */}
        <FloatingCTA type="search" show={rabbis.length > 0} />
      </div>
    </Layout>
  )
}
