export const SUBSCRIPTIONS = {
  free: {
    name: 'Free',
    price: 0,
    messageQuota: 50,
    botLimit: 1,
    fileLimit: 1,
    features: [
      'بوت واحد مجاني',
      '50 رسالة شهرية',
      'ملف واحد',
      'دعم أساسي',
    ],
  },
  starter: {
    name: 'Starter',
    price: 15,
    currency: 'SAR',
    messageQuota: 500,
    botLimit: 3,
    fileLimit: 5,
    features: [
      '3 بوتات',
      '500 رسالة شهرية',
      '5 ملفات',
      'دعم الأولويات',
      'تحليلات أساسية',
    ],
  },
  pro: {
    name: 'Pro',
    price: 35,
    currency: 'SAR',
    messageQuota: 3000,
    botLimit: 10,
    fileLimit: 20,
    features: [
      '10 بوتات',
      '3000 رسالة شهرية',
      '20 ملف',
      'دعم VIP',
      'تحليلات متقدمة',
      'AI Auto-Marketer',
      'إحصائيات مفصلة',
    ],
  },
  business: {
    name: 'Business',
    price: 99,
    currency: 'SAR',
    messageQuota: 999999,
    botLimit: 999999,
    fileLimit: 999999,
    features: [
      'رسائل غير محدودة',
      'بوتات غير محدودة',
      'ملفات غير محدودة',
      'دعم 24/7',
      'تحليلات في الوقت الفعلي',
      'AI Auto-Marketer متقدم',
      'API مخصص',
      'مدير حساب مخصص',
    ],
  },
};

export const BOT_TONES = [
  { value: 'formal', label: 'رسمي' },
  { value: 'casual', label: 'ودود' },
  { value: 'friendly', label: 'صديقي' },
  { value: 'professional', label: 'احترافي' },
  { value: 'technical', label: 'تقني' },
];

export const LANGUAGES = [
  { value: 'ar', label: 'العربية' },
  { value: 'en', label: 'English' },
  { value: 'fr', label: 'Français' },
  { value: 'es', label: 'Español' },
  { value: 'de', label: 'Deutsch' },
];

export const FILE_TYPES = ['pdf', 'txt', 'docx'];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const SAMPLE_QUESTIONS = [
  'ما هي خدمتك؟',
  'كيف يمكنني الاستخدام؟',
  'ما السعر؟',
];

export const WIDGET_COLORS = {
  light: {
    bg: '#ffffff',
    text: '#000000',
    button: '#00d4ff',
  },
  dark: {
    bg: '#1a1a1a',
    text: '#ffffff',
    button: '#00d4ff',
  },
};

export const API_ENDPOINTS = {
  bot: '/api/bot',
  messages: '/api/messages',
  files: '/api/files',
  preview: '/api/preview',
  marketing: '/api/marketing',
  webhooks: '/api/webhooks',
  admin: '/api/admin',
};

export const ERROR_MESSAGES = {
  QUOTA_EXCEEDED: 'لقد تجاوزت حد الرسائل الشهري',
  BOT_LIMIT: 'لقد وصلت إلى حد البوتات',
  FILE_LIMIT: 'لقد وصلت إلى حد الملفات',
  UNAUTHORIZED: 'غير مصرح',
  NOT_FOUND: 'لم يتم العثور عليه',
  INVALID_FILE: 'نوع ملف غير صحيح',
  FILE_TOO_LARGE: 'الملف كبير جداً',
};

export const SUCCESS_MESSAGES = {
  BOT_CREATED: 'تم إنشاء البوت بنجاح',
  BOT_UPDATED: 'تم تحديث البوت بنجاح',
  BOT_DELETED: 'تم حذف البوت بنجاح',
  FILE_UPLOADED: 'تم رفع الملف بنجاح',
  SUBSCRIPTION_UPDATED: 'تم تحديث الاشتراك بنجاح',
};
