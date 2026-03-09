# 📊 BUSINESS LOGIC - شرح العمليات التجارية

## 1. 🔄 رحلة المستخدم (User Journey)

### التسجيل والدخول

```
زائر جديد
    ↓
Landing Page (/page.tsx)
    ↓
زر "ابدأ الآن" → /auth/signup
    ↓
تعبئة نموذج التسجيل
    ↓
التحقق من البريد
    ↓
تسجيل حساب جديد في Supabase
    ↓
إنشاء JWT Token
    ↓
تحويل للـ Dashboard
    ↓
حساب مجاني تلقائياً (Free Plan)
```

### إنشاء بوت جديد

```
في Dashboard
    ↓
زر "إنشاء بوت جديد"
    ↓
ملء النموذج:
  - اسم البوت
  - الوصف
  - النبرة (Tone)
  - اللغة
  - رسالة الترحيب
  - System Prompt (اختياري)
    ↓
عرض PREVIEW MODE ← يعرض:
  - شكل البوت
  - نبرة الرد
  - 3 ردود تجريبية
  - شكل الـ Widget
    ↓
إذا أعجب → "إنشاء البوت"
    ↓
فحص حد البوتات:
  - إذا وصل الحد ← "أرقّ خطتك"
  - إذا لم يصل ← متابعة
    ↓
إنشاء البوت في Database
    ↓
توليد Bot ID فريد
    ↓
توليد Widget Code
    ↓
حفظ في Supabase
    ↓
عرض شاشة النجاح مع:
  - أيقونة نسخ Widget Code
  - رابط الإعدادات
```

## 2. 💳 رحلة الاشتراك (Subscription Journey)

### خطط الاشتراك

```
┌─────────────────────────────────────────────────────┐
│                  SUBSCRIPTIONS                      │
├──────────┬──────────┬──────────┬──────────┬─────────┤
│  Free    │ Starter  │   Pro    │ Business │ Custom  │
├──────────┼──────────┼──────────┼──────────┼─────────┤
│ مجاني    │ 15 ريال │ 35 ريال │ 99 ريال │ تخصيص   │
│ 50 رسالة │ 500      │ 3000     │ غير محدود
│ 1 بوت    │ 3        │ 10       │ غير محدود
│ 1 ملف    │ 5        │ 20       │ غير محدود
└──────────┴──────────┴──────────┴──────────┴─────────┘
```

### عملية الترقية

```
في Dashboard → "الخطط"
    ↓
عرض الخطط الثلاث المدفوعة
    ↓
اختيار خطة → "اشترك الآن"
    ↓
إعادة التوجيه إلى Gumroad
    ↓
الدفع الآمن عبر Gumroad
    ↓
Gumroad يرسل Webhook
    ↓
التحقق من التوقيع
    ↓
استخراج بريد المستخدم والخطة
    ↓
البحث عن المستخدم في Supabase
    ↓
تحديث Subscription:
  - subscription_plan = 'starter|pro|business'
  - subscription_status = 'active'
  - subscription_end_date = +30 يوم
  - message_quota = الحد الجديد
  - message_used = 0 (إعادة تعيين)
  - bot_limit = الحد الجديد
  - file_limit = الحد الجديد
    ↓
حفظ سجل الدفع
    ↓
إرسال بريد تأكيد
    ↓
تحويل المستخدم للـ Dashboard
```

### التجديد التلقائي

```
في كل 30 يوم (يوم انتهاء الاشتراك)
    ↓
فحص: subscription_end_date < NOW()
    ↓
إذا انتهى → subscription_status = 'expired'
    ↓
إعادة المستخدم للـ Free Plan:
  - subscription_plan = 'free'
  - message_quota = 50
  - bot_limit = 1
  - file_limit = 1
    ↓
إرسال تنبيه للمستخدم
    ↓
عرض رسالة "هل تريد التجديد؟"
```

### إلغاء الاشتراك (Refund)

