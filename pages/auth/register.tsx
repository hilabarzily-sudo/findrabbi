import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/AuthContext'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { Mail, Lock, User, Phone, Eye, EyeOff, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

export default function RegisterPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const userType = (router.query.type as string) || 'customer'
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    phone: '',
    user_type: userType,
    // Rabbi specific fields
    denomination: 'orthodox',
    experience_years: 5,
    ordination_year: new Date().getFullYear() - 5,
    about: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('❌ הסיסמאות לא תואמות')
      return
    }

    if (formData.password.length < 6) {
      toast.error('❌ הסיסמה חייבת להכיל לפחות 6 תווים')
      return
    }

    setSubmitting(true)

    try {
      await signUp(formData.email, formData.password, formData)
      toast.success('✅ נרשמת בהצלחה!')
      router.push('/')
    } catch (error) {
      console.error('Registration error:', error)
      toast.error('❌ שגיאה בהרשמה. אנא נסה שוב.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Layout>
      <div className="max-w-2xl mx-auto px-4 py-12 relative z-10">
        {/* Hero Section */}
        <div className="hero-section mb-8 text-center">
          <h1 className="hero-title text-3xl mb-3">📝 הרשמה</h1>
          <p className="hero-subtitle">
            הצטרף אלינו והתחל למצוא רבנים לאירועים שלך
          </p>
        </div>

        {/* User Type Selector */}
        <div className="flex gap-4 mb-6">
          <Link
            href="/auth/register?type=customer"
            className={`flex-1 py-4 rounded-xl font-black text-center transition-all ${
              userType === 'customer'
                ? 'bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white shadow-xl'
                : 'bg-white/50 backdrop-blur-xl text-israeli-blue hover:bg-white/70'
            }`}
          >
            👤 לקוח
          </Link>
          <Link
            href="/auth/register?type=rabbi"
            className={`flex-1 py-4 rounded-xl font-black text-center transition-all ${
              userType === 'rabbi'
                ? 'bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white shadow-xl'
                : 'bg-white/50 backdrop-blur-xl text-israeli-blue hover:bg-white/70'
            }`}
          >
            👨‍🦳 רב
          </Link>
        </div>

        {/* Registration Form */}
        <GlassCard>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label className="input-label flex items-center gap-2">
                <User className="w-4 h-4" />
                שם מלא *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="שם פרטי ומשפחה"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Mail className="w-4 h-4" />
                כתובת אימייל *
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

            {/* Phone */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Phone className="w-4 h-4" />
                טלפון *
              </label>
              <input
                type="tel"
                className="input-field"
                placeholder="05X-XXXXXXX"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Lock className="w-4 h-4" />
                סיסמה *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="לפחות 6 תווים"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={6}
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

            {/* Confirm Password */}
            <div>
              <label className="input-label flex items-center gap-2">
                <Lock className="w-4 h-4" />
                אימות סיסמה *
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  className="input-field"
                  placeholder="הזן שוב את הסיסמה"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-israeli-blue hover:text-israeli-blue-light"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Rabbi Specific Fields */}
            {userType === 'rabbi' && (
              <>
                <div className="pt-4 border-t border-israeli-blue/10">
                  <h3 className="text-lg font-black text-israeli-blue mb-4">
                    👨‍🦳 פרטי רב
                  </h3>

                  {/* Denomination */}
                  <div className="mb-4">
                    <label className="input-label">זרם דתי *</label>
                    <select
                      className="input-field"
                      value={formData.denomination}
                      onChange={(e) => setFormData({ ...formData, denomination: e.target.value })}
                      required
                    >
                      <option value="orthodox">אורתודוכסי</option>
                      <option value="conservative">קונסרבטיבי</option>
                      <option value="reform">רפורמי</option>
                      <option value="haredi">חרדי</option>
                      <option value="sephardic">ספרדי</option>
                    </select>
                  </div>

                  {/* Experience Years */}
                  <div className="mb-4">
                    <label className="input-label flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      שנות ניסיון *
                    </label>
                    <input
                      type="number"
                      className="input-field"
                      placeholder="כמה שנים של ניסיון?"
                      value={formData.experience_years}
                      onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 0 })}
                      min="0"
                      max="70"
                      required
                    />
                  </div>

                  {/* Ordination Year */}
                  <div className="mb-4">
                    <label className="input-label">שנת סמיכה *</label>
                    <input
                      type="number"
                      className="input-field"
                      placeholder="באיזו שנה קיבלת סמיכה?"
                      value={formData.ordination_year}
                      onChange={(e) => setFormData({ ...formData, ordination_year: parseInt(e.target.value) || new Date().getFullYear() })}
                      min="1950"
                      max={new Date().getFullYear()}
                      required
                    />
                  </div>

                  {/* About */}
                  <div>
                    <label className="input-label">אודות (אופציונלי)</label>
                    <textarea
                      className="input-field"
                      rows={4}
                      placeholder="ספר על עצמך, ההתמחויות שלך, והגישה שלך..."
                      value={formData.about}
                      onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-israeli w-full mt-6"
              disabled={submitting}
            >
              {submitting ? '⏳ נרשם...' : '🚀 הירשם עכשיו'}
            </button>

            {/* Login Link */}
            <div className="text-center pt-4">
              <p className="text-sm text-israeli-blue-light font-semibold">
                כבר יש לך חשבון?{' '}
                <Link
                  href="/auth/login"
                  className="text-israeli-blue-light font-black hover:text-israeli-blue transition-colors underline"
                >
                  התחבר כאן
                </Link>
              </p>
            </div>
          </form>
        </GlassCard>

        {/* Info Card */}
        <GlassCard className="mt-6 text-center">
          <p className="text-sm text-israeli-blue-light font-semibold">
            🔒 <strong>פרטיותך חשובה לנו!</strong>
            <br />
            כל המידע מוגן ומאובטח בהתאם לתקני אבטחת מידע מתקדמים.
          </p>
        </GlassCard>
      </div>
    </Layout>
  )
}
