import { NextRequest, NextResponse } from 'next/server';
import { supabaseQueries } from '@/lib/supabase';
import { generateId, generateSystemPromptTemplate, generateWidgetCode } from '@/lib/utils';
import { SUBSCRIPTIONS } from '@/lib/constants';

export async function POST(request: NextRequest) {
  try {
    const {
      userId,
      name,
      description,
      tone,
      language,
      welcomeMessage,
      customSystemPrompt,
    } = await request.json();

    // Validation
    if (!userId || !name || !description || !tone || !language) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user data to check bot limit
    const { data: user, error: userError } = await supabaseQueries.getUser(userId);

    if (userError || !user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Get subscription limits
    const subscription = SUBSCRIPTIONS[user.subscription_plan as keyof typeof SUBSCRIPTIONS];
    
    // Get user's bot count
    const { data: userBots, error: botsError } = await supabaseQueries.getUserBots(userId);
    const botCount = userBots?.length || 0;

    if (botCount >= subscription.botLimit) {
      return NextResponse.json(
        { error: 'لقد وصلت إلى حد البوتات المسموح به' },
        { status: 403 }
      );
    }

    // Generate bot ID
    const botId = generateId();

    // Generate system prompt
    const systemPrompt =
      customSystemPrompt ||
      generateSystemPromptTemplate(name, description, tone);

    // Generate widget code
    const widgetCode = generateWidgetCode(botId, process.env.NEXT_PUBLIC_APP_URL || '');

    // Create bot in database
    const { data: bot, error: createError } = await supabaseQueries.createBot({
      id: botId,
      user_id: userId,
      name,
      description,
      tone,
      language,
      welcome_message: welcomeMessage || 'مرحباً! 👋 كيف يمكنني مساعدتك؟',
      system_prompt: systemPrompt,
      widget_code: widgetCode,
      is_active: true,
      message_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (createError || !bot) {
      return NextResponse.json(
        { error: 'Failed to create bot' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      bot: {
        id: bot.id,
        name: bot.name,
        widgetCode: bot.widget_code,
      },
    });
  } catch (error) {
    console.error('Bot creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
