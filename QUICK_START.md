# ⚡ دليل البدء السريع - BotRix

## في 5 دقائق فقط!

### الخطوة 1: تثبيت المتطلبات

```bash
npm install
```

### الخطوة 2: إعداد متغيرات البيئة

```bash
cp .env.example .env.local
```

عدّل الملف وأضف:
- `NEXT_PUBLIC_SUPABASE_URL` - من Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - من Supabase
- `SUPABASE_SERVICE_ROLE_KEY` - من Supabase
- `OPENAI_API_KEY` - من OpenAI (sk-...)
- `JWT_SECRET` - أي كلمة عشوائية مثل: `random-secret-123`
- `NEXT_PUBLIC_APP_URL` - `http://localhost:3000`
- `GUMROAD_SECRET` - مؤقتاً: `test-secret`

### الخطوة 3: تشغيل محلياً

```bash
npm run dev
```

اذهب إلى: **http://localhost:3000** ✅

## 🎯 ما الذي تراه؟

✅ **Landing Page** - كاملة وجاهزة للإنتاج  
✅ **Widget في الأسفل** - جاهز للاختبار  
✅ **Pricing Section** - عرض الخطط  
✅ **Newsletter** - اشتراك بريدي  

## 🚀 الخطوة التالية: النشر على Vercel

```bash
# تثبيت Vercel CLI
npm i -g vercel

# النشر
vercel
```

ثم أضف متغيرات البيئة في لوحة Vercel.

## 📁 الملفات المهمة

| الملف | الوصف |
|------|-------|
| `app/page.tsx` | Landing Page |
| `app/api/chat/route.ts` | API معالجة الرسائل |
| `lib/openai.ts` | تكامل OpenAI |
| `public/widget/widget.js` | Widget القابل للتضمين |
| `scripts/database.sql` | SQL لإنشاء الجداول |

## 🔧 الخطوات الإضافية

### إنشاء البيانات في Supabase

```bash
# اذهب إلى Supabase SQL Editor
# انسخ محتوى scripts/database.sql
# الصقه وشغّل
```

### الدفع عبر Gumroad

1. اذهب إلى https://gumroad.com
2. أنشئ 3 منتجات (Starter, Pro, Business)
3. أضف Product IDs في .env.local
4. أنشئ Webhook يشير إلى `/api/webhooks/gumroad`

### اختبار Widget

```html
<!-- في أي HTML -->
<script>
  window.BotRix = {
    botId: 'any-uuid',
    appUrl: 'http://localhost:3000'
  };
</script>
<script src="http://localhost:3000/widget/widget.js"></script>
```

## 🎓 الموارد

- 📖 [README.md](./README.md) - شرح شامل
- 📊 [BUSINESS_LOGIC.md](./BUSINESS_LOGIC.md) - العمليات التجارية
- 🚀 [DEPLOYMENT.md](./DEPLOYMENT.md) - دليل النشر الكامل
- 📋 [SUMMARY.md](./SUMMARY.md) - ملخص الملفات

## ❓ مشاكل شائعة

**مشكلة:** OpenAI API key خطأ  
**الحل:** تحقق من API key من https://platform.openai.com

**مشكلة:** Supabase connection خطأ  
**الحل:** تحقق من URLs و Keys في .env.local

**مشكلة:** Widget لا يظهر  
**الحل:** افحص console للأخطاء

## 🎉 مبروك!

أنت الآن مستعد لبدء تطوير BotRix! 🚀

---

**للمزيد من المساعدة، اقرأ [DEPLOYMENT.md](./DEPLOYMENT.md)**
