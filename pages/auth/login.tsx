import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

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
      router.push('/')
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
      <div className="max-w-md mx-auto px-4 py-12 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title text-3xl mb-3">🔐 התחברות</h1>
          <p className="hero-subtitle">
            ברוכים הבאים בחזרה! התחבר כדי להמשיך
          </p>
        </div>

        {/* Login Form */}
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Mail className="w-4 h-4" />
                כתובת אימייל
              </label>
              <input
                type="email"
                className="input-field"
                placeholder="example@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Lock className="w-4 h-4" />
                סיסמה
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-israeli-blue hover:text-israeli-blue-light"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-left">
              <Link
                href="/auth/forgot-password"
                className="text-sm text-israeli-blue-light font-bold hover:text-israeli-blue transition-colors"
              >
                שכחת סיסמה?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-israeli w-full"
              disabled={loading}
            >
              {loading ? '⏳ מתחבר...' : '🚀 התחבר'}
            </button>

            {/* Social Login */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-israeli-blue/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white/60 backdrop-blur-xl text-israeli-blue font-bold">
                  או התחבר עם
                </span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => toast('🔵 Google Login (בפיתוח)')}
                className="py-3 px-4 bg-white/50 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all flex items-center justify-center gap-2"
              >
                🔵 Google
              </button>
              <button
                type="button"
                onClick={() => toast('📘 Facebook Login (בפיתוח)')}
                className="py-3 px-4 bg-white/50 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all flex items-center justify-center gap-2"
              >
                📘 Facebook
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center pt-4">
              <p className="text-sm text-israeli-blue-light font-semibold">
                עדיין אין לך חשבון?{' '}
                <Link
                  href="/auth/register"
                  className="text-israeli-blue-light font-black hover:text-israeli-blue transition-colors underline"
                >
                  הירשם כאן
                </Link>
              </p>
            </div>
          </form>
        </GlassCard>

        {/* Demo Credentials */}
        <GlassCard className="mt-6 text-center">
          <p className="text-sm text-israeli-blue-light font-semibold">
            💡 <strong>טיפ:</strong> עדיין לא רשומים? לחצו על "הירשם כאן" למעלה
          </p>
        </GlassCard>
      </div>
    </Layout>
  )
}
