import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface EmptyStateProps {
  icon?: string
  title: string
  description: string
  actionText?: string
  actionLink?: string
  onAction?: () => void
}

export default function EmptyState({
  icon = '📭',
  title,
  description,
  actionText,
  actionLink,
  onAction
}: EmptyStateProps) {
  const button = actionText && (
    <button
      onClick={onAction}
      className="btn-israeli px-8 py-3"
    >
      {actionText}
    </button>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <div className="text-8xl mb-6 opacity-40">
        {icon}
      </div>
      <h3 className="text-2xl font-black text-israeli-blue mb-3">
        {title}
      </h3>
      <p className="text-lg text-slate-600 mb-8 max-w-md leading-relaxed">
        {description}
      </p>
      {actionLink ? (
        <Link href={actionLink}>
          {button}
        </Link>
      ) : (
        button
      )}
    </motion.div>
  )
}

