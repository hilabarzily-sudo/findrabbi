import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="he" dir="rtl">
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <meta name="theme-color" content="#1e3a8a" />
        <meta property="og:title" content="Find My Rabbi - מצא את הרב המושלם לאירוע שלך" />
        <meta property="og:description" content="פלטפורמה מתקדמת לחיפוש והשוואת רבנים מוסמכים לחתונות, בריתות, בר/בת מצוות ואירועים יהודיים" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

