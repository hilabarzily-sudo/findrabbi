# 🚀 מדריך Deployment מלא - Find My Rabbi

## 📋 תוכן עניינים
1. [הכנה ל-Deployment](#הכנה-ל-deployment)
2. [Deployment ל-Vercel](#deployment-ל-vercel)
3. [Deployment ל-Netlify](#deployment-ל-netlify)
4. [הגדרת Supabase ל-Production](#הגדרת-supabase-ל-production)
5. [הגדרת דומיין מותאם](#הגדרת-דומיין-מותאם)
6. [אופטימיזציה ל-Production](#אופטימיזציה-ל-production)
7. [ניטור ותחזוקה](#ניטור-ותחזוקה)

---

## 🎯 הכנה ל-Deployment

### ✅ רשימת בדיקות לפני Deployment

- [ ] כל הקוד עובד בסביבת Development
- [ ] כל משתני הסביבה מוגדרים ב-`.env.local`
- [ ] מסד הנתונים מוגדר ב-Supabase
- [ ] RLS Policies מוגדרים נכון
- [ ] כל התמונות והקבצים הסטטיים נבדקו
- [ ] האתר נבדק בדפדפנים שונים (Chrome, Firefox, Safari)
- [ ] האתר נבדק במכשירים ניידים
- [ ] אין שגיאות בקונסול
- [ ] Build עובר בהצלחה: `npm run build`

### 📝 הכנת הפרוייקט

```bash
# 1. ודא שכל החבילות מעודכנות
npm install

# 2. בדוק Build
npm run build

# 3. בדוק שהכל עובד ב-Production mode
npm start

# 4. בדוק שאין Type Errors
npm run type-check  # אם יש לך script כזה
```

---

## ☁️ Deployment ל-Vercel (מומלץ)

Vercel הוא הבחירה הטובה ביותר עבור Next.js!

### שלב 1: צור חשבון ב-Vercel

1. עבור ל-[vercel.com](https://vercel.com)
2. לחץ על "Sign Up"
3. התחבר עם GitHub

### שלב 2: הכן Repository ב-Git

```bash
# אם עדיין לא יצרת repository
git init
git add .
git commit -m "Initial commit - Ready for production"

# צור repository ב-GitHub (דרך האתר)
# ואז:
git remote add origin https://github.com/YOUR_USERNAME/find-my-rabbi-app.git
git branch -M main
git push -u origin main
```

### שלב 3: Import Project ל-Vercel

1. לחץ על "Add New..." → "Project"
2. Import את ה-Repository מ-GitHub
3. הגדר את ה-Build Settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

### שלב 4: הגדר Environment Variables

בעמוד ה-Project Settings → Environment Variables, הוסף:

```
NEXT_PUBLIC_SUPABASE_URL=https://qhnnogdqqnrqnnsxecec.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
SENDGRID_API_KEY=SG...
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=...
TWILIO_PHONE_NUMBER=+972...
MAPBOX_ACCESS_TOKEN=pk...
```

⚠️ **חשוב**: החלף את כל הערכים עם ערכי Production אמיתיים!

### שלב 5: Deploy!

1. לחץ על "Deploy"
2. המתן כ-2-3 דקות
3. 🎉 הפרוייקט שלך עלה!

### 🔄 Deployments אוטומטיים

מעכשיו, כל פעם שתעשה `git push` ל-main, Vercel יעלה אוטומטית גרסה חדשה!

---

## 🌐 Deployment ל-Netlify

אלטרנטיבה מצוינת ל-Vercel!

### שלב 1: צור חשבון ב-Netlify

1. עבור ל-[netlify.com](https://netlify.com)
2. לחץ על "Sign Up"
3. התחבר עם GitHub

### שלב 2: הגדר Build Settings

צור קובץ `netlify.toml` בשורש הפרוייקט:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NODE_VERSION = "18"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### שלב 3: Deploy

```bash
# התקן Netlify CLI
npm install -g netlify-cli

# התחבר
netlify login

# Deploy
netlify deploy --prod
```

או דרך האתר:
1. לחץ על "Add new site" → "Import an existing project"
2. בחר את ה-Repository
3. הגדר Environment Variables (כמו ב-Vercel)
4. לחץ על "Deploy site"

---

## 🗄️ הגדרת Supabase ל-Production

### 1. בדוק RLS Policies

ודא שכל ה-RLS Policies מוגדרים נכון:

```sql
-- בדוק שכל הטבלאות מוגנות
SELECT tablename 
FROM pg_tables 
WHERE schemaname = 'public' 
AND NOT EXISTS (
  SELECT 1 FROM pg_policies 
  WHERE tablename = pg_tables.tablename
);
```

### 2. הפעל Row Level Security

```sql
-- ודא ש-RLS פעיל על כל הטבלאות
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE rabbis ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE availability ENABLE ROW LEVEL SECURITY;
```

### 3. הגדר Email Templates

ב-Supabase Dashboard:
1. Authentication → Email Templates
2. ערוך את ה-Templates:
   - Confirm signup
   - Reset password
   - Magic link

### 4. הגדר Storage Buckets

```sql
-- צור Bucket לתמונות
INSERT INTO storage.buckets (id, name, public)
VALUES ('avatars', 'avatars', true);

INSERT INTO storage.buckets (id, name, public)
VALUES ('rabbi-photos', 'rabbi-photos', true);

-- הגדר Storage Policy
CREATE POLICY "Avatar images are publicly accessible"
ON storage.objects FOR SELECT
USING (bucket_id = 'avatars');

CREATE POLICY "Users can upload their own avatar"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'avatars' AND auth.uid()::text = (storage.foldername(name))[1]);
```

---

## 🌍 הגדרת דומיין מותאם

### Vercel

1. עבור ל-Project Settings → Domains
2. לחץ על "Add"
3. הזן את הדומיין שלך (למשל: `findmyrabbi.co.il`)
4. עקוב אחר ההוראות להגדרת DNS

### DNS Settings

אם הדומיין שלך רשום ב-GoDaddy/Namecheap וכו':

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

---

## ⚡ אופטימיזציה ל-Production

### 1. אופטימיזציית תמונות

```typescript
// השתמש ב-Next.js Image component
import Image from 'next/image'

<Image
  src="/rabbi-photo.jpg"
  alt="Rabbi"
  width={400}
  height={400}
  quality={85}
  loading="lazy"
/>
```

### 2. Code Splitting

Next.js עושה את זה אוטומטית, אבל אפשר לשפר:

```typescript
// Dynamic Import לקומפוננטות כבדות
import dynamic from 'next/dynamic'

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <p>Loading...</p>,
  ssr: false
})
```

### 3. הגדר Caching Headers

צור `next.config.js`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/_next/image(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

### 4. אופטימיזציית Bundle Size

```bash
# נתח את ה-Bundle
npm install @next/bundle-analyzer

# הוסף ל-next.config.js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({
  // ... config
})

# הרץ
ANALYZE=true npm run build
```

---

## 📊 ניטור ותחזוקה

### 1. הגדר Monitoring

**Vercel Analytics** (מובנה):
- עבור ל-Project Settings → Analytics
- הפעל Analytics
- צפה בביצועים בזמן אמת

**Google Analytics**:

```typescript
// pages/_app.tsx
import { useEffect } from 'react'
import { useRouter } from 'next/router'

export default function MyApp({ Component, pageProps }) {
  const router = useRouter()

  useEffect(() => {
    const handleRouteChange = (url: string) => {
      // @ts-ignore
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: url,
      })
    }
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange)
    }
  }, [router.events])

  return <Component {...pageProps} />
}
```

### 2. Error Tracking - Sentry

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
})
```

### 3. Backup Database

הגדר Backups אוטומטיים ב-Supabase:
1. Project Settings → Database
2. Enable Point-in-Time Recovery (PITR)
3. הגדר Daily Backups

### 4. Uptime Monitoring

השתמש ב:
- **UptimeRobot** (חינמי)
- **Pingdom**
- **Better Uptime**

---

## 🔐 אבטחה ב-Production

### 1. הגדר Security Headers

```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

### 2. הגדר Rate Limiting

ב-Supabase Edge Functions או באמצעות Vercel Edge Functions:

```typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Rate limiting logic
  const ip = request.ip || 'unknown'
  // ... implement rate limiting
}
```

### 3. SSL/HTTPS

- Vercel ו-Netlify מספקים SSL חינם אוטומטית!
- אין צורך להגדיר כלום

---

## 📞 תמיכה ובעיות נפוצות

### בעיה: Build נכשל ב-Vercel

**פתרון**:
```bash
# בדוק locally
npm run build

# אם יש Type errors
npm run type-check

# אם חסרות dependencies
npm install
```

### בעיה: Environment Variables לא עובדים

**פתרון**:
1. ודא שכל המשתנים מתחילים ב-`NEXT_PUBLIC_` (לצד לקוח)
2. Redeploy לאחר שינוי Environment Variables
3. בדוק שאין רווחים לפני/אחרי הערכים

### בעיה: Images לא נטענות

**פתרון**:
הוסף domains ל-`next.config.js`:

```javascript
module.exports = {
  images: {
    domains: ['qhnnogdqqnrqnnsxecec.supabase.co'],
  },
}
```

---

## ✅ Checklist סופי לפני Go-Live

- [ ] Domain מוגדר
- [ ] SSL פעיל (HTTPS)
- [ ] כל Environment Variables מוגדרים
- [ ] Database Backups מוגדרים
- [ ] Analytics מותקן
- [ ] Error Tracking מוגדר
- [ ] Uptime Monitoring פעיל
- [ ] Contact Form עובד
- [ ] Email Notifications עובדות
- [ ] SMS Notifications עובדות (אם רלוונטי)
- [ ] Stripe Payments עובדים (במצב Live)
- [ ] Mobile responsive נבדק
- [ ] SEO metadata מוגדר
- [ ] Sitemap נוצר
- [ ] robots.txt מוגדר
- [ ] 404 page נבדק
- [ ] Privacy Policy מעודכן
- [ ] Terms of Service מעודכנים

---

## 🎉 סיימת!

האפליקציה שלך עכשיו חיה ב-Production!

### מה הלאה?

1. **שווק את האפליקציה** - Google Ads, Facebook, Instagram
2. **אסוף משוב מ users** - שפר על פי התגובות
3. **עקוב אחר Analytics** - הבן איך משתמשים מתנהגים
4. **שדרג features** - הוסף תכונות חדשות בהדרגה
5. **בנה קהילה** - צור קבוצות WhatsApp/Telegram

---

**נוצר עם ❤️ עבור Find My Rabbi**

