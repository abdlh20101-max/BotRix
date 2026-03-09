import jwt from 'jsonwebtoken';
import { supabase } from './supabase';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

export interface DecodedToken {
  userId: string;
  email: string;
  iat: number;
  exp: number;
}

/**
 * Generate JWT token
 */
export function generateToken(userId: string, email: string, expiresIn = '7d') {
  const token = jwt.sign(
    {
      userId,
      email,
    },
    JWT_SECRET,
    { expiresIn }
  );

  return token;
}

/**
 * Verify and decode JWT token
 */
export function verifyToken(token: string): DecodedToken | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as DecodedToken;
    return decoded;
  } catch (error) {
    console.error('Token verification error:', error);
    return null;
  }
}

/**
 * Get token from request headers
 */
export function getTokenFromRequest(request: Request): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  return authHeader.substring(7);
}

/**
 * Validate user subscription
 */
export async function validateSubscription(userId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('subscription_plan, subscription_status, subscription_end_date')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Subscription validation error:', error);
      return {
        isValid: false,
        plan: 'free',
      };
    }

    // Check if subscription is expired
    if (data?.subscription_end_date) {
      const endDate = new Date(data.subscription_end_date);
      const now = new Date();

      if (endDate < now && data.subscription_status === 'active') {
        // Mark as expired
        await supabase
          .from('users')
          .update({ subscription_status: 'expired' })
          .eq('id', userId);

        return {
          isValid: false,
          plan: 'free',
          reason: 'Subscription expired',
        };
      }
    }

    return {
      isValid: data?.subscription_status === 'active',
      plan: data?.subscription_plan || 'free',
    };
  } catch (error) {
    console.error('Unexpected error during subscription validation:', error);
    return {
      isValid: false,
      plan: 'free',
    };
  }
}

/**
 * Check message quota
 */
export async function checkMessageQuota(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('message_quota, message_used')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Quota check error:', error);
      return false;
    }

    return data.message_used < data.message_quota;
  } catch (error) {
    console.error('Unexpected error during quota check:', error);
    return false;
  }
}

/**
 * Increment message usage
 */
export async function incrementMessageUsage(userId: string, tokensUsed: number) {
  try {
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('message_used, message_quota')
      .eq('id', userId)
      .single();

    if (userError) {
      console.error('Error fetching user data:', userError);
      return false;
    }

    const newUsage = userData.message_used + tokensUsed;

    // Update user message usage
    const { error } = await supabase
      .from('users')
      .update({ message_used: newUsage })
      .eq('id', userId);

    if (error) {
      console.error('Error updating message usage:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Unexpected error during message usage increment:', error);
    return false;
  }
}

/**
 * Get user session
 */
export async function getUserSession(token: string) {
  const decoded = verifyToken(token);

  if (!decoded) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', decoded.userId)
      .single();

    if (error) {
      console.error('Session retrieval error:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Unexpected error during session retrieval:', error);
    return null;
  }
}

/**
 * Create new user account
 */
export async function createUserAccount(
  email: string,
  name: string,
  passwordHash: string
) {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          email,
          name,
          password_hash: passwordHash,
          subscription_plan: 'free',
          subscription_status: 'active',
          message_quota: 50,
          message_used: 0,
          bot_limit: 1,
          file_limit: 1,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Account creation error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, user: data };
  } catch (error) {
    console.error('Unexpected error during account creation:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Verify password
 */
export async function verifyPassword(userId: string, password: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('password_hash')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Password verification error:', error);
      return false;
    }

    // In production, use proper bcrypt comparison
    // For now, this is a placeholder
    return data.password_hash === password;
  } catch (error) {
    console.error('Unexpected error during password verification:', error);
    return false;
  }
}
