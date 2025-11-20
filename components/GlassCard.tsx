import React from 'react'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export default function GlassCard({ children, className = '', onClick, hover = true }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card
        ${hover ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  )
}