```
Gumroad يرسل webhook refund
    ↓
التحقق من البريد
    ↓
البحث عن المستخدم
    ↓
تحديث:
  - subscription_status = 'cancelled'
  - subscription_plan = 'free'
  - إعادة جميع الحدود للـ Free
    ↓
حذف البوتات الإضافية (إن وجدت)
    ↓
تقليل رسائل مستقبلية إلى 50
```

## 3. 🤖 رحلة البوت (Bot Journey)

### استقبال الرسالة

```
المستخدم يكتب رسالة في Widget
    ↓
JavaScript يجمع البيانات:
  - botId
  - message
  - sessionId
  - userId
    ↓
POST /api/chat
    ↓
فحص Quota:
  - هل message_used < message_quota؟
  - إذا لا → 429 error
  - إذا نعم → متابعة
    ↓
استدعاء OpenAI API:
  - systemPrompt
  - userMessage
  - maxTokens = 500
    ↓
OpenAI يرد بـ Response
    ↓
فحص النجاح
    ↓
حفظ الرسالة في Database
    ↓
تحديث message_used += tokens
    ↓
تحديث message_count للبوت
    ↓
إرسال Response للـ Widget
    ↓
Widget يعرض الرد
```

### معادلة الاستهلاك

```
كل 4 أحرف = تقريباً 1 token

الرسالة الوارد: 100 حرف = 25 token
الرسالة الصادرة: 200 حرف = 50 token
───────────────────────────────
المجموع: 75 token
```

### حد الرسائل

```
في Dashboard:
  - عرض شريط التقدم
  - message_used / message_quota
  - 30 / 50 رسالة المتبقي

عند الوصول 100%:
  - عرض رسالة: "لقد تجاوزت الحد"
  - اقتراح ترقية الخطة
  - زر "أرقِّ خطتك"
```

## 4. 🎯 رحلة Preview Mode

### عملية الـ Preview

```
المستخدم يعبئ نموذج البوت
    ↓
يختار "عرض المعاينة"
    ↓
POST /api/bot/preview
    ↓
إرسال:
  - botName
  - description
  - systemPrompt
  - tone
  - language
    ↓
OpenAI يولد 3 ردود عينة:
  1. "ما هي خدمتك؟"
  2. "كيف يمكنني الاستخدام؟"
  3. "ما السعر؟"
    ↓
عرض في Modal:
  ┌────────────────────────┐
  │  Preview Mode          │
  ├────────────────────────┤
  │ اسم البوت: [botName]   │
  │ الوصف: [description]   │
  │ النبرة: [tone]         │
  ├────────────────────────┤
  │ ردود العينة:           │
  │ 1. Response 1          │
  │ 2. Response 2          │
  │ 3. Response 3          │
  ├────────────────────────┤
  │ شكل Widget:            │
  │ [Widget Preview]       │
  ├────────────────────────┤
  │ [إنشاء] [عدل]         │
  └────────────────────────┘
    ↓
إذا أعجب → إنشاء البوت
إذا لا → تعديل النموذج
```

## 5. 📱 رحلة Widget (تضمين البوت)

### كود التضمين

```html
<!-- في أي موقع ويب -->
<script>
  window.BotRix = {
    botId: 'uuid-here',
    appUrl: 'https://botrix.app'
  };
</script>
<script src="https://botrix.app/widget/widget.js"></script>
```

### تحميل Widget

```
1. تحميل widget.js
2. قراءة إعدادات BotRix من window
3. إنجاز الأنماط (CSS)
4. إنشاء HTML
5. إضافة Event Listeners
6. اظهار في أسفل الصفحة (bottom-right)
7. في انتظار الرسائل
```

### الرسالة من Widget

```
User Types: "مرحباً"
    ↓
JavaScript intercepts
    ↓
POST /api/chat
{
  botId: "...",
  message: "مرحباً",
  userId: "botrix_..." (session ID)
}
    ↓
Server processes
    ↓
Response JSON
{
  success: true,
  response: "مرحباً! كيف حالك؟",
  tokensUsed: 15
}
    ↓
Widget displays response
    ↓
Message saved to DB
```

