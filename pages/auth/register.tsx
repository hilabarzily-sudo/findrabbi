import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/contexts/AuthContext'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import StepIndicator from '@/components/StepIndicator'
import { Mail, Lock, User, Phone, Eye, EyeOff, Calendar, UserPlus, CheckCircle, FileText } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'

export default function RegisterPage() {
  const router = useRouter()
  const { signUp } = useAuth()
  const [submitting, setSubmitting] = useState(false)
  const userType = (router.query.type as string) || 'customer'
  const [currentStep, setCurrentStep] = useState(1)
  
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

  useEffect(() => {
    setFormData(prev => ({ ...prev, user_type: userType }))
    setCurrentStep(1)
  }, [userType])

  const getPasswordStrength = (password: string): { strength: number; label: string; color: string } => {
    if (password.length === 0) return { strength: 0, label: '', color: '' }
    if (password.length < 6) return { strength: 1, label: 'חלשה', color: 'bg-red-500' }
    if (password.length < 8) return { strength: 2, label: 'בינונית', color: 'bg-yellow-500' }
    if (password.length < 12) return { strength: 3, label: 'חזקה', color: 'bg-green-500' }
    return { strength: 4, label: 'מעולה', color: 'bg-green-600' }
  }

  const passwordStrength = getPasswordStrength(formData.password)

  const validateStep = (step: number): boolean => {
    if (step === 1 && userType === 'customer') {
      if (!formData.full_name || !formData.phone) {
        toast.error('אנא מלא את כל השדות')
        return false
      }
      return true
    }

    if (step === 1 && userType === 'rabbi') {
      if (!formData.full_name || !formData.phone) {
        toast.error('אנא מלא את כל השדות')
        return false
      }
      return true
    }

    if (step === 2 && userType === 'rabbi') {
      if (!formData.about || formData.about.length < 50) {
        toast.error('אנא כתוב תיאור של לפחות 50 תווים')
        return false
      }
      return true
    }

    return true
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => prev - 1)
  }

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
      setTimeout(() => {
        router.push('/')
      }, 1000)
    } catch (error: any) {
      console.error('Registration error:', error)
      toast.error(error.message || '❌ שגיאה בהרשמה. אנא נסה שוב.')
    } finally {
      setSubmitting(false)
    }
  }

  const totalSteps = userType === 'rabbi' ? 3 : 2

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-4xl">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-israeli-blue to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                <UserPlus className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black gradient-text-israeli mb-3">
                הצטרף אלינו! 🎉
              </h1>
              <p className="text-xl text-slate-600">
                {userType === 'rabbi' ? 'הצטרף כרב והגדל את קהל הלקוחות שלך' : 'מצא את הרב המושלם לאירוע שלך'}
              </p>
            </motion.div>
          </div>

          {/* User Type Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-4 mb-8"
          >
            <Link
              href="/auth/register?type=customer"
              className={`flex-1 py-5 px-6 rounded-2xl font-black text-center transition-all ${
                userType === 'customer'
                  ? 'bg-gradient-to-r from-israeli-blue to-blue-600 text-white shadow-2xl scale-105'
                  : 'bg-white/70 backdrop-blur-sm text-slate-600 hover:bg-white shadow-lg'
              }`}
            >
              <div className="text-3xl mb-2">👤</div>
              <div className="text-lg">לקוח</div>
              <div className="text-xs opacity-80 mt-1">מחפש רב לאירוע</div>
            </Link>
            <Link
              href="/auth/register?type=rabbi"
              className={`flex-1 py-5 px-6 rounded-2xl font-black text-center transition-all ${
                userType === 'rabbi'
                  ? 'bg-gradient-to-r from-israeli-blue to-blue-600 text-white shadow-2xl scale-105'
                  : 'bg-white/70 backdrop-blur-sm text-slate-600 hover:bg-white shadow-lg'
              }`}
            >
              <div className="text-3xl mb-2">👨‍🦳</div>
              <div className="text-lg">רב</div>
              <div className="text-xs opacity-80 mt-1">מעוניין בלקוחות</div>
            </Link>
          </motion.div>

          {/* Progress for Rabbi */}
          {userType === 'rabbi' && (
            <div className="mb-8">
              <StepIndicator
                steps={[
                  { label: 'פרטים אישיים', number: 1 },
                  { label: 'פרטים מקצועיים', number: 2 },
                  { label: 'חשבון', number: 3 }
                ]}
                currentStep={currentStep}
              />
            </div>
          )}

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-8">
              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait">
                  {/* Step 1: Basic Info */}
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-black text-israeli-blue mb-6">
                        {userType === 'rabbi' ? '👨‍🦳 פרטים אישיים' : '👤 פרטים אישיים'}
                      </h2>

                      {/* Full Name */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <User className="inline-block w-4 h-4 ml-1" />
                          שם מלא *
                        </label>
                        <input
                          type="text"
                          value={formData.full_name}
                          onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                          placeholder="שם פרטי ושם משפחה"
                          className="input-field w-full"
                          required
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <Phone className="inline-block w-4 h-4 ml-1" />
                          טלפון *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="05X-XXXXXXX"
                          className="input-field w-full"
                          required
                        />
                      </div>

                      {userType === 'customer' && (
                        <>
                          {/* Email */}
                          <div>
                            <label className="block text-slate-700 font-bold mb-2">
                              <Mail className="inline-block w-4 h-4 ml-1" />
                              מייל *
                            </label>
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="example@email.com"
                              className="input-field w-full"
                              required
                            />
                          </div>

                          {/* Password */}
                          <div>
                            <label className="block text-slate-700 font-bold mb-2">
                              <Lock className="inline-block w-4 h-4 ml-1" />
                              סיסמה *
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                placeholder="לפחות 6 תווים"
                                className="input-field w-full pl-12"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue"
                              >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </button>
                            </div>
                            {/* Password Strength */}
                            {formData.password && (
                              <div className="mt-2">
                                <div className="flex gap-1">
                                  {[1, 2, 3, 4].map((level) => (
                                    <div
                                      key={level}
                                      className={`h-1 flex-1 rounded-full transition-all ${
                                        level <= passwordStrength.strength
                                          ? passwordStrength.color
                                          : 'bg-slate-200'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="text-sm text-slate-600 mt-1">
                                  חוזק סיסמה: <span className="font-bold">{passwordStrength.label}</span>
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Confirm Password */}
                          <div>
                            <label className="block text-slate-700 font-bold mb-2">
                              <Lock className="inline-block w-4 h-4 ml-1" />
                              אישור סיסמה *
                            </label>
                            <div className="relative">
                              <input
                                type={showConfirmPassword ? 'text' : 'password'}
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                placeholder="הזן סיסמה שוב"
                                className="input-field w-full pl-12"
                                required
                              />
                              <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue"
                              >
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                              </button>
                            </div>
                            {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                              <p className="text-sm text-red-600 mt-1 font-semibold">
                                ❌ הסיסמאות לא תואמות
                              </p>
                            )}
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}

                  {/* Step 2: Rabbi Professional Info */}
                  {currentStep === 2 && userType === 'rabbi' && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-black text-israeli-blue mb-6">
                        📚 פרטים מקצועיים
                      </h2>

                      {/* Denomination */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          זרם *
                        </label>
                        <select
                          value={formData.denomination}
                          onChange={(e) => setFormData({ ...formData, denomination: e.target.value })}
                          className="input-field w-full"
                        >
                          <option value="orthodox">אורתודוכסי</option>
                          <option value="conservative">קונסרבטיבי</option>
                          <option value="reform">רפורמי</option>
                          <option value="haredi">חרדי</option>
                          <option value="sephardic">ספרדי</option>
                        </select>
                      </div>

                      {/* Experience Years */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          שנות ניסיון *
                        </label>
                        <input
                          type="number"
                          value={formData.experience_years}
                          onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) })}
                          min="0"
                          max="70"
                          className="input-field w-full"
                        />
                      </div>

                      {/* Ordination Year */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <Calendar className="inline-block w-4 h-4 ml-1" />
                          שנת סמיכה *
                        </label>
                        <input
                          type="number"
                          value={formData.ordination_year}
                          onChange={(e) => setFormData({ ...formData, ordination_year: parseInt(e.target.value) })}
                          min="1950"
                          max={new Date().getFullYear()}
                          className="input-field w-full"
                        />
                      </div>

                      {/* About */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <FileText className="inline-block w-4 h-4 ml-1" />
                          אודות (תיאור מקצועי) *
                        </label>
                        <textarea
                          value={formData.about}
                          onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                          placeholder="ספר על עצמך, הניסיון שלך, ההתמחויות שלך... (לפחות 50 תווים)"
                          rows={6}
                          className="input-field w-full"
                          required
                        />
                        <p className="text-sm text-slate-500 mt-1">
                          {formData.about.length}/50 תווים מינימום
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Rabbi Account Details */}
                  {currentStep === 3 && userType === 'rabbi' && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h2 className="text-2xl font-black text-israeli-blue mb-6">
                        🔐 פרטי חשבון
                      </h2>

                      {/* Email */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <Mail className="inline-block w-4 h-4 ml-1" />
                          מייל *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="example@email.com"
                          className="input-field w-full"
                          required
                        />
                      </div>

                      {/* Password */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <Lock className="inline-block w-4 h-4 ml-1" />
                          סיסמה *
                        </label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="לפחות 6 תווים"
                            className="input-field w-full pl-12"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue"
                          >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        {/* Password Strength */}
                        {formData.password && (
                          <div className="mt-2">
                            <div className="flex gap-1">
                              {[1, 2, 3, 4].map((level) => (
                                <div
                                  key={level}
                                  className={`h-1 flex-1 rounded-full transition-all ${
                                    level <= passwordStrength.strength
                                      ? passwordStrength.color
                                      : 'bg-slate-200'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-slate-600 mt-1">
                              חוזק סיסמה: <span className="font-bold">{passwordStrength.label}</span>
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-slate-700 font-bold mb-2">
                          <Lock className="inline-block w-4 h-4 ml-1" />
                          אישור סיסמה *
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                            placeholder="הזן סיסמה שוב"
                            className="input-field w-full pl-12"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-israeli-blue"
                          >
                            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                          <p className="text-sm text-red-600 mt-1 font-semibold">
                            ❌ הסיסמאות לא תואמות
                          </p>
                        )}
                      </div>

                      {/* Terms */}
                      <div className="bg-blue-50 p-6 rounded-xl">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-6 h-6 text-israeli-blue flex-shrink-0 mt-1" />
                          <div className="text-sm text-slate-600">
                            בהרשמה אתה מאשר את <Link href="/terms"><span className="text-israeli-blue font-bold hover:underline">התנאים וההגבלות</span></Link> ומסכים למדיניות הפרטיות שלנו
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
                  {currentStep > 1 && userType === 'rabbi' && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 bg-white text-israeli-blue border-2 border-israeli-blue/20 rounded-xl font-bold hover:bg-israeli-blue/5"
                    >
                      ← חזור
                    </button>
                  )}

                  {(currentStep < totalSteps) ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="btn-israeli px-8 py-3 mr-auto"
                    >
                      המשך →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-israeli px-8 py-3 mr-auto disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <>
                          <div className="spinner inline-block w-5 h-5 ml-2"></div>
                          נרשם...
                        </>
                      ) : (
                        <>
                          <UserPlus className="inline-block w-5 h-5 ml-2" />
                          הרשם עכשיו
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>

              {/* Login Link */}
              <div className="text-center mt-6 pt-6 border-t border-slate-200">
                <p className="text-slate-600">
                  כבר יש לך חשבון?{' '}
                  <Link href="/auth/login">
                    <span className="text-israeli-blue font-bold hover:underline cursor-pointer">
                      התחבר כאן
                    </span>
                  </Link>
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </Layout>
  )
}
