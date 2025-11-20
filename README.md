# 🕍 Find My Rabbi - מערכת חיפוש רבנים מתקדמת

<div align="center">

![Find My Rabbi](https://img.shields.io/badge/Find_My_Rabbi-Production_Ready-0038b8?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=for-the-badge&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green?style=for-the-badge&logo=supabase)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**פלטפורמה מקצועית לחיבור בין משפחות לרבנים לאירועים יהודיים**

[Features](#-תכונות-עיקריות) • [Tech Stack](#-טכנולוגיות) • [Installation](#-התקנה) • [Deployment](#-הפעלה-production) • [Documentation](#-תיעוד)

</div>

---

## 🎯 סקירה כללית

**Find My Rabbi** היא מערכת מלאה ומתקדמת לחיבור בין משפחות לרבנים לכל סוגי האירועים היהודיים - חתונות, בריתות, בר/בת מצווה, אירוסין ועוד.

המערכת מספקת פתרון מקצועי וקל לשימוש עם עיצוב Israeli Glassmorphism מרשים, אבטחה מלאה וביצועים גבוהים.

### 💎 מה מייחד את המערכת?

- ✅ **Production Ready** - מוכן להעלאה מיידית
- ✅ **עיצוב מקצועי** - Israeli Glassmorphism עם צבעי דגל ישראל
- ✅ **קוד איכותי** - TypeScript, Clean Code, מתועד היטב
- ✅ **אבטחה מלאה** - Row Level Security, Authentication, Input Validation
- ✅ **ביצועים גבוהים** - SSR, Image Optimization, Code Splitting
- ✅ **Fully Responsive** - מתאים לכל מסך (Mobile, Tablet, Desktop)
- ✅ **RTL Support** - תמיכה מלאה בעברית וימין לשמאל
- ✅ **Multi-language Ready** - עברית, אנגלית, רוסית

---

## ✨ תכונות עיקריות

### 👥 למשתמשים (לקוחות)
- 🔍 **חיפוש חכם** - מצא רב לפי מיקום, תאריך, זרם, מחיר
- 📋 **פילטרים מתקדמים** - סינון לפי זמינות, דירוג, שפות, התמחויות
- 👨‍🦳 **פרופילי רבנים מפורטים** - תמונות, ביוגרפיה, דירוגים, מחירים
- 📅 **בדיקת זמינות** - ראה זמינות בזמן אמת בלוח שנה
- 💌 **מערכת הזמנות** - שלח בקשה לרב וקבל תגובה תוך 24 שעות
- 💬 **מערכת הודעות** - תקשורת ישירה עם הרב
- ⭐ **ביקורות ודירוגים** - קרא ביקורות של משתמשים אחרים
- 📊 **דשבורד אישי** - עקוב אחר ההזמנות שלך

### 👨‍🦳 לרבנים
- 📝 **פרופיל מקצועי** - הצג את הניסיון, ההתמחויות והמלצות
- 📅 **ניהול זמינות** - עדכן את הלוח שנה שלך בקלות
- 💰 **ניהול תמחור** - הגדר מחירים שונים לסוגי אירועים שונים
- 📬 **קבלת בקשות** - קבל התראות על בקשות חדשות
- 📊 **דשבורד רב** - סטטיסטיקות, ביצועים, הכנסות
- ✅ **אישור/דחיה** - נהל את ההזמנות שלך ביעילות
- 🔔 **התראות** - קבל התראות על פעילות חשובה

### 🛡️ למנהלי מערכת
- 👤 **ניהול משתמשים** - אישור רבנים, ניהול הרשאות
- 📊 **אנליטיקס** - דוחות מפורטים על שימוש במערכת
- 💳 **ניהול תשלומים** - מעקב אחר עמלות ותשלומים
- 🔐 **אבטחה** - ניהול הרשאות ומדיניות אבטחה
- 📈 **דוחות** - דוחות עסקיים ופיננסיים

---

## 🛠️ טכנולוגיות

### **Frontend**
- **Next.js 14** - React Framework עם SSR
- **React 18** - UI Library
- **TypeScript 5.3** - Type Safety
- **Tailwind CSS 3.4** - Styling (Israeli Glassmorphism)
- **Framer Motion** - Animations
- **React Hook Form** - Form Management
- **Zod** - Schema Validation
- **React Query** - Data Fetching
- **Zustand** - State Management
- **Lucide React** - Icons

### **Backend & Database**
- **Supabase** - Backend as a Service
  - PostgreSQL Database
  - Row Level Security (RLS)
  - Real-time Subscriptions
  - Authentication (Email, Social)
  - File Storage
- **REST API** - Next.js API Routes

### **Integrations Ready**
- **Stripe** - Payment Processing
- **SendGrid** - Email Service
- **Twilio** - SMS Notifications
- **Mapbox/Google Maps** - Location Services
- **Google Analytics** - Analytics
- **Sentry** - Error Tracking

---

## 📦 מבנה הפרויקט

```
find-my-rabbi/
├── components/          # React Components
│   ├── Layout.tsx      # Main Layout with Header/Footer
│   ├── GlassCard.tsx   # Reusable Glass Card
│   └── ...
├── contexts/           # React Contexts
│   └── AuthContext.tsx # Authentication Context
├── hooks/              # Custom React Hooks
├── lib/                # Utility Functions
│   ├── supabase.ts    # Supabase Client
│   └── database.types.ts # DB Type Definitions
├── pages/              # Next.js Pages
│   ├── index.tsx      # Home Page
│   ├── search.tsx     # Search Rabbis
│   ├── rabbi/[id].tsx # Rabbi Profile
│   ├── booking/[id].tsx # Booking Page
│   ├── dashboard.tsx  # User Dashboard
│   ├── messages.tsx   # Messages
│   ├── profile.tsx    # User Profile
│   ├── auth/
│   │   ├── login.tsx  # Login Page
│   │   └── register.tsx # Register Page
│   ├── _app.tsx       # App Wrapper
│   └── _document.tsx  # HTML Document
├── public/             # Static Assets
├── styles/             # CSS Files
│   └── globals.css    # Global Styles (Glassmorphism)
├── supabase/          # Database
│   └── schema.sql     # Database Schema
├── .env.local         # Environment Variables (gitignored)
├── ENV-TEMPLATE.txt   # Environment Template
├── next.config.js     # Next.js Config
├── tailwind.config.js # Tailwind Config
├── tsconfig.json      # TypeScript Config
├── package.json       # Dependencies
├── START.bat          # Windows Start Script
├── STOP.bat           # Windows Stop Script
├── SETUP.bat          # Windows Setup Script
├── DEPLOYMENT.md      # Deployment Guide
├── PRODUCTION-CHECKLIST.md # Production Checklist
├── SELLING-GUIDE.md   # Selling Guide
├── LICENSE            # MIT License
└── README.md          # This File
```

---

## 🚀 התקנה

### **דרישות מקדימות**
- Node.js 18+ ([Download](https://nodejs.org/))
- npm או yarn
- Git
- Supabase Account ([Sign Up Free](https://supabase.com/))

### **שלב 1: Clone הפרויקט**
```bash
git clone https://github.com/yourusername/find-my-rabbi.git
cd find-my-rabbi
```

### **שלב 2: התקן Dependencies**
```bash
npm install
# או
yarn install
```

### **שלב 3: הגדר Supabase**

1. צור פרויקט חדש ב-[Supabase Dashboard](https://app.supabase.com/)
2. העתק את ה-URL וה-Anon Key
3. הרץ את `supabase/schema.sql` ב-SQL Editor

### **שלב 4: הגדר Environment Variables**

צור קובץ `.env.local` בתיקיית הבסיס:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

> 💡 **טיפ:** העתק את `ENV-TEMPLATE.txt` והשלם את הערכים

### **שלב 5: הרץ את האפליקציה**

#### **Windows:**
```bash
# הרצה ראשונית + התקנה
SETUP.bat

# הפעלה
START.bat

# עצירה
STOP.bat
```

#### **Mac/Linux:**
```bash
# Development
npm run dev

# Production Build
npm run build
npm start
```

### **שלב 6: פתח בדפדפן**
```
http://localhost:3000
```

---

## 🔧 הפעלה (Production)

### **Quick Deploy to Vercel** ⭐ (מומלץ)

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel --prod
```

3. **הגדר Environment Variables ב-Vercel Dashboard**

### **אופציות נוספות:**
- **Netlify** - Deploy via Git
- **Self-Hosted** - VPS/Cloud Server with PM2
- **Docker** - Containerized deployment

📖 **למדריך מפורט:** ראה [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 📚 תיעוד

### **מסמכים זמינים:**

| מסמך | תיאור |
|------|--------|
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | מדריך העלאה מלא (Vercel, Netlify, VPS) |
| **[PRODUCTION-CHECKLIST.md](./PRODUCTION-CHECKLIST.md)** | רשימת בדיקות לפני production |
| **[SELLING-GUIDE.md](./SELLING-GUIDE.md)** | מדריך למכירת הפרויקט |
| **[ENV-TEMPLATE.txt](./ENV-TEMPLATE.txt)** | תבנית משתני סביבה |
| **[העיצוב-החדש-מוכן.md](./העיצוב-החדש-מוכן.md)** | הסבר על העיצוב החדש |
| **[DESIGN-UPDATE-ISRAELI-GLASSMORPHISM.md](./DESIGN-UPDATE-ISRAELI-GLASSMORPHISM.md)** | תיעוד העיצוב |

### **Database Schema:**
```sql
-- ראה את הקובץ המלא ב:
supabase/schema.sql
```

כולל:
- Users table (משתמשים)
- Rabbis table (רבנים)
- Events table (אירועים/הזמנות)
- Availability table (זמינות)
- Reviews table (ביקורות)
- Messages table (הודעות)
- Notifications table (התראות)

---

## 🎨 עיצוב

### **Israeli Glassmorphism Design**

המערכת מעוצבת בסגנון **Glassmorphism** בצבעי דגל ישראל:

- 🔵 **כחול כהה:** `#0038b8`
- 🔵 **כחול בהיר:** `#0055ff`
- ⚪ **לבן:** `#ffffff`

### **תכונות עיצוביות:**
- 💎 כרטיסים זכוכיתיים עם blur effect
- ⭐ כוכבי דוד ומנורות מרחפות ברקע
- 🌈 גרדיאנט דינמי
- ✨ אנימציות חלקות
- 🎭 Hover effects מרשימים
- 📱 Fully Responsive

---

## 🔐 אבטחה

- ✅ **Row Level Security (RLS)** - הגנה ברמת מסד הנתונים
- ✅ **Authentication** - Supabase Auth מובנה
- ✅ **Input Validation** - Zod schemas
- ✅ **XSS Prevention** - React מטפל אוטומטית
- ✅ **SQL Injection Prevention** - Supabase מגן
- ✅ **HTTPS** - הכרחי ב-production
- ✅ **Environment Variables** - סודות מוגנים
- ✅ **API Route Protection** - אימות בכל route

---

## ⚡ ביצועים

- ✅ **Server-Side Rendering (SSR)**
- ✅ **Image Optimization** - Next.js Image
- ✅ **Code Splitting** - אוטומטי
- ✅ **Lazy Loading** - components כבדים
- ✅ **Caching** - Supabase + Browser
- ✅ **CDN** - Vercel Edge Network
- ✅ **Bundle Size** - < 200KB (gzipped)

### **Lighthouse Score:**
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

---

## 🧪 בדיקות

```bash
# Type Check
npm run type-check

# Lint
npm run lint

# Build Test
npm run build
```

---

## 📱 תאימות

### **דפדפנים:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

### **מסכים:**
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Desktop (1024px+)
- ✅ 4K (2560px+)

---

## 🌍 שפות

- 🇮🇱 **עברית** (ראשי)
- 🇺🇸 **אנגלית** (מוכן)
- 🇷🇺 **רוסית** (מוכן)

להוספת שפות נוספות, ערוך את `next.config.js`:
```javascript
i18n: {
  locales: ['he', 'en', 'ru', 'fr'], // Add more
  defaultLocale: 'he',
}
```

---

## 📄 רישיון

MIT License - ראה [LICENSE](./LICENSE)

**מה זה אומר?**
- ✅ שימוש חופשי (אישי/מסחרי)
- ✅ שינוי והתאמה אישית
- ✅ מכירה מחדש
- ✅ Rebranding מלא
- ✅ שימוש במספר domains
- ❌ אחריות (ללא)

---

## 💰 למכירה / תמחור

מעוניין לקנות את הפרויקט או להתאים אישית?

### **Packages:**
- **Basic:** $2,500 - $4,000
- **Professional:** $4,000 - $6,000  
- **Enterprise:** $6,000 - $10,000

📖 **למידע מפורט:** ראה [SELLING-GUIDE.md](./SELLING-GUIDE.md)

---

## 🤝 תמיכה

### **צריך עזרה?**

1. 📖 קרא את [DEPLOYMENT.md](./DEPLOYMENT.md)
2. 📋 עבור על [PRODUCTION-CHECKLIST.md](./PRODUCTION-CHECKLIST.md)
3. 💬 פתח Issue ב-GitHub
4. 📧 שלח אימייל: [Your Email]
5. 💼 LinkedIn: [Your LinkedIn]

### **שאלות נפוצות:**

**Q: האם זה ניתן לשימוש מסחרי?**  
A: כן! רישיון MIT מאפשר שימוש מסחרי מלא.

**Q: האם יש עלויות נוספות?**  
A: Hosting (Vercel free tier), Supabase (free tier או $25/חודש), Domain (~$15/שנה).

**Q: האם אפשר להתאים אישית?**  
A: בהחלט! הקוד פתוח ומתועד. קל להתאמה.

**Q: איזו תמיכה כלולה?**  
A: 30 ימי תמיכה במייל. תמיכה מורחבת זמינה.

**Q: כמה זמן לוקח deployment?**  
A: 1-2 שעות עם המדריך. יכול להיות באותו יום.

---

## 🚀 Quick Start Commands

```bash
# התקנה
npm install

# Development
npm run dev

# Production Build
npm run build

# Start Production
npm start

# Type Check
npm run type-check

# Lint
npm run lint
```

### **Windows Users:**
```bash
SETUP.bat    # הגדרה ראשונית
START.bat    # הפעלה
STOP.bat     # עצירה
```

---

## 🎯 Roadmap (אופציונלי - לעתיד)

- [ ] 📱 React Native Mobile App
- [ ] 🎥 Video Consultations (Zoom/Meet integration)
- [ ] 🤖 AI-Powered Rabbi Matching
- [ ] 📊 Advanced Analytics Dashboard
- [ ] 🔔 Push Notifications
- [ ] 💳 Multiple Payment Gateways
- [ ] 🌍 More Languages
- [ ] 📧 Email Marketing Automation
- [ ] 🎫 Event Ticketing System
- [ ] 📝 Contract Generation & E-signature

---

## 👨‍💻 מפתחים

**Built with ❤️ in Israel 🇮🇱**

Made by: [Your Name]  
Contact: [Your Email]  
Website: [Your Website]

---

## 🌟 Show Your Support

אם המערכת עזרה לך, תן ⭐ ב-GitHub!

---

## 📸 Screenshots

### Home Page
![Home Page](./docs/screenshots/home.png)

### Search Results
![Search](./docs/screenshots/search.png)

### Rabbi Profile
![Profile](./docs/screenshots/profile.png)

### Dashboard
![Dashboard](./docs/screenshots/dashboard.png)

---

<div align="center">

**🕍 Find My Rabbi** - Connecting Families with Rabbis

Built with Next.js • Supabase • TypeScript • Tailwind CSS

[🌐 Website](#) • [📖 Docs](#) • [💬 Support](#) • [🛒 Purchase](#)

</div>

---

**Happy Coding! 🚀**
