import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ChatCompletionParams {
  systemPrompt: string;
  userMessage: string;
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
  temperature?: number;
  maxTokens?: number;
}

export interface MarketingGenerationParams {
  topic: string;
  audience?: string;
  tone?: string;
}

/**
 * Generate a response from OpenAI based on system prompt and user message
 */
export async function generateBotResponse(params: ChatCompletionParams) {
  try {
    const messages: any[] = [];

    // Add conversation history if provided
    if (params.conversationHistory && params.conversationHistory.length > 0) {
      messages.push(...params.conversationHistory);
    }

    // Add current message
    messages.push({
      role: 'user',
      content: params.userMessage,
    });

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: params.systemPrompt,
        },
        ...messages,
      ],
      temperature: params.temperature || 0.7,
      max_tokens: params.maxTokens || 500,
    });

    const response = completion.choices[0]?.message?.content || '';
    const tokensUsed = completion.usage?.total_tokens || 0;

    return {
      success: true,
      response,
      tokensUsed,
    };
  } catch (error) {
    console.error('OpenAI Error:', error);
    return {
      success: false,
      response: 'عذراً، حدث خطأ في معالجة رسالتك. يرجى المحاولة لاحقاً.',
      tokensUsed: 0,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate preview responses for the bot
 */
export async function generatePreviewResponses(
  systemPrompt: string,
  sampleQuestions: string[]
) {
  try {
    const responses = await Promise.all(
      sampleQuestions.map(async (question) => {
        const result = await generateBotResponse({
          systemPrompt,
          userMessage: question,
        });
        return result.response;
      })
    );

    return {
      success: true,
      responses,
    };
  } catch (error) {
    console.error('Preview generation error:', error);
    return {
      success: false,
      responses: [],
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate TikTok content
 */
export async function generateTikTokContent(topic: string, count = 5) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت خبير في إنشاء محتوى TikTok جذاب وفعال. قم بإنشاء ${count} أفكار محتوى فريدة وممتعة عن: ${topic}
        كل فكرة يجب أن تكون قصيرة (تحت 200 حرف) وجذابة وقابلة للفيروس.`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} أفكار محتوى TikTok عن: ${topic}`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('TikTok content generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate Instagram content
 */
export async function generateInstagramContent(topic: string, count = 5) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت خبير في إنشاء محتوى إنستجرام احترافي وجذاب. قم بإنشاء ${count} نصوص إنستجرام فعالة عن: ${topic}
        يجب أن تتضمن: النص الرئيسي + استراتيجية الصورة + الأول 150 حرف.`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} نصوص إنستجرام عن: ${topic}`,
        },
      ],
      max_tokens: 2000,
      temperature: 0.75,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('Instagram content generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate X (Twitter) content
 */
export async function generateXContent(topic: string, count = 5) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت خبير في إنشاء محتوى X (تويتر) مؤثر وجذاب. قم بإنشاء ${count} تغريدات ذكية عن: ${topic}
        كل تغريدة يجب أن تكون تحت 280 حرف وتتضمن hashtag واحد.`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} تغريدات عن: ${topic}`,
        },
      ],
      max_tokens: 1500,
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('X content generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate video scripts
 */
export async function generateVideoScripts(topic: string, count = 3) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت كاتب سكريبت احترافي. قم بإنشاء ${count} سكريبتات فيديو قصيرة (30-60 ثانية) عن: ${topic}
        كل سكريبت يجب أن يتضمن: الفكرة الرئيسية + الحوار + الحركات المقترحة.`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} سكريبتات فيديو قصيرة عن: ${topic}`,
        },
      ],
      max_tokens: 2500,
      temperature: 0.75,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('Video script generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate hashtags
 */
export async function generateHashtags(topic: string, count = 20) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت خبير في استراتيجية الهاشتاقات. قم بإنشاء ${count} هاشتاق فعال وذو صلة بـ: ${topic}
        الهاشتاقات يجب أن تكون مختلطة (شهيرة + متخصصة + طويلة الذيل).`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} هاشتاق فعال عن: ${topic}`,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('Hashtags generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate campaign ideas
 */
export async function generateCampaignIdeas(topic: string, count = 5) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت خبير تسويق استراتيجي. قم بإنشاء ${count} أفكار حملات تسويقية مبتكرة عن: ${topic}
        كل فكرة يجب أن تتضمن: اسم الحملة + الهدف + المنصات + الجمهور المستهدف + المدة المقترحة.`,
        },
        {
          role: 'user',
          content: `أنشئ ${count} أفكار حملات تسويقية عن: ${topic}`,
        },
      ],
      max_tokens: 2000,
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('Campaign ideas generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Generate weekly publishing schedule
 */
export async function generateWeeklySchedule(topic: string) {
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `أنت مخطط محتوى محترف. قم بإنشاء جدول نشر أسبوعي منظم عن: ${topic}
        الجدول يجب أن يتضمن: اليوم + المنصة + نوع المحتوى + وقت النشر الأمثل + الملاحظات.`,
        },
        {
          role: 'user',
          content: `أنشئ جدول نشر أسبوعي عن: ${topic}`,
        },
      ],
      max_tokens: 2000,
      temperature: 0.7,
    });

    const content = completion.choices[0]?.message?.content || '';
    return {
      success: true,
      content,
    };
  } catch (error) {
    console.error('Weekly schedule generation error:', error);
    return {
      success: false,
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

export default openai;
