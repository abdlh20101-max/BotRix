import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Store messages in memory (في الإنتاج استخدم Supabase)
let adminMessages: any[] = [];

export async function GET(req: NextRequest) {
  try {
    const token = req.headers.get('Authorization')?.replace('Bearer ', '');
    const adminToken = localStorage?.getItem?.('admin_token');

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      messages: adminMessages,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Error fetching messages' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { message, sender } = await req.json();

    // حفظ رسالة المستخدم
    const userMessage = {
      id: Date.now(),
      text: message,
      sender: sender,
      type: 'user',
      timestamp: new Date(),
    };

    adminMessages.push(userMessage);

    // إنشاء رد آلي من AI
    let aiResponse = '';

    if (sender === 'admin') {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `أنت مساعد فريق التسويق والدعم لـ BotRix. تساعد الإدارة في:
            - الإجابة على الأسئلة
            - إعطاء نصائح تسويقية
            - مساعدة في التخطيط
            استجب باللغة العربية بشكل احترافي.`,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      aiResponse = completion.choices[0].message.content || '';
    }

    // حفظ رد الـ AI
    if (aiResponse) {
      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        type: 'ai',
        timestamp: new Date(),
      };

      adminMessages.push(aiMessage);
    }

    return NextResponse.json({
      message: userMessage,
      aiResponse: aiResponse,
    });
  } catch (error: any) {
    console.error('Admin Messages Error:', error);
    return NextResponse.json(
      { error: error.message || 'خطأ في معالجة الرسالة' },
      { status: 500 }
    );
  }
}
