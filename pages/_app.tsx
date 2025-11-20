import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { AuthProvider } from '@/contexts/AuthContext'
import { Toaster } from 'react-hot-toast'
import Head from 'next/head'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Find My Rabbi - פלטפורמה מתקדמת לחיפוש רבנים לאירועים יהודיים" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      
      <AuthProvider>
        <Component {...pageProps} />
        
        <Toaster
          position="bottom-center"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 3000,
            className: 'react-hot-toast',
            style: {
              background: 'rgba(0, 56, 184, 0.95)',
              color: '#fff',
              backdropFilter: 'blur(20px)',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Heebo", sans-serif',
              fontSize: '15px',
              fontWeight: '700',
              borderRadius: '18px',
              padding: '18px 28px',
              boxShadow: '0 15px 50px rgba(0, 56, 184, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.3)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              maxWidth: '85%',
              textAlign: 'center',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#fff',
                secondary: '#0038b8',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#fff',
                secondary: '#ef4444',
              },
            },
          }}
        />
      </AuthProvider>
    </>
  )
}

