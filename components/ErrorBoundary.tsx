import React, { Component, ErrorInfo, ReactNode } from 'react'
import GlassCard from './GlassCard'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to monitoring service (e.g., Sentry)
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // Update state with error details
    this.setState({
      error,
      errorInfo
    })

    // Send to error tracking service
    if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_SENTRY_DSN) {
      // Sentry.captureException(error, { contexts: { react: { componentStack: errorInfo.componentStack } } })
    }
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    })
    
    // Reload page or navigate to home
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Default error UI
      return (
        <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
          <GlassCard className="max-w-2xl w-full text-center">
            {/* Error Icon */}
            <div className="text-8xl mb-6 opacity-30">⚠️</div>
            
            {/* Error Title */}
            <h1 className="text-3xl font-black gradient-text-israeli mb-4">
              אופס! משהו השתבש
            </h1>
            
            {/* Error Message */}
            <p className="text-israeli-blue-light font-semibold text-lg mb-6">
              נתקלנו בבעיה בלתי צפויה. אנחנו עובדים על זה!
            </p>

            {/* Error Details (Development Only) */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="text-right mb-6 p-4 bg-red-50 rounded-lg border border-red-200">
                <h3 className="font-bold text-red-800 mb-2">Error Details (Dev Only):</h3>
                <pre className="text-sm text-red-600 overflow-auto max-h-40 text-left">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={this.handleReset}
                className="btn-israeli px-8"
              >
                🏠 חזור לדף הבית
              </button>
              
              <button
                onClick={() => window.location.reload()}
                className="px-8 py-3 bg-white/50 backdrop-blur-xl text-israeli-blue rounded-xl font-black hover:bg-white/70 transition-all"
              >
                🔄 רענן דף
              </button>
            </div>

            {/* Support Contact */}
            <div className="mt-8 pt-6 border-t border-israeli-blue/10">
              <p className="text-sm text-israeli-blue-light font-semibold">
                צריך עזרה?{' '}
                <a
                  href="mailto:support@findmyrabbi.com"
                  className="text-israeli-blue-light font-black hover:text-israeli-blue underline"
                >
                  צור קשר עם התמיכה
                </a>
              </p>
            </div>
          </GlassCard>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary


