import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { MessageCircle, Send, Search, Paperclip, Smile, MoreVertical, ArrowRight, CheckCheck } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import EmptyState from '@/components/EmptyState'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

export default function MessagesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [conversations, setConversations] = useState<any[]>([])
  const [selectedConversation, setSelectedConversation] = useState<any>(null)
  const [messages, setMessages] = useState<any[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadConversations()
  }, [user])

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation.id)
    }
  }, [selectedConversation])

  const loadConversations = async () => {
    if (!user) return

    try {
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

      const mockConversations = (eventsData || []).map((event: any) => ({
        id: event.id,
        rabbiId: event.rabbi_id,
        rabbiName: event.rabbis?.users?.full_name || 'הרב',
        rabbiInitial: event.rabbis?.users?.full_name?.[0] || 'R',
        lastMessage: event.status === 'confirmed' 
          ? 'תודה! האירוע אושר בהצלחה.' 
          : 'הבקשה התקבלה, נחזור אליך בהקדם.',
        timestamp: event.updated_at,
        unread: event.status === 'requested',
        eventType: event.event_type,
        online: Math.random() > 0.5
      }))

      setConversations(mockConversations)
      if (mockConversations.length > 0 && !selectedConversation) {
        setSelectedConversation(mockConversations[0])
      }
    } catch (error) {
      console.error('Error loading messages:', error)
      toast.error('שגיאה בטעינת הודעות')
    } finally {
      setLoading(false)
    }
  }

  const loadMessages = (conversationId: string) => {
    // Mock messages for demo
    const mockMessages = [
      {
        id: '1',
        sender: 'rabbi',
        content: 'שלום! קיבלתי את הבקשה שלך לאירוע. אשמח לדבר על הפרטים.',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        read: true
      },
      {
        id: '2',
        sender: 'user',
        content: 'שלום רב! תודה רבה על התגובה המהירה. אשמח לדעת מה המחיר המשוער לחתונה עם 200 אורחים.',
        timestamp: new Date(Date.now() - 82800000).toISOString(),
        read: true
      },
      {
        id: '3',
        sender: 'rabbi',
        content: 'למספר כזה של אורחים, המחיר הוא 4,500 ש"ח. זה כולל את הטכס, הדרשה וההשתתפות בשמחה.',
        timestamp: new Date(Date.now() - 79200000).toISOString(),
        read: true
      },
      {
        id: '4',
        sender: 'user',
        content: 'מעולה! אנחנו מעוניינים להמשיך. מה הצעדים הבאים?',
        timestamp: new Date(Date.now() - 75600000).toISOString(),
        read: true
      },
      {
        id: '5',
        sender: 'rabbi',
        content: 'נפלא! אני אשלח לך חוזה לחתימה. לאחר מכן נקבע פגישה כדי לדון בכל הפרטים של הטכס.',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        read: true
      }
    ]
    setMessages(mockMessages)
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    const newMsg = {
      id: Date.now().toString(),
      sender: 'user',
      content: newMessage,
      timestamp: new Date().toISOString(),
      read: false
    }

    setMessages([...messages, newMsg])
    setNewMessage('')
    toast.success('💬 ההודעה נשלחה!')
  }

  const getEventTypeEmoji = (type: string) => {
    const emojis: any = {
      'חתונה': '💍',
      'ברית': '👶',
      'בר מצווה': '🎂',
      'בת מצווה': '🎉',
      'הכנסת ספר תורה': '📜',
      'אחר': '✨'
    }
    return emojis[type] || '🎉'
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    
    if (hours < 1) return 'עכשיו'
    if (hours < 24) return `לפני ${hours} שעות`
    if (hours < 48) return 'אתמול'
    return date.toLocaleDateString('he-IL', { day: 'numeric', month: 'short' })
  }

  const filteredConversations = conversations.filter(conv =>
    conv.rabbiName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-slate-600 font-bold text-lg">טוען הודעות...</p>
        </div>
      </Layout>
    )
  }

  if (conversations.length === 0) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 py-20">
          <EmptyState
            icon="💬"
            title="אין הודעות עדיין"
            description="כאשר תשלח בקשה לרב, ההודעות יופיעו כאן"
            actionText="חפש רבנים"
            actionLink="/search"
          />
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="h-[calc(100vh-80px)] flex flex-col relative z-10">
        <div className="max-w-7xl mx-auto w-full flex-1 px-4 py-6 flex flex-col">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-black gradient-text-israeli mb-2">
              💬 הודעות
            </h1>
            <p className="text-slate-600">
              {conversations.length} שיחות פעילות
            </p>
          </div>

          {/* Chat Layout */}
          <div className="flex-1 grid lg:grid-cols-3 gap-6 min-h-0">
            {/* Left Sidebar - Conversations List */}
            <div className="lg:col-span-1 flex flex-col min-h-0">
              <GlassCard className="flex-1 flex flex-col p-4 min-h-0">
                {/* Search */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="חפש שיחה..."
                      className="input-field w-full pr-12"
                    />
                  </div>
                </div>

                {/* Conversations List */}
                <div className="flex-1 overflow-y-auto space-y-2 min-h-0">
                  {filteredConversations.map((conversation) => (
                    <motion.div
                      key={conversation.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedConversation(conversation)}
                      className={`p-4 rounded-xl cursor-pointer transition-all ${
                        selectedConversation?.id === conversation.id
                          ? 'bg-israeli-blue text-white shadow-lg'
                          : 'bg-white/50 hover:bg-white/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Avatar */}
                        <div className="relative flex-shrink-0">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-lg ${
                            selectedConversation?.id === conversation.id
                              ? 'bg-white text-israeli-blue'
                              : 'bg-gradient-to-br from-israeli-blue to-blue-600 text-white'
                          }`}>
                            {conversation.rabbiInitial}
                          </div>
                          {conversation.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-black truncate ${
                              selectedConversation?.id === conversation.id ? 'text-white' : 'text-israeli-blue'
                            }`}>
                              {conversation.rabbiName}
                            </h3>
                            <span className={`text-xs ${
                              selectedConversation?.id === conversation.id ? 'text-white/80' : 'text-slate-500'
                            }`}>
                              {formatTime(conversation.timestamp)}
                            </span>
                          </div>
                          <p className={`text-sm truncate ${
                            selectedConversation?.id === conversation.id ? 'text-white/90' : 'text-slate-600'
                          }`}>
                            {getEventTypeEmoji(conversation.eventType)} {conversation.lastMessage}
                          </p>
                        </div>

                        {/* Unread Badge */}
                        {conversation.unread && selectedConversation?.id !== conversation.id && (
                          <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Right Side - Chat Window */}
            <div className="lg:col-span-2 flex flex-col min-h-0">
              <GlassCard className="flex-1 flex flex-col p-0 min-h-0">
                {selectedConversation ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-6 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-br from-israeli-blue to-blue-600 rounded-full flex items-center justify-center font-black text-white text-lg">
                            {selectedConversation.rabbiInitial}
                          </div>
                          {selectedConversation.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div>
                          <h2 className="text-xl font-black text-israeli-blue">
                            {selectedConversation.rabbiName}
                          </h2>
                          <p className="text-sm text-slate-600">
                            {selectedConversation.online ? (
                              <span className="text-green-600 font-semibold">● מחובר</span>
                            ) : (
                              'היה מחובר לפני שעה'
                            )}
                          </p>
                        </div>
                      </div>
                      <Link href={`/rabbi/${selectedConversation.rabbiId}`}>
                        <button className="px-4 py-2 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all text-sm">
                          צפה בפרופיל
                        </button>
                      </Link>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0">
                      <AnimatePresence>
                        {messages.map((message, index) => (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className={`flex ${message.sender === 'user' ? 'justify-start' : 'justify-end'}`}
                          >
                            <div className={`max-w-[70%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                              <div className={`px-6 py-4 rounded-2xl ${
                                message.sender === 'user'
                                  ? 'bg-israeli-blue text-white rounded-br-sm'
                                  : 'bg-white text-slate-700 rounded-bl-sm shadow-md'
                              }`}>
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                  {message.content}
                                </p>
                              </div>
                              <div className={`flex items-center gap-2 mt-1 px-2 ${
                                message.sender === 'user' ? 'justify-start' : 'justify-end'
                              }`}>
                                <span className="text-xs text-slate-500">
                                  {new Date(message.timestamp).toLocaleTimeString('he-IL', { 
                                    hour: '2-digit', 
                                    minute: '2-digit' 
                                  })}
                                </span>
                                {message.sender === 'user' && message.read && (
                                  <CheckCheck className="w-4 h-4 text-blue-500" />
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>

                      {/* Typing Indicator (placeholder) */}
                      {/* <div className="flex justify-end">
                        <div className="bg-white rounded-2xl px-6 py-4 shadow-md">
                          <div className="flex gap-1">
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div> */}
                    </div>

                    {/* Message Input */}
                    <form onSubmit={handleSendMessage} className="p-6 border-t border-slate-200 flex-shrink-0">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          className="p-3 text-slate-400 hover:text-israeli-blue hover:bg-blue-50 rounded-xl transition-all"
                          title="צרף קובץ"
                        >
                          <Paperclip className="w-5 h-5" />
                        </button>
                        
                        <div className="flex-1 relative">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="כתוב הודעה..."
                            className="input-field w-full pl-12"
                          />
                          <button
                            type="button"
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue transition-all"
                            title="הוסף אימוג'י"
                          >
                            <Smile className="w-5 h-5" />
                          </button>
                        </div>

                        <button
                          type="submit"
                          disabled={!newMessage.trim()}
                          className="btn-israeli px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <MessageCircle className="w-20 h-20 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-2xl font-black text-slate-400 mb-2">
                        בחר שיחה כדי להתחיל
                      </h3>
                      <p className="text-slate-500">
                        בחר אחת מהשיחות בצד שמאל
                      </p>
                    </div>
                  </div>
                )}
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
