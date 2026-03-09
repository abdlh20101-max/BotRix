import { OpenAI } from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MARKETING_PROMPTS: { [key: string]: string } = {
  instagram: `أنت متخصص في كتابة محتوى إنستقرام جذاب. اكتب منشور إنستقرام احترافي وجذاب مع هاشتاغات مناسبة. يجب أن يكون:
    - جذاب وممتع
    - يحتوي على Call-to-Action واضح
    - مناسب للإنستقرام
    - يتضمن إيموجيات ملائمة`,
  
  tiktok: `أنت متخصص في محتوى TikTok. اكتب نص لفيديو TikTok فيروسي وجذاب يحتوي على:
    - جملة افتتاحية قوية
    - Story مشوق
    - Call-to-Action في النهاية
    - مناسب للجيل الشاب`,
  
  twitter: `أنت متخصص في تويتر. اكتب تغريدة أو مجموعة تغريدات احترافية تتضمن:
    - جملة قوية وواضحة
    - معلومات قيمة
    - هاشتاغات ذات صلة
    - مناسبة للمحترفين`,
  
  linkedin: `أنت متخصص في LinkedIn. اكتب منشور احترافي يحتوي على:
    - تجربة شخصية أو درس مستفاد
    - نصائح قيمة للمجال
    - صيغة احترافية
    - تشجيع على التفاعل`,
  
  email: `أنت متخصص في كتابة رسائل تسويقية فعالة. اكتب بريد إلكتروني تسويقي يحتوي على:
    - سطر الموضوع جذاب
    - مقدمة قوية
    - المحتوى الرئيسي
    - Call-to-Action واضح
    - التوقيع المهني`,
  
  blog: `أنت كاتب محتوى متخصص. اكتب مقالة بلوج احترافية تتضمن:
    - عنوان جذاب
    - مقدمة قوية
    - نقاط رئيسية واضحة
    - خاتمة قوية
    - دعوة للعمل`,
  
  ad: `أنت متخصص في الإعلانات الرقمية. اكتب نص إعلان فعال يحتوي على:
    - عنوان قوي
    - فائدة واضحة
    - Urgency
    - Call-to-Action قوي`,
  
  description: `أنت متخصص في وصف المنتجات. اكتب وصف منتج احترافي يتضمن:
    - الميزات الرئيسية
    - الفوائد
    - الفئة المستهدفة
    - دعوة للشراء`,
};

export async function POST(req: NextRequest) {
  try {
    const { contentType, prompt, adminEmail } = await req.json();

    // التحقق من Admin
    if (adminEmail !== 'xbotrix@gmail.com') {
      return NextResponse.json(
        { error: 'غير مصرح' },
        { status: 401 }
      );
    }

    if (!prompt.trim()) {
      return NextResponse.json(
        { error: 'الرجاء إدخال وصف المحتوى' },
        { status: 400 }
      );
    }

    const systemPrompt = MARKETING_PROMPTS[contentType] || MARKETING_PROMPTS.instagram;
    const userPrompt = `${systemPrompt}\n\nالمحتوى المطلوب: ${prompt}`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'أنت متخصص في إنشاء محتوى تسويقي احترافي وجذاب لجميع المنصات.',
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 1000,
    });

    const content = completion.choices[0].message.content || 'لم يتم إنشاء محتوى';

    return NextResponse.json({
      content,
      contentType,
    });
  } catch (error: any) {
    console.error('Marketing API Error:', error);
    return NextResponse.json(
      { error: error.message || 'خطأ في إنشاء المحتوى' },
      { status: 500 }
    );
  }
}
