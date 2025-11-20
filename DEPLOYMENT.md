# 🚀 Deployment Guide - Find My Rabbi

This guide will help you deploy the Find My Rabbi application to production.

---

## 📋 Pre-Deployment Checklist

Before deploying, make sure you have:

- [ ] ✅ Supabase project set up with all tables and RLS policies
- [ ] ✅ All environment variables configured
- [ ] ✅ Database schema applied (`supabase/schema.sql`)
- [ ] ✅ SSL certificate configured (automatically handled by most platforms)
- [ ] ✅ Domain name purchased (optional but recommended)
- [ ] ✅ Analytics and monitoring set up
- [ ] ✅ Error tracking configured (Sentry recommended)
- [ ] ✅ Email service configured (SendGrid recommended)
- [ ] ✅ Payment gateway configured (Stripe recommended)

---

## 🎯 Recommended Platforms

### 1. **Vercel** ⭐ (Recommended - Easiest)

Vercel is the best choice for Next.js apps and offers:
- ✅ Automatic deployments from Git
- ✅ Zero-config setup
- ✅ Edge functions
- ✅ Free SSL
- ✅ Great performance
- ✅ Easy environment variables management

#### **Steps to Deploy to Vercel:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
# From project root
vercel

# Or for production:
vercel --prod
```

4. **Set Environment Variables:**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project
   - Go to Settings → Environment Variables
   - Add all variables from `.env.example`

5. **Configure Custom Domain (Optional):**
   - Go to Settings → Domains
   - Add your domain
   - Update DNS records as instructed

#### **Vercel Configuration:**

Create `vercel.json` in project root:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "regions": ["iad1"],
  "env": {
    "NEXT_PUBLIC_SUPABASE_URL": "@supabase_url",
    "NEXT_PUBLIC_SUPABASE_ANON_KEY": "@supabase_anon_key"
  }
}
```

---

### 2. **Netlify**

Another great option with similar features.

#### **Steps to Deploy to Netlify:**

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Login:**
```bash
netlify login
```

3. **Deploy:**
```bash
netlify deploy --prod
```

4. **Or Deploy via Git:**
   - Connect your Git repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`

5. **Set Environment Variables:**
   - Go to Site Settings → Environment Variables
   - Add all variables from `.env.example`

---

### 3. **Self-Hosted (VPS/Cloud)**

For more control, deploy to your own server.

#### **Requirements:**
- Node.js 18+ installed
- PM2 for process management
- Nginx for reverse proxy
- SSL certificate (Let's Encrypt)

#### **Steps:**

1. **Clone Repository:**
```bash
git clone https://github.com/yourusername/find-my-rabbi.git
cd find-my-rabbi
```

2. **Install Dependencies:**
```bash
npm install
```

3. **Configure Environment:**
```bash
cp .env.example .env.local
nano .env.local  # Edit with your values
```

4. **Build:**
```bash
npm run build
```

5. **Start with PM2:**
```bash
npm install -g pm2
pm2 start npm --name "find-my-rabbi" -- start
pm2 save
pm2 startup
```

6. **Configure Nginx:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **Get SSL Certificate:**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔧 Environment Variables Setup

### **Required Variables:**

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# App
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
```

### **Optional but Recommended:**

```env
# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Error Tracking
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx

# Email
SENDGRID_API_KEY=your_sendgrid_key

# Payment
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
```

---

## 🗄️ Database Setup

1. **Run Schema:**
   - Go to Supabase Dashboard
   - SQL Editor
   - Copy contents of `supabase/schema.sql`
   - Execute

2. **Enable RLS:**
   - Ensure Row Level Security is enabled
   - Test policies with different user roles

3. **Backup:**
   - Set up automatic backups in Supabase
   - Download manual backup before major changes

---

## 📊 Monitoring & Analytics

### **1. Vercel Analytics:**
```bash
npm install @vercel/analytics
```

Add to `pages/_app.tsx`:
```tsx
import { Analytics } from '@vercel/analytics/react';

<Analytics />
```

### **2. Google Analytics:**

Create `lib/analytics.ts`:
```typescript
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}
```

### **3. Sentry (Error Tracking):**
```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

---

## 🔒 Security Checklist

- [ ] All environment variables stored securely
- [ ] Supabase RLS policies configured
- [ ] API routes protected with authentication
- [ ] CORS configured properly
- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] Rate limiting implemented
- [ ] Input validation on all forms
- [ ] SQL injection prevention (Supabase handles this)
- [ ] XSS prevention (React handles most of this)

---

## ⚡ Performance Optimization

### **1. Image Optimization:**
- Use Next.js `<Image>` component (already implemented)
- Configure image domains in `next.config.js`

### **2. Code Splitting:**
- Already handled by Next.js
- Use dynamic imports for heavy components

### **3. Caching:**
```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/:all*(svg|jpg|png)',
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

### **4. Database Optimization:**
- Add indexes on frequently queried columns
- Use Supabase's built-in caching
- Implement pagination for large lists

---

## 🧪 Testing Before Production

```bash
# Build test
npm run build

# Start production server locally
npm start

# Run tests (if you have them)
npm test

# Check for TypeScript errors
npm run type-check

# Lint check
npm run lint
```

---

## 📱 Mobile App (Optional Future Enhancement)

Consider building mobile apps with:
- React Native
- Expo
- Capacitor

Use the same Supabase backend!

---

## 🔄 CI/CD Pipeline (Optional)

### **GitHub Actions Example:**

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🆘 Troubleshooting

### **Build Errors:**
```bash
# Clear cache
rm -rf .next
npm run build
```

### **Database Connection Issues:**
- Check Supabase URL and keys
- Verify RLS policies
- Check network settings

### **Performance Issues:**
- Enable Vercel Analytics
- Check database query performance
- Optimize images

---

## 📞 Support

For deployment help:
- Check Next.js documentation: https://nextjs.org/docs/deployment
- Vercel support: https://vercel.com/support
- Supabase docs: https://supabase.com/docs

---

## ✅ Post-Deployment

After successful deployment:
1. ✅ Test all features thoroughly
2. ✅ Monitor error rates
3. ✅ Set up uptime monitoring
4. ✅ Configure backups
5. ✅ Set up alerts
6. ✅ Document any custom configurations
7. ✅ Train client on admin features

---

**Ready to deploy? Let's go! 🚀**


