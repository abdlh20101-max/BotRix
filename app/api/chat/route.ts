import { OpenAI } from 'openai';
import { NextRequest, NextResponse } from 'next/server';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { userMessage, botPrompt, conversationHistory } = await req.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const messages: any[] = [
      {
        role: 'system',
        content: botPrompt || 'You are a helpful AI assistant.',
      },
    ];

    if (conversationHistory && Array.isArray(conversationHistory)) {
      conversationHistory.forEach((msg: any) => {
        if (msg.role && msg.content) {
          messages.push({
            role: msg.role,
            content: msg.content,
          });
        }
      });
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage =
      completion.choices[0].message.content ||
      'Sorry, I could not generate a response.';

    return NextResponse.json({
      message: assistantMessage,
    });
  } catch (error: any) {
    console.error('OpenAI Error:', error);
    return NextResponse.json(
      { error: error.message || 'Error generating response' },
      { status: 500 }
    );
  }
}
