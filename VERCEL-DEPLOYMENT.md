# 🚀 פריסת Find My Rabbi ב-Vercel

## שלב 1: התחבר ל-Vercel

1. לך ל: **https://vercel.com**
2. לחץ על **"Sign Up"** או **"Log In"**
3. התחבר עם חשבון GitHub שלך

## שלב 2: ייבוא הפרויקט

1. לחץ על **"Add New..."** ואז **"Project"**
2. בחר את ה-repository: **`DoDShubaev/FindMyRabbi`**
3. לחץ על **"Import"**

## שלב 3: הגדרת הפרויקט

Vercel יזהה אוטומטית שזה פרויקט Next.js. השאר את ההגדרות הבסיסיות כמו שהן:

- **Framework Preset:** Next.js
- **Root Directory:** `./` (ברירת מחדל)
- **Build Command:** `npm run build` (ברירת מחדל)
- **Output Directory:** `.next` (ברירת מחדל)

## שלב 4: הגדרת משתני סביבה (חשוב מאוד!)

לפני שתלחץ על **"Deploy"**, תצטרך להוסיף את משתני הסביבה:

לחץ על **"Environment Variables"** והוסף:

### משתנים חובה:
```
NEXT_PUBLIC_SUPABASE_URL = https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY = your_supabase_service_role_key
NEXT_PUBLIC_APP_URL = https://your-vercel-domain.vercel.app
NODE_ENV = production
```

### משתנים אופציונליים (אם יש לך):
```
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_live_your_key
STRIPE_SECRET_KEY = sk_live_your_key
NEXT_PUBLIC_MAPBOX_TOKEN = your_mapbox_token
SENDGRID_API_KEY = your_sendgrid_key
TWILIO_ACCOUNT_SID = your_twilio_sid
TWILIO_AUTH_TOKEN = your_twilio_token
```

**💡 טיפ:** תוכל למצוא את כל הערכים של Supabase ב:
- Dashboard שלך ב-Supabase
- Settings → API

## שלב 5: פריסה

1. לאחר שהוספת את כל משתני הסביבה, לחץ על **"Deploy"**
2. Vercel יתחיל לבנות ולפרוס את הפרויקט (זה ייקח כ-2-5 דקות)
3. כשהפריסה תסתיים, תקבל URL לאתר שלך!

## שלב 6: עדכון URL ב-Supabase

לאחר הפריסה, תצטרך לעדכן את ה-URL החדש ב-Supabase:

1. לך ל-Supabase Dashboard
2. עבור ל-**Authentication** → **URL Configuration**
3. הוסף את ה-URL של Vercel ל:
   - **Site URL:** `https://your-app.vercel.app`
   - **Redirect URLs:** `https://your-app.vercel.app/**`

## פריסות עתידיות

מעכשיו, כל פעם שתעשה push ל-GitHub, Vercel יפרוס אוטומטית את השינויים! 🎉

## פקודות מהירות לעדכונים:

```bash
# הוספת שינויים
git add .

# יצירת commit
git commit -m "תיאור השינוי"

# דחיפה ל-GitHub (פריסה אוטומטית!)
git push origin main
```

## בעיות נפוצות ופתרונות

### שגיאת Build
- בדוק שכל התלויות ב-`package.json` מותקנות
- ודא ש-`next.config.js` תקין

### שגיאות Supabase
- ודא שמשתני הסביבה נכונים
- בדוק שה-URL של האתר מוגדר ב-Supabase

### בעיות אימות
- ודא שה-callback URL מוגדר נכון ב-Supabase
- בדוק שה-NEXT_PUBLIC_APP_URL תואם ל-URL של Vercel

---

## 🎯 סיימת! האפליקציה שלך חיה באוויר!

כתובת ה-repository שלך: https://github.com/DoDShubaev/FindMyRabbi

נהל את הפריסה שלך בכתובת: https://vercel.com/dashboard

