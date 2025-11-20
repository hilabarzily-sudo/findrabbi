import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, User, MapPin, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import Link from 'next/link'

interface RabbiAvailability {
  rabbi_id: string
  rabbi_name: string
  rabbi_city: string
  rabbi_rating: number
  date: string
  start_time: string
  end_time: string
  status: string
}

export default function CalendarPage() {
  const router = useRouter()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [availability, setAvailability] = useState<RabbiAvailability[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedRabbi, setSelectedRabbi] = useState<string>('all')
  const [rabbis, setRabbis] = useState<any[]>([])

  useEffect(() => {
    loadRabbis()
  }, [])

  useEffect(() => {
    if (selectedDate) {
      loadAvailability(selectedDate)
    }
  }, [selectedDate, selectedRabbi])

  const loadRabbis = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select(`
          id,
          users!inner(full_name)
        `)
        .eq('verified_status', 'verified')
        .order('users(full_name)')

      if (error) throw error
      setRabbis(data || [])
    } catch (error) {
      console.error('Error loading rabbis:', error)
    }
  }

  const loadAvailability = async (date: Date) => {
    setLoading(true)
    try {
      const dateStr = date.toISOString().split('T')[0]
      
      let query = supabase
        .from('availability')
        .select(`
          id,
          rabbi_id,
          date,
          start_time,
          end_time,
          status,
          rabbis!inner(
            id,
            users!inner(full_name),
            service_areas
          )
        `)
        .eq('date', dateStr)
        .eq('status', 'available')

      if (selectedRabbi !== 'all') {
        query = query.eq('rabbi_id', selectedRabbi)
      }

      const { data, error } = await query

      if (error) throw error

      // Transform data
      const transformed = (data || []).map((item: any) => ({
        rabbi_id: item.rabbi_id,
        rabbi_name: item.rabbis?.users?.full_name || 'Unknown',
        rabbi_city: item.rabbis?.service_areas?.cities?.[0] || 'N/A',
        rabbi_rating: item.rabbis?.rating_avg || 0,
        date: item.date,
        start_time: item.start_time,
        end_time: item.end_time,
        status: item.status
      }))

      setAvailability(transformed)
    } catch (error) {
      console.error('Error loading availability:', error)
      toast.error('שגיאה בטעינת זמינות')
    } finally {
      setLoading(false)
    }
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    
    return days
  }

  const monthNames = [
    'ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני',
    'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'
  ]

  const dayNames = ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const handleDateClick = (date: Date) => {
    setSelectedDate(date)
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date) => {
    return selectedDate && date.toDateString() === selectedDate.toDateString()
  }

  const days = getDaysInMonth(currentDate)

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title">📅 לוח זמינות רבנים</h1>
          <p className="hero-subtitle">
            בחר תאריך וראה אילו רבנים זמינים
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2">
            <GlassCard>
              {/* Month Navigation */}
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={handleNextMonth}
                  className="p-2 rounded-lg bg-israeli-blue/10 hover:bg-israeli-blue/20 text-israeli-blue transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                
                <h2 className="text-2xl font-black text-israeli-blue">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                
                <button
                  onClick={handlePrevMonth}
                  className="p-2 rounded-lg bg-israeli-blue/10 hover:bg-israeli-blue/20 text-israeli-blue transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              </div>

              {/* Day Names */}
              <div className="grid grid-cols-7 gap-2 mb-4">
                {dayNames.map((day, index) => (
                  <div
                    key={index}
                    className="text-center text-sm font-black text-israeli-blue-light py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-2">
                {days.map((day, index) => {
                  if (!day) {
                    return <div key={`empty-${index}`} className="aspect-square" />
                  }

                  const isPast = day < new Date(new Date().setHours(0, 0, 0, 0))
                  const todayClass = isToday(day) ? 'ring-2 ring-israeli-blue' : ''
                  const selectedClass = isSelected(day) ? 'bg-gradient-to-br from-israeli-blue to-israeli-blue-light text-white' : ''
                  const disabledClass = isPast ? 'opacity-40 cursor-not-allowed' : 'hover:bg-israeli-blue/10 cursor-pointer'

                  return (
                    <button
                      key={index}
                      onClick={() => !isPast && handleDateClick(day)}
                      disabled={isPast}
                      className={`
                        aspect-square rounded-xl flex items-center justify-center
                        text-sm font-bold transition-all
                        ${selectedClass || 'bg-white/50 text-israeli-blue'}
                        ${todayClass}
                        ${disabledClass}
                      `}
                    >
                      {day.getDate()}
                    </button>
                  )
                })}
              </div>

              {/* Legend */}
              <div className="mt-6 pt-6 border-t border-israeli-blue/10">
                <div className="flex flex-wrap gap-4 justify-center text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-gradient-to-br from-israeli-blue to-israeli-blue-light"></div>
                    <span className="font-semibold text-israeli-blue">תאריך נבחר</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded ring-2 ring-israeli-blue bg-white"></div>
                    <span className="font-semibold text-israeli-blue">היום</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-white/50 opacity-40"></div>
                    <span className="font-semibold text-israeli-blue">תאריך שעבר</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Availability Section */}
          <div className="lg:col-span-1">
            <GlassCard>
              <h3 className="text-xl font-black text-israeli-blue mb-4">
                🕐 זמינות
              </h3>

              {/* Rabbi Filter */}
              <div className="mb-4">
                <label className="input-label">סינון לפי רב</label>
                <select
                  className="input-field"
                  value={selectedRabbi}
                  onChange={(e) => setSelectedRabbi(e.target.value)}
                >
                  <option value="all">כל הרבנים</option>
                  {rabbis.map((rabbi) => (
                    <option key={rabbi.id} value={rabbi.id}>
                      {rabbi.users?.full_name}
                    </option>
                  ))}
                </select>
              </div>

              {!selectedDate && (
                <div className="text-center py-8">
                  <CalendarIcon className="w-16 h-16 mx-auto mb-4 text-israeli-blue/30" />
                  <p className="text-israeli-blue-light font-semibold">
                    בחר תאריך כדי לראות זמינות
                  </p>
                </div>
              )}

              {selectedDate && loading && (
                <div className="text-center py-8">
                  <div className="spinner mx-auto mb-4"></div>
                  <p className="text-israeli-blue-light font-semibold">
                    טוען זמינות...
                  </p>
                </div>
              )}

              {selectedDate && !loading && availability.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-israeli-blue-light font-semibold mb-2">
                    😔 אין רבנים זמינים בתאריך זה
                  </p>
                  <p className="text-sm text-israeli-blue/70 font-medium">
                    נסה תאריך אחר או צור קשר עם רב ישירות
                  </p>
                </div>
              )}

              {selectedDate && !loading && availability.length > 0 && (
                <div className="space-y-3">
                  <div className="text-sm font-bold text-israeli-blue mb-3">
                    📅 {selectedDate.toLocaleDateString('he-IL')}
                  </div>
                  
                  {availability.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 bg-white/50 rounded-xl hover:bg-white/70 transition-all cursor-pointer border border-israeli-blue/10"
                      onClick={() => router.push(`/rabbi/${item.rabbi_id}`)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-israeli-blue" />
                          <span className="font-black text-israeli-blue">
                            {item.rabbi_name}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-bold text-israeli-blue">
                            {item.rabbi_rating.toFixed(1)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-israeli-blue-light font-semibold mb-2">
                        <MapPin className="w-3 h-3" />
                        {item.rabbi_city}
                      </div>
                      
                      <div className="text-sm font-bold text-israeli-blue bg-israeli-blue/5 px-3 py-2 rounded-lg">
                        🕐 {item.start_time} - {item.end_time}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="mt-4">
              <h4 className="text-lg font-black text-israeli-blue mb-3">
                🚀 פעולות מהירות
              </h4>
              <div className="space-y-2">
                <Link
                  href="/search"
                  className="block w-full px-4 py-3 bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white rounded-xl font-black text-center hover:shadow-xl transition-all"
                >
                  🔍 חיפוש רבנים
                </Link>
                <Link
                  href="/dashboard"
                  className="block w-full px-4 py-3 bg-white/50 text-israeli-blue rounded-xl font-black text-center hover:bg-white/70 transition-all"
                >
                  📊 הדשבורד שלי
                </Link>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Info Section */}
        <GlassCard className="mt-6">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">📅</div>
              <h3 className="font-black text-israeli-blue mb-2">זמינות בזמן אמת</h3>
              <p className="text-sm text-israeli-blue-light font-semibold">
                לוח השנה מעודכן בזמן אמת לפי זמינות הרבנים
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">⚡</div>
              <h3 className="font-black text-israeli-blue mb-2">הזמנה מהירה</h3>
              <p className="text-sm text-israeli-blue-light font-semibold">
                לחץ על רב זמין להזמנה מיידית
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔔</div>
              <h3 className="font-black text-israeli-blue mb-2">התראות</h3>
              <p className="text-sm text-israeli-blue-light font-semibold">
                קבל התראה כשרב מועדף משחרר תאריך
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </Layout>
  )
}

