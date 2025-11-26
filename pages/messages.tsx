import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { MessageCircle, Send } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

export default function MessagesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [conversations, setConversations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadMessages()
  }, [user])

  const loadMessages = async () => {
    if (!user) return

    try {
      // In a real app, you'd fetch actual messages
      // For now, we'll show mock data based on events
      const { data: eventsData, error } = await supabase
        .from('events')
        .select(`
          *,
          rabbis(
            id,
            users!inner(full_name, email)
          )
        `)
        .eq('customer_id', user.id)
        .order('updated_at', { ascending: false })

      if (error) throw error

      // Transform events to conversation format
      const mockConversations = (eventsData || []).map((event: any) => ({
        id: event.id,
        rabbiId: event.rabbi_id,
        rabbiName: event.rabbis?.users?.full_name || 'הרב',
        lastMessage: event.status === 'confirmed' 
          ? 'תודה! האירוע אושר בהצלחה.' 
          : 'הבקשה התקבלה, נחזור אליך בהקדם.',
        timestamp: event.updated_at,
        unread: event.status === 'requested',
        eventType: event.event_type
      }))

      setConversations(mockConversations)
    } catch (error) {
      console.error('Error loading messages:', error)
      toast.error('שגיאה בטעינת הודעות')
    } finally {
      setLoading(false)
    }
  }

  const getEventTypeEmoji = (type: string) => {
    const emojis: any = {
      'wedding': '💍',
      'brit': '👶',
      'bar_bat_mitzvah': '🎂',
      'engagement': '💕',
      'memorial': '🕯️',
      'shabbat_chatan': '🌅'
    }
    return emojis[type] || '🎉'
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title">💬 הודעות</h1>
          <p className="hero-subtitle">כל ההתכתבויות שלך עם רבנים במקום אחד</p>
        </div>

        {/* Messages List */}
        {loading ? (
          <div className="text-center py-20">
            <div className="spinner mx-auto mb-6"></div>
            <p className="text-israeli-blue-light font-bold text-lg">טוען הודעות...</p>
          </div>
        ) : conversations.length > 0 ? (
          <div className="space-y-4">
            {conversations.map((conversation) => (
              <GlassCard
                key={conversation.id}
                className="cursor-pointer hover:scale-[1.02] transition-transform"
                onClick={() => toast('💬 פתיחת צ׳אט (בפיתוח)')}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-israeli-blue/20 to-israeli-blue-light/20 backdrop-blur-xl rounded-2xl flex items-center justify-center text-3xl shadow-lg border border-white/30">
                    👨‍🦳
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-black text-israeli-blue">
                        {conversation.rabbiName}
                      </h3>
                      {conversation.unread && (
                        <span className="w-6 h-6 bg-gradient-to-br from-israeli-blue to-israeli-blue-light text-white rounded-full text-xs font-black flex items-center justify-center shadow-lg">
                          1
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-israeli-blue-light font-semibold mb-1">
                      {conversation.lastMessage}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-israeli-blue/60 font-semibold">
                        {getEventTypeEmoji(conversation.eventType)}
                        {' '}
                        {new Date(conversation.timestamp).toLocaleDateString('he-IL')}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        ) : (
          <GlassCard className="text-center py-20">
            <div className="text-8xl mb-6 opacity-30">💬</div>
            <h3 className="text-2xl font-black gradient-text-israeli mb-3">
              אין הודעות עדיין
            </h3>
            <p className="text-israeli-blue-light font-semibold mb-6">
              כל ההתכתבויות שלך יופיעו כאן
            </p>
            <Link href="/search">
              <button className="btn-israeli inline-block px-8">
                🔍 חפש רבנים
              </button>
            </Link>
          </GlassCard>
        )}
      </div>
    </Layout>
  )
}
