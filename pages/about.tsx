import React from 'react'
import Layout from '@/components/Layout'
import GlassCard from '@/components/GlassCard'
import { Users, Heart, Shield, Star, CheckCircle, Award } from 'lucide-react'

export default function AboutPage() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Hero */}
        <div className="hero-section mb-12 text-center">
          <h1 className="hero-title text-4xl md:text-5xl mb-4">
            🕍 Find My Rabbi
          </h1>
          <p className="hero-subtitle text-lg md:text-xl max-w-3xl mx-auto">
            הפלטפורמה המובילה בישראל לחיבור בין משפחות לרבנים
            <br />
            למפגשים משמעותיים ומיוחדים בחיים
          </p>
        </div>

        {/* Mission */}
        <GlassCard className="mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-black gradient-text-israeli mb-6">
              המשימה שלנו
            </h2>
            <p className="text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto">
              אנחנו מאמינים שכל רגע מכונן בחיים ראוי לרב המתאים ביותר. 
              Find My Rabbi הוקמה כדי לפשט ולייעל את החיבור בין משפחות לבין 
              רבנים מנוסים ומקצועיים, תוך שמירה על איכות, שקיפות ונוחות מקסימלית.
            </p>
          </div>
        </GlassCard>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-black text-israeli-blue mb-3">
              אמינות מלאה
            </h3>
            <p className="text-slate-600 leading-relaxed">
              כל הרבנים עוברים תהליך אימות קפדני. 
              אנחנו מבטיחים שקיפות מלאה ואבטחת מידע ברמה הגבוהה ביותר.
            </p>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-black text-israeli-blue mb-3">
              שירות אישי
            </h3>
            <p className="text-slate-600 leading-relaxed">
              אנחנו מתאימים לכם את הרב המושלם לפי העדפותיכם, 
              מיקום, זרם דתי וסוג האירוע.
            </p>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
              <Star className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-black text-israeli-blue mb-3">
              איכות מובטחת
            </h3>
            <p className="text-slate-600 leading-relaxed">
              מערכת ביקורות ודירוגים שקופה מבטיחה שתמיד תקבלו את השירות הטוב ביותר.
            </p>
          </GlassCard>
        </div>

        {/* How it Works */}
        <GlassCard className="mb-8">
          <h2 className="text-3xl font-black gradient-text-israeli mb-8 text-center">
            איך זה עובד?
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-black text-israeli-blue mb-2">
                  חפשו את הרב המושלם
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  השתמשו במערכת החיפוש המתקדמת שלנו לסינון לפי מיקום, זרם דתי, 
                  סוג אירוע, מחיר ודירוג. צפו בפרופילים מפורטים עם ביקורות אמיתיות.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-black text-israeli-blue mb-2">
                  שלחו בקשה
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  מלאו טופס קצר עם פרטי האירוע שלכם. המערכת בודקת אוטומטית את 
                  זמינות הרב ושולחת את הבקשה ישירות אליו.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-black text-israeli-blue mb-2">
                  קבלו אישור ותיאום
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  הרב עונה לבקשה תוך 24 שעות. לאחר אישור, תוכלו לתקשר ישירות, 
                  לתאם פרטים ולבצע תשלום מאובטח דרך המערכת.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center text-white font-black text-xl">
                4
              </div>
              <div>
                <h3 className="text-xl font-black text-israeli-blue mb-2">
                  תהנו מהאירוע ושתפו ביקורת
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  לאחר האירוע, שתפו את החוויה שלכם בביקורת. זה עוזר למשפחות 
                  אחרות ומאפשר לרבנים לשפר את השירות שלהם.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <GlassCard className="text-center">
            <div className="text-4xl font-black gradient-text-israeli mb-2">
              500+
            </div>
            <div className="text-sm font-semibold text-slate-600">
              רבנים מאומתים
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="text-4xl font-black gradient-text-israeli mb-2">
              2,000+
            </div>
            <div className="text-sm font-semibold text-slate-600">
              אירועים הושלמו
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="text-4xl font-black gradient-text-israeli mb-2">
              4.9
            </div>
            <div className="text-sm font-semibold text-slate-600">
              דירוג ממוצע
            </div>
          </GlassCard>

          <GlassCard className="text-center">
            <div className="text-4xl font-black gradient-text-israeli mb-2">
              98%
            </div>
            <div className="text-sm font-semibold text-slate-600">
              שביעות רצון
            </div>
          </GlassCard>
        </div>

        {/* For Rabbis */}
        <GlassCard className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-black gradient-text-israeli mb-6">
                👨‍🦳 רבנים, הצטרפו אלינו!
              </h2>
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                Find My Rabbi מספקת לרבנים פלטפורמה מקצועית לניהול מלא של 
                הפעילות: לוח זמנים, הזמנות, תקשורת עם לקוחות, ביקורות וסטטיסטיקות.
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>חשיפה לאלפי משפחות מחפשות</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>ניהול זמינות וההזמנות במקום אחד</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>מעקב אחר ביצועים וסטטיסטיקות</span>
                </li>
                <li className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>תשלומים מאובטחים דרך הפלטפורמה</span>
                </li>
              </ul>

              <a href="/auth/register" className="btn-israeli inline-block">
                הצטרף כרב
              </a>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="w-64 h-64 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl transform rotate-6"></div>
                <div className="absolute inset-0 w-64 h-64 bg-white/90 backdrop-blur-xl rounded-3xl flex items-center justify-center text-8xl">
                  👨‍🦳
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Contact */}
        <GlassCard className="text-center">
          <h2 className="text-2xl font-black gradient-text-israeli mb-4">
            נשמח לעזור!
          </h2>
          <p className="text-lg text-slate-700 mb-6">
            יש לכם שאלות? צוות התמיכה שלנו כאן בשבילכם
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="mailto:support@findmyrabbi.co.il" 
              className="px-6 py-3 bg-white/50 hover:bg-white/70 text-israeli-blue font-bold rounded-xl transition-all"
            >
              📧 support@findmyrabbi.co.il
            </a>
            <a 
              href="tel:+972501234567" 
              className="px-6 py-3 bg-white/50 hover:bg-white/70 text-israeli-blue font-bold rounded-xl transition-all"
            >
              📞 050-123-4567
            </a>
          </div>
        </GlassCard>
      </div>
    </Layout>
  )
}

