import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '@/lib/supabase'
import Layout from '@/components/Layout'

export default function AuthCallback() {
  const router = useRouter()

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get the code from URL params
        const { data, error } = await supabase.auth.getSession()

        if (error) throw error

        if (data.session) {
          // Successfully authenticated, redirect to home
          router.push('/')
        } else {
          // No session, redirect to login
          router.push('/auth/login')
        }
      } catch (error) {
        console.error('Error in auth callback:', error)
        router.push('/auth/login')
      }
    }

    handleCallback()
  }, [router])

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="spinner mx-auto mb-6"></div>
          <p className="text-israeli-blue font-bold text-lg">
            מאמת את פרטיך...
          </p>
        </div>
      </div>
    </Layout>
  )
}

