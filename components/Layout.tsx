import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { 
  Home, 
  Search, 
  Calendar, 
  MessageCircle, 
  User,
  Menu,
  X,
  Bell,
  Heart,
  Settings,
  LogOut
} from 'lucide-react'

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, signOut } = useAuth()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [userMenuOpen, setUserMenuOpen] = React.useState(false)

  const navigation = [
    { name: 'בית', href: '/', icon: Home },
    { name: 'אודות', href: '/about', icon: User },
    { name: 'חיפוש רבנים', href: '/search', icon: Search },
    { name: 'לוח זמינות', href: '/calendar', icon: Calendar },
    { name: 'הודעות', href: '/messages', icon: MessageCircle }
  ]

  return (
    <div className="min-h-screen relative" dir="rtl">
      {/* Floating Stars */}
      <div className="floating-star">✡️</div>
      <div className="floating-star">✡️</div>
      <div className="floating-star">✡️</div>
      {/* Header - Glassmorphism */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-[30px] saturate-[180%] shadow-sm border-b border-israeli-blue/10">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-2 space-x-reverse">
                <span className="text-2xl">🕍</span>
                <span className="text-xl font-black gradient-text-israeli">
                  Find My Rabbi
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8 space-x-reverse">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-1 space-x-reverse text-israeli-blue hover:text-israeli-blue-light transition-colors font-semibold"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </div>

            {/* User Menu */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {user ? (
                <>
                  <button className="relative p-2 text-israeli-blue hover:text-israeli-blue-light transition-colors">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-lg"></span>
                  </button>
                  
                  <button className="p-2 text-israeli-blue hover:text-israeli-blue-light transition-colors">
                    <Heart className="w-6 h-6" />
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center space-x-2 space-x-reverse p-2 rounded-lg hover:bg-israeli-blue/10 transition-colors"
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-israeli-blue to-israeli-blue-light rounded-full shadow-lg"></div>
                      <span className="hidden md:block font-bold text-israeli-blue">
                        {user.email?.split('@')[0]}
                      </span>
                    </button>

                    {userMenuOpen && (
                      <div className="absolute left-0 mt-2 w-48 bg-white/80 backdrop-blur-xl rounded-xl shadow-lg py-2 border border-israeli-blue/20">
                        <Link
                          href="/settings"
                          className="flex items-center space-x-2 space-x-reverse px-4 py-2 text-israeli-blue hover:bg-israeli-blue/10 font-semibold"
                        >
                          <Settings className="w-4 h-4" />
                          <span>הגדרות</span>
                        </Link>
                        <button
                          onClick={signOut}
                          className="w-full flex items-center space-x-2 space-x-reverse px-4 py-2 text-israeli-blue hover:bg-israeli-blue/10 font-semibold"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>התנתק</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-4 space-x-reverse">
                  <Link
                    href="/auth/login"
                    className="font-bold text-israeli-blue hover:text-israeli-blue-light"
                  >
                    התחבר
                  </Link>
                  <Link
                    href="/auth/register"
                    className="px-4 py-2 bg-gradient-to-r from-israeli-blue to-israeli-blue-light text-white rounded-lg font-black hover:shadow-xl transition-all shadow-lg"
                  >
                    הרשם
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white/80 backdrop-blur-xl border-t border-israeli-blue/10">
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg hover:bg-israeli-blue/10"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5 text-israeli-blue" />
                  <span className="font-bold">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer - Glassmorphism */}
      <footer className="bg-white/70 backdrop-blur-xl border-t border-israeli-blue/10 mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-black text-israeli-blue mb-3">אודות</h3>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">על המערכת</Link></li>
                <li><Link href="/how-it-works" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">איך זה עובד</Link></li>
                <li><Link href="/pricing" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">מחירים</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-israeli-blue mb-3">שירותים</h3>
              <ul className="space-y-2">
                <li><Link href="/rabbis" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">רבנים</Link></li>
                <li><Link href="/events" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">אירועים</Link></li>
                <li><Link href="/reviews" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">ביקורות</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-israeli-blue mb-3">תמיכה</h3>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">מרכז עזרה</Link></li>
                <li><Link href="/contact" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">צור קשר</Link></li>
                <li><Link href="/faq" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">שאלות נפוצות</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-black text-israeli-blue mb-3">משפטי</h3>
              <ul className="space-y-2">
                <li><Link href="/terms" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">תנאי שימוש</Link></li>
                <li><Link href="/privacy" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">פרטיות</Link></li>
                <li><Link href="/cookies" className="text-israeli-blue/70 hover:text-israeli-blue-light font-semibold">Cookies</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-israeli-blue/10">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-israeli-blue/70 text-sm font-semibold">
                © 2024 Find My Rabbi. כל הזכויות שמורות. 🇮🇱
              </p>
              <div className="flex space-x-6 space-x-reverse mt-4 md:mt-0">
                <a href="#" className="text-israeli-blue/50 hover:text-israeli-blue-light text-2xl transition-all hover:scale-110">
                  <span className="sr-only">Facebook</span>
                  📘
                </a>
                <a href="#" className="text-israeli-blue/50 hover:text-israeli-blue-light text-2xl transition-all hover:scale-110">
                  <span className="sr-only">Instagram</span>
                  📷
                </a>
                <a href="#" className="text-israeli-blue/50 hover:text-israeli-blue-light text-2xl transition-all hover:scale-110">
                  <span className="sr-only">WhatsApp</span>
                  💬
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}