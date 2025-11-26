import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus, CheckCircle } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const router = useRouter()
  const { signIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      toast.error('⚠️ נא למלא את כל השדות')
      return
    }

    setLoading(true)

    try {
      await signIn(formData.email, formData.password)
      toast.success('✅ התחברת בהצלחה!')
      setTimeout(() => {
        router.push('/')
      }, 500)
    } catch (error: any) {
      console.error('Login error:', error)
      if (error.message?.includes('Invalid login credentials')) {
        toast.error('❌ שם משתמש או סיסמה שגויים')
      } else {
        toast.error('❌ שגיאה בהתחברות. אנא נסה שוב.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Side - Welcome Message */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block"
            >
              <div className="pr-12">
                <h1 className="text-5xl font-black gradient-text-israeli mb-6">
                  ברוכים הבאים בחזרה! 🎉
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed mb-8">
                  התחבר כדי להמשיך לנהל את האירועים שלך, לחפש רבנים ולתקשר איתם
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-israeli-blue" />
                    </div>
                    <div>
                      <h3 className="font-black text-israeli-blue mb-1">גישה מלאה</h3>
                      <p className="text-slate-600 text-sm">
                        צפה בכל הרבנים, שמור מועדפים ונהל הזמנות
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-black text-green-700 mb-1">תקשורת מהירה</h3>
                      <p className="text-slate-600 text-sm">
                        שלח הודעות ישירות לרבנים וקבל מענה מהיר
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 bg-white/70 backdrop-blur-sm p-6 rounded-2xl">
                    <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-black text-purple-700 mb-1">ניהול חכם</h3>
                      <p className="text-slate-600 text-sm">
                        עקוב אחרי כל ההזמנות שלך במקום אחד
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Login Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <GlassCard className="p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-israeli-blue to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
                    <LogIn className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-israeli-blue mb-2">
                    התחברות
                  </h2>
                  <p className="text-slate-600">
                    הזן את הפרטים שלך כדי להתחבר
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email */}
                  <div>
                    <label className="block text-slate-700 font-bold mb-2">
                      <Mail className="inline-block w-4 h-4 ml-1" />
                      כתובת מייל
                    </label>
                    <input
                      type="email"
                      className="input-field w-full"
                      placeholder="example@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-slate-700 font-bold mb-2">
                      <Lock className="inline-block w-4 h-4 ml-1" />
                      סיסמה
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="input-field w-full pl-12"
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Forgot Password */}
                  <div className="text-left">
                    <Link href="/auth/forgot-password">
                      <span className="text-sm text-israeli-blue hover:underline font-semibold cursor-pointer">
                        שכחת סיסמה?
                      </span>
                    </Link>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-israeli w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="spinner inline-block w-5 h-5 ml-2"></div>
                        מתחבר...
                      </>
                    ) : (
                      <>
                        <LogIn className="inline-block w-5 h-5 ml-2" />
                        התחבר
                      </>
                    )}
                  </button>

                  {/* Divider */}
                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-4 bg-white text-slate-500 font-semibold">
                        או
                      </span>
                    </div>
                  </div>

                  {/* Register Link */}
                  <div className="text-center">
                    <p className="text-slate-600 mb-4">
                      עדיין אין לך חשבון?
                    </p>
                    <Link href="/auth/register">
                      <button
                        type="button"
                        className="w-full py-4 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5 transition-all"
                      >
                        <UserPlus className="inline-block w-5 h-5 ml-2" />
                        הרשם עכשיו
                      </button>
                    </Link>
                  </div>
                </form>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
