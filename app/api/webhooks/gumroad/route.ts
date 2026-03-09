import { NextRequest, NextResponse } from 'next/server';
import { supabaseQueries } from '@/lib/supabase';
import crypto from 'crypto';
import { SUBSCRIPTIONS } from '@/lib/constants';

// Verify Gumroad signature
function verifyGumroadSignature(
  signature: string,
  body: string
): boolean {
  const secret = process.env.GUMROAD_SECRET || '';
  const hash = crypto
    .createHmac('sha256', secret)
    .update(body)
    .digest('hex');

  return hash === signature;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-gumroad-signature') || '';

    // Verify webhook signature
    if (!verifyGumroadSignature(signature, body)) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      );
    }

    const data = JSON.parse(body);
    const { type, email, product_id, license_key, refunded } = data;

    // Handle purchase
    if (type === 'purchase') {
      // Map product_id to subscription plan
      const planMap: { [key: string]: string } = {
        [process.env.GUMROAD_STARTER_ID || '']: 'starter',
        [process.env.GUMROAD_PRO_ID || '']: 'pro',
        [process.env.GUMROAD_BUSINESS_ID || '']: 'business',
      };

      const plan = planMap[product_id] as keyof typeof SUBSCRIPTIONS;

      if (!plan) {
        return NextResponse.json(
          { error: 'Unknown product' },
          { status: 400 }
        );
      }

      // Get user by email
      const { data: user, error: userError } = await supabaseQueries.getUserByEmail(
        email
      );

      if (userError || !user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      const subscription = SUBSCRIPTIONS[plan];

      // Calculate subscription end date (30 days from now)
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 30);

      // Update user subscription
      const { error: updateError } = await supabaseQueries.updateSubscription(
        user.id,
        {
          subscription_plan: plan,
          subscription_status: 'active',
          subscription_end_date: endDate.toISOString(),
          message_quota: subscription.messageQuota,
          message_used: 0,
          bot_limit: subscription.botLimit,
          file_limit: subscription.fileLimit,
        }
      );

      if (updateError) {
        console.error('Subscription update error:', updateError);
        return NextResponse.json(
          { error: 'Failed to update subscription' },
          { status: 500 }
        );
      }

      // Save payment record
      await supabaseQueries.saveMessage({
        id: license_key,
        bot_id: 'payment', // Using bot_id as a placeholder
        user_message: `Payment for ${plan}`,
        bot_response: 'Subscription activated',
        tokens_used: 0,
        created_at: new Date().toISOString(),
      });

      return NextResponse.json({
        success: true,
        message: 'Subscription activated',
      });
    }

    // Handle refund
    if (type === 'refund' && refunded) {
      const { data: user, error: userError } = await supabaseQueries.getUserByEmail(
        email
      );

      if (userError || !user) {
        return NextResponse.json(
          { error: 'User not found' },
          { status: 404 }
        );
      }

      // Downgrade to free plan
      await supabaseQueries.updateSubscription(user.id, {
        subscription_plan: 'free',
        subscription_status: 'expired',
        message_quota: 50,
        message_used: 0,
        bot_limit: 1,
        file_limit: 1,
      });

      return NextResponse.json({
        success: true,
        message: 'Refund processed',
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Webhook processed',
    });
  } catch (error) {
    console.error('Gumroad webhook error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
