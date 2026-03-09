import { NextRequest, NextResponse } from 'next/server';
import { generatePreviewResponses } from '@/lib/openai';
import { SAMPLE_QUESTIONS } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    const {
      name,
      description,
      tone,
      language,
      welcomeMessage,
      systemPrompt,
    } = await request.json();

    // Validation
    if (!name || !description || !systemPrompt || !tone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate sample responses
    const { success, responses, error } = await generatePreviewResponses(
      systemPrompt,
      SAMPLE_QUESTIONS
    );

    if (!success || !responses || responses.length === 0) {
      return NextResponse.json(
        { error: error || 'Failed to generate preview' },
        { status: 500 }
      );
    }

    // Generate widget preview
    const widgetPreview = {
      botName: name,
      description,
      tone,
      language,
      welcomeMessage: welcomeMessage || 'مرحباً! 👋 كيف يمكنني مساعدتك؟',
      sampleResponses: responses.slice(0, 3),
      widgetPreview: {
        backgroundColor: '#1a1a1a',
        textColor: '#ffffff',
        buttonColor: '#00d4ff',
      },
    };

    return NextResponse.json({
      success: true,
      preview: widgetPreview,
    });
  } catch (error) {
    console.error('Preview generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
