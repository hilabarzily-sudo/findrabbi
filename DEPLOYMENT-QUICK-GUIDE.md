# 🚀 מדריך Deploy מהיר - Find My Rabbi

## ✅ לפני שאתה מתחיל

וודא שביצעת את כל השלבים הבאים:

### 1. Supabase - הרצת SQL
```sql
-- הכנס ל: https://supabase.com/dashboard
-- בחר את הפרויקט שלך
-- SQL Editor → New Query

-- 1. תקן RLS Policies
-- העתק והרץ: supabase/fix-rls-policies-registration.sql

-- 2. הוסף רבנים לדוגמה (אופציונלי לדמו)
-- העתק והרץ: supabase/quick-add-rabbis.sql

-- 3. הוסף זמינות (אופציונלי לדמו)
-- העתק והרץ: supabase/add-sample-availability.sql
```

### 2. Supabase - הגדרות Authentication
```
1. עבור ל: https://supabase.com/dashboard/project/YOUR_PROJECT/auth/providers
2. Email Provider → Settings
3. **כבה "Confirm email"** (לפיתוח) או הגדר SMTP (לפרודקשן)
4. שמור שינויים
```

### 3. משיכת מפתחות Supabase
```
1. עבור ל: https://supabase.com/dashboard/project/YOUR_PROJECT/settings/api
2. העתק:
   - Project URL
   - anon public key
```

---

## 🌐 Deploy ל-Vercel (מומלץ!)

### שלב 1: Push ל-GitHub
```bash
# ודא שכל השינויים committed
git status

# אם יש קבצים לא committed:
git add .
git commit -m "Ready for deployment"
git push origin main
```

### שלב 2: חיבור Vercel
```
1. עבור ל: https://vercel.com/
2. Sign in with GitHub
3. "New Project"
4. בחר את הריפו: DoDShubaev/FindMyRabbi
5. Framework Preset: Next.js (אוטומטי)
```

### שלב 3: Environment Variables
```
הוסף את המשתנים הבאים (Settings → Environment Variables):

NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY_HERE
NODE_ENV=production
```

### שלב 4: Deploy!
```
1. לחץ "Deploy"
2. המתן 2-3 דקות
3. הקליק על הלינק כשמוכן
4. זהו! האתר שלך חי! 🎉
```

---

## 🔧 Deploy ידני (אלטרנטיבה)

### Build לוקלי
```bash
# התקן dependencies
npm install

# בדיקה לפני build
npm run lint

# בנה את הפרויקט
npm run build

# הרץ לוקלית (לבדיקה)
npm run start
```

### הגדרת .env.local
```bash
# צור קובץ .env.local
cp .env.example .env.local

# ערוך והוסף את המפתחות האמיתיים שלך
```

---

## ✅ בדיקות לאחר Deploy

### 1. בדוק שהאתר עובד
```
✓ העמוד הראשי נטען
✓ חיפוש רבנים עובד
✓ התחברות עובדת
✓ הרשמה עובדת
```

### 2. בדוק Performance
```
1. עבור ל: https://pagespeed.web.dev/
2. הזן את ה-URL של האתר שלך
3. צפה בציון (מטרה: 90+)
```

### 3. בדוק Mobile
```
✓ פתח באייפון/אנדרואיד
✓ בדוק שהכפתורים גדולים ונוחים
✓ בדוק שהטפסים עובדים
```

---

## 🚨 פתרון בעיות נפוצות

### שגיאה: "Invalid API key"
```
→ בדוק שהעתקת נכון את המפתחות מ-Supabase
→ ודא שאין רווחים בתחילת או בסוף המפתח
```

### שגיאה: "Failed to load featured rabbis"
```
→ הרץ את: supabase/fix-rls-policies-registration.sql
→ הרץ את: supabase/quick-add-rabbis.sql
```

### שגיאה: "Email address is invalid"
```
→ כבה Email Confirmation ב-Supabase
→ או השתמש במייל אמיתי (לא ss@ss.com)
```

### Build נכשל
```bash
# נקה cache והתקן מחדש
rm -rf .next node_modules
npm install
npm run build
```

---

## 📊 לאחר ה-Deploy

### 1. הוסף דומיין משלך (אופציונלי)
```
Vercel → Settings → Domains → Add Domain
```

### 2. הגדר Analytics (אופציונלי)
```
Vercel → Analytics → Enable
```

### 3. הגדר Monitoring
```
Vercel → Monitoring → Setup alerts
```

---

## 🎯 סיכום

אחרי שתעקוב אחרי המדריך הזה, האפליקציה שלך תהיה:

✅ חיה באינטרנט (על Vercel)
✅ מחוברת ל-Supabase
✅ עם HTTPS אוטומטי
✅ עם CI/CD אוטומטי (כל push = deploy חדש)

---

## 💡 טיפים נוספים

1. **Continuous Deployment**: כל push ל-main מעלה גרסה חדשה אוטומטית
2. **Preview Deployments**: כל PR מקבל URL preview משלו
3. **Rollback**: אפשר לחזור לגרסה קודמת בקליק אחד
4. **Logs**: צפה ב-logs בזמן אמת ב-Vercel dashboard

---

## 📞 עזרה

אם אתה תקוע:
1. בדוק את ה-logs ב-Vercel Dashboard
2. בדוק את ה-Network tab בדפדפן (F12)
3. חפש את השגיאה ב-Google
4. פנה לקהילה של Next.js/Vercel

---

**זמן Deploy משוער**: 10-15 דקות

**Good Luck! 🚀**