## 6. 🎨 رحلة AI Auto-Marketer

### توليد المحتوى

```
في Admin Panel
    ↓
اختيار "AI Auto-Marketer"
    ↓
إدخال الموضوع: "منتج جديد"
    ↓
اختيار نوع المحتوى:
  ☐ TikTok Content
  ☐ Instagram Content
  ☐ X (Twitter) Content
  ☐ Video Scripts
  ☐ Hashtags
  ☐ Campaign Ideas
  ☐ Weekly Schedule
    ↓
POST /api/marketing/generate
{
  type: "tiktok|instagram|x|video_scripts|hashtags|campaign_ideas|weekly_schedule",
  topic: "منتج جديد",
  userId: "admin_id"
}
    ↓
OpenAI يولد محتوى مخصص
    ↓
عرض المحتوى في محرر
    ↓
نسخ أو تحميل
    ↓
(بدون نشر تلقائي)
```

### أنواع المحتوى

```
1. TikTok: 5 أفكار محتوى (تحت 200 حرف)
2. Instagram: 5 نصوص + استراتيجية صورة
3. X: 5 تغريدات (تحت 280 حرف) + Hashtag
4. Video Scripts: 3 سكريبتات (30-60 ثانية)
5. Hashtags: 20 هاشتاق متنوعة
6. Campaign Ideas: 5 حملات مع تفاصيل
7. Weekly Schedule: جدول 7 أيام مع أوقات النشر
```

## 7. 🔐 رحلة Webhook (معالجة الدفع)

### Gumroad Webhook

```
Gumroad Event
    ↓
POST /api/webhooks/gumroad
    ↓
Headers Include:
  x-gumroad-signature: HMAC-SHA256
    ↓
التحقق من التوقيع:
  hash = HMAC-SHA256(body, secret)
  ↓
إذا صحيح → معالجة
إذا خطأ → 401 Unauthorized
    ↓
فحص النوع:
  ├─ purchase → تفعيل اشتراك
  ├─ refund → إلغاء اشتراك
  └─ other → تجاهل
    ↓
البحث عن المستخدم بالبريد
    ↓
تحديث قاعدة البيانات
    ↓
إرسال البريد التأكيدي
    ↓
إرسال Response 200 OK
```

## 8. 📊 الإحصائيات والتحليلات

### Dashboard Analytics

```
المقاييس المهمة:
  - إجمالي الرسائل اليوم
  - الرسائل المتبقية
  - أفضل بوت
  - آخر الرسائل
  - استهلاك الـ API
  - عدد الزيارات
```

### Admin Panel Stats

```
إحصائيات إدارية:
  - إجمالي المستخدمين
  - إجمالي البوتات
  - الاشتراكات النشطة
  - إجمالي الإيرادات
  - الرسائل اليومية
  - معدل الاستخدام
```

## 9. 🔄 الأتمتة والجدولة

### مهام مجدولة

```
كل 1 ساعة:
  - فحص الاشتراكات المنتهية
  - تحديث الحالات إلى 'expired'

كل يوم:
  - حسابات الإيرادات اليومية
  - تنظيف البيانات القديمة

كل 7 أيام:
  - توليد التقارير الأسبوعية
  - إرسال الملخصات للمستخدمين
```

## 10. 🚫 معالجة الأخطاء

### السيناريوهات المتوقعة

```
1. تجاوز الحد (429):
   Response: "لقد تجاوزت حد الرسائل الشهري"

2. بوت غير موجود (404):
   Response: "البوت غير موجود"

3. خطأ API (500):
   Response: "عذراً، حدث خطأ في معالجة رسالتك"

4. خطأ Webhook (401):
   Log: "Invalid signature"
   Response: 401 Unauthorized

5. ملف كبير (413):
   Response: "الملف كبير جداً"
```

---

**آخر تحديث:** 2024
