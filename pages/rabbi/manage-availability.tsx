import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import { Calendar, Plus, Trash2, Edit, Save, X } from 'lucide-react'
import toast from 'react-hot-toast'

interface AvailabilitySlot {
  id?: string
  date: string
  start_time: string
  end_time: string
  status: 'available' | 'booked' | 'blocked'
  notes?: string
}

export default function ManageAvailabilityPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [rabbiId, setRabbiId] = useState<string | null>(null)
  const [slots, setSlots] = useState<AvailabilitySlot[]>([])
  const [loading, setLoading] = useState(true)
  const [editingSlot, setEditingSlot] = useState<AvailabilitySlot | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)

  const [newSlot, setNewSlot] = useState<AvailabilitySlot>({
    date: '',
    start_time: '09:00',
    end_time: '17:00',
    status: 'available',
    notes: ''
  })

  useEffect(() => {
    if (user) {
      loadRabbiProfile()
    }
  }, [user])

  useEffect(() => {
    if (rabbiId) {
      loadAvailability()
    }
  }, [rabbiId])

  const loadRabbiProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('rabbis')
        .select('id')
        .eq('user_id', user?.id)
        .single()

      if (error) throw error
      setRabbiId(data.id)
    } catch (error) {
      console.error('Error loading rabbi profile:', error)
      toast.error('שגיאה בטעינת פרופיל')
    }
  }

  const loadAvailability = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('availability')
        .select('*')
        .eq('rabbi_id', rabbiId)
        .gte('date', new Date().toISOString().split('T')[0])
        .order('date', { ascending: true })
        .order('start_time', { ascending: true })

      if (error) throw error
      setSlots(data || [])
    } catch (error) {
      console.error('Error loading availability:', error)
      toast.error('שגיאה בטעינת זמינות')
    } finally {
      setLoading(false)
    }
  }

  const handleAddSlot = async () => {
    if (!rabbiId || !newSlot.date || !newSlot.start_time || !newSlot.end_time) {
      toast.error('נא למלא את כל השדות')
      return
    }

    try {
      const { error } = await supabase
        .from('availability')
        .insert({
          rabbi_id: rabbiId,
          date: newSlot.date,
          start_time: newSlot.start_time,
          end_time: newSlot.end_time,
          status: newSlot.status,
          notes: newSlot.notes
        })

      if (error) throw error

      toast.success('✅ זמינות נוספה בהצלחה!')
      setShowAddForm(false)
      setNewSlot({
        date: '',
        start_time: '09:00',
        end_time: '17:00',
        status: 'available',
        notes: ''
      })
      loadAvailability()
    } catch (error: any) {
      console.error('Error adding availability:', error)
      toast.error('❌ שגיאה בהוספת זמינות: ' + error.message)
    }
  }

  const handleUpdateSlot = async (slot: AvailabilitySlot) => {
    if (!slot.id) return

    try {
      const { error } = await supabase
        .from('availability')
        .update({
          date: slot.date,
          start_time: slot.start_time,
          end_time: slot.end_time,
          status: slot.status,
          notes: slot.notes
        })
        .eq('id', slot.id)

      if (error) throw error

      toast.success('✅ זמינות עודכנה בהצלחה!')
      setEditingSlot(null)
      loadAvailability()
    } catch (error: any) {
      console.error('Error updating availability:', error)
      toast.error('❌ שגיאה בעדכון זמינות')
    }
  }

  const handleDeleteSlot = async (slotId: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק זמינות זו?')) return

    try {
      const { error } = await supabase
        .from('availability')
        .delete()
        .eq('id', slotId)

      if (error) throw error

      toast.success('✅ זמינות נמחקה בהצלחה!')
      loadAvailability()
    } catch (error) {
      console.error('Error deleting availability:', error)
      toast.error('❌ שגיאה במחיקת זמינות')
    }
  }

  if (!user || loading) {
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
          <h1 className="hero-title">📅 ניהול זמינות</h1>
          <p className="hero-subtitle">
            עדכן את הזמינות שלך ללקוחות
          </p>
        </div>

        {/* Add Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-israeli"
          >
            <Plus className="w-5 h-5 inline-block ml-2" />
            הוסף זמינות חדשה
          </button>
        </div>

        {/* Add Form */}
        {showAddForm && (
          <GlassCard className="mb-6">
            <h3 className="text-xl font-black text-israeli-blue mb-4">
              ➕ זמינות חדשה
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="input-label">תאריך *</label>
                <input
                  type="date"
                  className="input-field"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="input-label">סטטוס</label>
                <select
                  className="input-field"
                  value={newSlot.status}
                  onChange={(e) => setNewSlot({ ...newSlot, status: e.target.value as any })}
                >
                  <option value="available">זמין</option>
                  <option value="blocked">חסום</option>
                </select>
              </div>

              <div>
                <label className="input-label">שעת התחלה *</label>
                <input
                  type="time"
                  className="input-field"
                  value={newSlot.start_time}
                  onChange={(e) => setNewSlot({ ...newSlot, start_time: e.target.value })}
                />
              </div>

              <div>
                <label className="input-label">שעת סיום *</label>
                <input
                  type="time"
                  className="input-field"
                  value={newSlot.end_time}
                  onChange={(e) => setNewSlot({ ...newSlot, end_time: e.target.value })}
                />
              </div>

              <div className="md:col-span-2">
                <label className="input-label">הערות (אופציונלי)</label>
                <textarea
                  className="input-field"
                  rows={2}
                  placeholder="הערות פנימיות..."
                  value={newSlot.notes}
                  onChange={(e) => setNewSlot({ ...newSlot, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleAddSlot}
                className="btn-israeli"
              >
                <Save className="w-4 h-4 inline-block ml-2" />
                שמור
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="px-6 py-3 bg-white/50 text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all"
              >
                <X className="w-4 h-4 inline-block ml-2" />
                ביטול
              </button>
            </div>
          </GlassCard>
        )}

        {/* Availability List */}
        <GlassCard>
          <h3 className="text-xl font-black text-israeli-blue mb-4">
            📋 הזמינות שלך
          </h3>

          {slots.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 mx-auto mb-4 text-israeli-blue/30" />
              <p className="text-israeli-blue-light font-semibold mb-2">
                אין זמינות מוגדרת
              </p>
              <p className="text-sm text-israeli-blue/70 font-medium">
                לחץ על "הוסף זמינות חדשה" כדי להתחיל
              </p>
            </div>
          )}

          {slots.length > 0 && (
            <div className="space-y-3">
              {slots.map((slot) => (
                <div
                  key={slot.id}
                  className="p-4 bg-white/50 rounded-xl border border-israeli-blue/10"
                >
                  {editingSlot?.id === slot.id ? (
                    // Edit Mode
                    <div className="space-y-3">
                      <div className="grid md:grid-cols-3 gap-3">
                        <div>
                          <label className="text-xs font-bold text-israeli-blue">תאריך</label>
                          <input
                            type="date"
                            className="input-field text-sm"
                            value={editingSlot.date}
                            onChange={(e) => setEditingSlot({ ...editingSlot, date: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-israeli-blue">התחלה</label>
                          <input
                            type="time"
                            className="input-field text-sm"
                            value={editingSlot.start_time}
                            onChange={(e) => setEditingSlot({ ...editingSlot, start_time: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="text-xs font-bold text-israeli-blue">סיום</label>
                          <input
                            type="time"
                            className="input-field text-sm"
                            value={editingSlot.end_time}
                            onChange={(e) => setEditingSlot({ ...editingSlot, end_time: e.target.value })}
                          />
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateSlot(editingSlot)}
                          className="px-4 py-2 bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white rounded-lg font-black text-sm"
                        >
                          <Save className="w-4 h-4 inline-block ml-1" />
                          שמור
                        </button>
                        <button
                          onClick={() => setEditingSlot(null)}
                          className="px-4 py-2 bg-white/50 text-israeli-blue rounded-lg font-black text-sm"
                        >
                          <X className="w-4 h-4 inline-block ml-1" />
                          ביטול
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-black text-israeli-blue">
                            📅 {new Date(slot.date + 'T00:00:00').toLocaleDateString('he-IL')}
                          </span>
                          <span className={`
                            px-3 py-1 rounded-full text-xs font-black
                            ${slot.status === 'available' ? 'bg-green-100 text-green-700' : ''}
                            ${slot.status === 'booked' ? 'bg-blue-100 text-blue-700' : ''}
                            ${slot.status === 'blocked' ? 'bg-red-100 text-red-700' : ''}
                          `}>
                            {slot.status === 'available' && '✅ זמין'}
                            {slot.status === 'booked' && '📅 מוזמן'}
                            {slot.status === 'blocked' && '🚫 חסום'}
                          </span>
                        </div>
                        <div className="text-sm font-bold text-israeli-blue-light">
                          🕐 {slot.start_time} - {slot.end_time}
                        </div>
                        {slot.notes && (
                          <div className="text-sm text-israeli-blue/70 font-medium mt-1">
                            📝 {slot.notes}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingSlot(slot)}
                          className="p-2 rounded-lg bg-israeli-blue/10 hover:bg-israeli-blue/20 text-israeli-blue transition-colors"
                          title="ערוך"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => slot.id && handleDeleteSlot(slot.id)}
                          className="p-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition-colors"
                          title="מחק"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        {/* Tips */}
        <GlassCard className="mt-6">
          <h3 className="text-lg font-black text-israeli-blue mb-3">
            💡 טיפים לניהול זמינות
          </h3>
          <ul className="space-y-2 text-sm text-israeli-blue-light font-semibold">
            <li className="flex items-start gap-2">
              <span className="text-lg">✅</span>
              <span>עדכן את הזמינות שלך באופן שוטף כדי למקסם הזמנות</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">📅</span>
              <span>הוסף זמינות לפחות שבועיים מראש</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">🔔</span>
              <span>תקבל התראה כאשר לקוח מבקש הזמנה</span>
            </li>
          </ul>
        </GlassCard>
      </div>
    </Layout>
  )
}

