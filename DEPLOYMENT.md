# 🚀 دليل النشر والإطلاق

## ترتيب الخطوات

### المرحلة 1: إعداد الخدمات الخارجية

#### 1.1 Supabase Setup

```bash
# 1. انذهب إلى https://supabase.com
# 2. انشئ حساب جديد
# 3. أنشئ مشروع جديد
# 4. انسخ:
#    - NEXT_PUBLIC_SUPABASE_URL
#    - NEXT_PUBLIC_SUPABASE_ANON_KEY
#    - SUPABASE_SERVICE_ROLE_KEY
```

**تشغيل قاعدة البيانات:**
```bash
npm run db:setup
```

#### 1.2 OpenAI API

```bash
# 1. انذهب إلى https://platform.openai.com
# 2. سجل أو اترقِّ إلى account مدفوع
# 3. أنشئ API Key جديد
# 4. انسخ: OPENAI_API_KEY
```

#### 1.3 Gumroad Setup

```bash
# 1. انذهب إلى https://gumroad.com
# 2. انشئ حساب
# 3. أنشئ 3 منتجات:
#    - Starter Plan (15 ريال)
#    - Pro Plan (35 ريال)
#    - Business Plan (99 ريال)
# 4. انسخ Product IDs
# 5. أنشئ Webhook:
#    - URL: https://yourdomain.com/api/webhooks/gumroad
#    - Events: purchase, refund, cancel_subscription
# 6. انسخ Webhook Secret
```

### المرحلة 2: إعداد البيئة المحلية

#### 2.1 Clone المشروع

```bash
git clone https://github.com/yourusername/botrix-saas.git
cd botrix-saas
```

#### 2.2 تثبيت المتطلبات

```bash
npm install
```

#### 2.3 إعداد متغيرات البيئة

```bash
cp .env.example .env.local
```

ثم أضف المتغيرات:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key

# OpenAI
OPENAI_API_KEY=sk-...

# App
JWT_SECRET=your-random-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Gumroad
GUMROAD_API_KEY=your_gumroad_api_key
GUMROAD_SECRET=your_webhook_secret
GUMROAD_STARTER_ID=product_id
GUMROAD_PRO_ID=product_id
GUMROAD_BUSINESS_ID=product_id
```

#### 2.4 اختبار محلي

```bash
npm run dev
# اذهب إلى http://localhost:3000
```

### المرحلة 3: النشر على Vercel

#### 3.1 إعداد Vercel

```bash
# تثبيت Vercel CLI
npm i -g vercel

# تسجيل الدخول
vercel login

# النشر الأول
vercel
```

#### 3.2 إضافة متغيرات البيئة

في Vercel Dashboard:
1. اذهب إلى Project Settings
2. اختر Environment Variables
3. أضف جميع المتغيرات من .env.local

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
OPENAI_API_KEY
JWT_SECRET
NEXT_PUBLIC_APP_URL=https://yourdomain.com
GUMROAD_API_KEY
GUMROAD_SECRET
GUMROAD_STARTER_ID
GUMROAD_PRO_ID
GUMROAD_BUSINESS_ID
```

#### 3.3 ربط Domain

في Vercel:
1. Project Settings → Domains
2. أضف domain الخاص بك
3. حدّث DNS records

### المرحلة 4: إعدادات ما بعد النشر

#### 4.1 تحديث Gumroad Webhook

```
في Gumroad:
Webhook URL: https://yourdomain.com/api/webhooks/gumroad
```

#### 4.2 تحديث Supabase CORS

في Supabase:
```
Settings → API → CORS
أضف: https://yourdomain.com
```

#### 4.3 أمان SSL/TLS

```bash
# تأكد من تفعيل HTTPS
# Vercel يفعّلها تلقائياً
```

### المرحلة 5: الاختبارات

#### 5.1 اختبار التسجيل
```
1. اذهب إلى /auth/signup
2. سجل حساب جديد
3. تحقق من البريد
4. اختبر تسجيل الدخول
```

#### 5.2 اختبار إنشاء بوت
```
1. في Dashboard
2. إنشاء بوت جديد
3. عرض Preview Mode
4. أنشئ البوت
5. جرب الرسائل
```

#### 5.3 اختبار الدفع
```
1. اختر خطة Starter
2. اذهب إلى Gumroad
3. استخدم بطاقة الاختبار:
   - 4242 4242 4242 4242
   - أي تاريخ انتهاء صلاحية مستقبلي
   - أي CVC
4. تحقق من تحديث الخطة
```

#### 5.4 اختبار Widget
```html
<!-- في موقع اختبار -->
<script>
  window.BotRix = {
    botId: 'your-bot-id',
    appUrl: 'https://yourdomain.com'
  };
</script>
<script src="https://yourdomain.com/widget/widget.js"></script>
```

### المرحلة 6: التحسينات الإضافية

#### 6.1 SEO

```
في next.config.js:
- sitemap.xml
- robots.txt
- تحسينات OpenGraph
```

#### 6.2 Analytics

```
أضف Google Analytics:
- NEXT_PUBLIC_GA_ID
```

#### 6.3 Email Notifications

```
استخدم Resend أو SendGrid:
- تأكيد الدفع
- تنبيهات الاستخدام
- أخبار جديدة
```

#### 6.4 Monitoring

```
أضف Sentry:
- SENTRY_DSN
- تتبع الأخطاء
```

### المرحلة 7: الصيانة الدورية

#### 7.1 النسخ الاحتياطية

```bash
# نسخ احتياطية Supabase:
# في لوحة Supabase → Backups
# اختر: Daily أو Weekly
```

#### 7.2 المراقبة

```
افحص بانتظام:
- استهلاك API
- استخدام قاعدة البيانات
- الأخطاء والتحذيرات
```

#### 7.3 التحديثات

```bash
# تحديث المكتبات
npm update

# فحص الثغرات الأمنية
npm audit
npm audit fix
```

## دليل استكشاف الأخطاء

### مشكلة: Webhook لا يعمل

```
✓ تحقق من:
  - رابط الـ Webhook صحيح
  - Secret مطابق
  - Gumroad يرسل الـ webhook
  - Logs في Vercel
```

### مشكلة: OpenAI API تجاوزت الحد

```
✓ الحل:
  - رفع حد الـ Rate Limit في OpenAI
  - إضافة الدفع للحساب
  - فحص استهلاك API
```

### مشكلة: قاعدة البيانات بطيئة

```
✓ التحسينات:
  - أضف indexes على الأعمدة الشائعة
  - استخدم connection pooling
  - فعّل caching
```

### مشكلة: خطأ في الدفع

```
✓ تحقق من:
  - متغيرات Gumroad صحيحة
  - التاريخ الصحيح
  - الاتصال الآمن (HTTPS)
  - Logs في Vercel
```

## الأوامر المهمة

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Linting
npm run lint

# Database Setup
npm run db:setup

# Deploy to Vercel
vercel --prod
```

## Checklist النشر النهائي

```
□ جميع المتغيرات موجودة
□ قاعدة البيانات مُنشأة
□ Gumroad مُعد بشكل صحيح
□ Widget يعمل بشكل صحيح
□ الرسائل تُحفظ بشكل صحيح
□ الدفع يعمل
□ الترقية تعمل
□ Webhook تعمل
□ SSL/HTTPS مفعّل
□ DNS محدّث
□ Email يعمل
□ Analytics مفعّل
□ Backups مُفعّلة
□ Monitoring في المكان
□ Documentation محدّثة
```

---

**نصيحة:** احفظ جميع المفاتيح والكلمات السرية في مكان آمن! 🔐
