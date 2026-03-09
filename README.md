# 🤖 BotRix - منصة إنشاء بوتات ذكية

منصة **SaaS** متكاملة لإنشاء بوتات ذكية مدعومة بـ **OpenAI** بدون الحاجة لكود.

## ✨ المميزات

- 🤖 **ذكاء اصطناعي قوي** - مدعوم بـ OpenAI GPT-3.5
- ⚡ **سرعة فورية** - استجابات فوراً
- 📊 **تحليلات شاملة** - تابع أداء بوتك
- 🎨 **تخصيص كامل** - غير النبرة والألوان والنصوص
- 📁 **معرفة مخصصة** - أرفع ملفات PDF و DOCX
- 🚀 **تكامل سهل** - أضف البوت لموقعك بسطر كود واحد
- 💳 **نظام دفع متطور** - Gumroad و LemonSqueezy جاهزان
- 📱 **واجهة Dark Mode** - تصميم عصري وجذاب
- 🎯 **AI Auto-Marketer** - توليد محتوى تسويقي ذكي

## 🚀 البدء السريع

### المتطلبات

- Node.js 18+ أو أحدث
- npm أو yarn أو pnpm
- Supabase account
- OpenAI API key
- Gumroad account (للدفع)

### التثبيت

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/botrix-saas.git
   cd botrix-saas
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   ثم قم بملء المتغيرات:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   OPENAI_API_KEY=your_openai_api_key
   JWT_SECRET=your_jwt_secret
   GUMROAD_API_KEY=your_gumroad_api_key
   GUMROAD_SECRET=your_gumroad_webhook_secret
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Setup database**
   ```bash
   npm run db:setup
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

   الموقع سيكون متاح على: `http://localhost:3000`

## 📁 هيكل المشروع

```
botrix-saas/
├── app/
│   ├── api/                    # API Routes
│   │   ├── chat/              # معالجة الرسائل
│   │   ├── bot/               # إدارة البوتات
│   │   ├── marketing/         # AI Auto-Marketer
│   │   └── webhooks/          # Gumroad Webhooks
│   ├── components/            # React Components
│   ├── dashboard/             # لوحة التحكم
│   ├── admin/                 # Admin Panel
│   ├── globals.css            # الأنماط العامة
│   ├── layout.tsx             # Layout الرئيسي
│   └── page.tsx               # Landing Page
├── lib/
│   ├── supabase.ts           # Supabase client & queries
│   ├── openai.ts             # OpenAI integration
│   ├── auth.ts               # Authentication logic
│   ├── constants.ts          # Constants & Configs
│   └── utils.ts              # Helper functions
├── types/
│   └── index.ts              # TypeScript types
├── public/
│   └── widget/
│       └── widget.js         # Embeddable Widget
├── scripts/
│   ├── database.sql          # Database schema
│   └── setup-database.js     # Setup script
├── .env.example              # Environment template
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🔧 خطط الاشتراك

| الخطة | السعر | رسائل | بوتات | ملفات |
|------|------|-------|-------|-------|
| **Free** | مجاني | 50 | 1 | 1 |
| **Starter** | 15 ريال | 500 | 3 | 5 |
| **Pro** | 35 ريال | 3000 | 10 | 20 |
| **Business** | 99 ريال | غير محدود | غير محدود | غير محدود |

## 🔌 دمج الـ Widget

أضف سطر واحد فقط لموقعك:

```html
<!-- في رأس الصفحة (Head) -->
<script>
  window.BotRix = {
    botId: 'your-bot-id',
    appUrl: 'https://botrix.app'
  };
</script>
<script src="https://botrix.app/widget/widget.js"></script>
```

## 🎯 AI Auto-Marketer

توليد محتوى تسويقي ذكي تلقائياً:
- محتوى TikTok
- محتوى Instagram
- محتوى X (Twitter)
- سكريبتات فيديو قصيرة
- هاشتاقات استراتيجية
- أفكار حملات تسويقية
- جدول نشر أسبوعي

## 💳 نظام الدفع

### Gumroad (المرحلة الأولى)
```javascript
POST /api/webhooks/gumroad
```

يعالج:
- شراء الخطط
- تفعيل الاشتراكات
معالجة الاسترجاعات

### LemonSqueezy (جاهز للإضافة)
```javascript
POST /api/webhooks/lemonsqueezy
```

## 🔐 الأمان

- JWT tokens للمصادقة
- Row Level Security (RLS) في Supabase
- HTTPS فقط في الإنتاج
- توثيق Webhook
- تشفير كلمات السر

## 📊 API Endpoints

### البوتات
- `POST /api/bot/create` - إنشاء بوت
- `GET /api/bot/:id` - الحصول على بوت
- `PUT /api/bot/:id` - تحديث بوت
- `DELETE /api/bot/:id` - حذف بوت

### الرسائل
- `POST /api/chat` - إرسال رسالة

### المحتوى التسويقي
- `POST /api/marketing/generate` - توليد محتوى

### Webhooks
- `POST /api/webhooks/gumroad` - Gumroad webhook
- `POST /api/webhooks/lemonsqueezy` - LemonSqueezy webhook

## 🚀 النشر على Vercel

```bash
# ربط المشروع بـ Vercel
vercel

# أو من خلال الموقع
# https://vercel.com/new
```

**متغيرات البيئة المطلوبة:**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `OPENAI_API_KEY`
- `JWT_SECRET`
- `GUMROAD_API_KEY`
- `GUMROAD_SECRET`
- `NEXT_PUBLIC_APP_URL`

## 📝 التطوير

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Linting
npm run lint
```

## 🎨 التخصيص

### تغيير الألوان

عدّل `tailwind.config.ts`:
```typescript
colors: {
  brand: {
    primary: '#00d4ff',
    secondary: '#0099cc',
    accent: '#ff6b9d',
  },
}
```

### إضافة لغات

عدّل `lib/constants.ts`:
```typescript
export const LANGUAGES = [
  { value: 'ar', label: 'العربية' },
  { value: 'en', label: 'English' },
  // أضف لغات جديدة هنا
];
```

## 📚 الموارد

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🐛 البلاغ عن الأخطاء

إذا وجدت خطأ، يرجى فتح issue جديدة على GitHub مع:
- وصف تفصيلي للمشكلة
- خطوات إعادة الإنتاج
- الخطأ/الرسالة

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License. انظر `LICENSE` للتفاصيل.

## 👥 المساهمة

نرحب بالمساهمات! يرجى:
1. Fork المشروع
2. إنشاء فرع جديد (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push للفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## 📧 التواصل

- البريد الإلكتروني: support@botrix.app
- الموقع: https://botrix.app
- Twitter: @BotRix

---

**Powered by BotRix** ✨
