import { NextRequest, NextResponse } from 'next/server';
import {
  generateTikTokContent,
  generateInstagramContent,
  generateXContent,
  generateVideoScripts,
  generateHashtags,
  generateCampaignIdeas,
  generateWeeklySchedule,
} from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { type, topic, userId } = await request.json();

    // Validation
    if (!type || !topic || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    let result;

    switch (type) {
      case 'tiktok':
        result = await generateTikTokContent(topic);
        break;
      case 'instagram':
        result = await generateInstagramContent(topic);
        break;
      case 'x':
        result = await generateXContent(topic);
        break;
      case 'video_scripts':
        result = await generateVideoScripts(topic);
        break;
      case 'hashtags':
        result = await generateHashtags(topic);
        break;
      case 'campaign_ideas':
        result = await generateCampaignIdeas(topic);
        break;
      case 'weekly_schedule':
        result = await generateWeeklySchedule(topic);
        break;
      default:
        return NextResponse.json(
          { error: 'Invalid type' },
          { status: 400 }
        );
    }

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to generate content' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      type,
      content: result.content,
    });
  } catch (error) {
    console.error('Marketing content generation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
