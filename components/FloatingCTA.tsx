import React from 'react'
import Link from 'next/link'
import { Search, Calendar, MessageCircle, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FloatingCTAProps {
  type?: 'search' | 'book' | 'contact' | 'custom'
  text?: string
  link?: string
  onClick?: () => void
  icon?: React.ReactNode
  show?: boolean
}

export default function FloatingCTA({ 
  type = 'search', 
  text,
  link,
  onClick,
  icon,
  show = true
}: FloatingCTAProps) {
  const [isVisible, setIsVisible] = React.useState(false)

  React.useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const configs = {
    search: {
      text: 'חפש רב עכשיו',
      link: '/search',
      icon: <Search className="w-5 h-5" />,
      bg: 'from-israeli-blue to-blue-500'
    },
    book: {
      text: 'הזמן עכשיו',
      link: '/search',
      icon: <Calendar className="w-5 h-5" />,
      bg: 'from-green-500 to-green-600'
    },
    contact: {
      text: 'צור קשר',
      link: '/about',
      icon: <MessageCircle className="w-5 h-5" />,
      bg: 'from-purple-500 to-purple-600'
    },
    custom: {
      text: text || 'לחץ כאן',
      link: link || '#',
      icon: icon || <Phone className="w-5 h-5" />,
      bg: 'from-israeli-blue to-blue-500'
    }
  }

  const config = configs[type]

  if (!show) return null

  const buttonContent = (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        fixed bottom-6 left-6 z-50
        px-6 py-4
        bg-gradient-to-r ${config.bg}
        text-white font-black text-lg
        rounded-full shadow-2xl
        flex items-center gap-2
        hover:shadow-3xl
        transition-all duration-300
        cursor-pointer
      `}
      onClick={onClick}
    >
      {config.icon}
      <span className="hidden sm:inline">{config.text}</span>
    </motion.button>
  )

  return (
    <AnimatePresence>
      {isVisible && (
        onClick ? buttonContent : (
          <Link href={config.link}>
            {buttonContent}
          </Link>
        )
      )}
    </AnimatePresence>
  )
}

