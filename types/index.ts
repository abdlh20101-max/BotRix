// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  subscription_plan: 'free' | 'starter' | 'pro' | 'business';
  subscription_status: 'active' | 'inactive' | 'expired';
  subscription_end_date?: string;
  message_quota: number;
  message_used: number;
  bot_limit: number;
  file_limit: number;
  created_at: string;
  updated_at: string;
}

// Bot Types
export interface Bot {
  id: string;
  user_id: string;
  name: string;
  description: string;
  tone: 'formal' | 'casual' | 'friendly' | 'professional' | 'technical';
  language: 'ar' | 'en' | 'fr' | 'es' | 'de';
  welcome_message: string;
  system_prompt: string;
  widget_code: string;
  is_active: boolean;
  message_count: number;
  created_at: string;
  updated_at: string;
}

// File Types
export interface BotFile {
  id: string;
  bot_id: string;
  file_name: string;
  file_type: 'pdf' | 'txt' | 'docx';
  file_url: string;
  file_size: number;
  content: string;
  created_at: string;
}

// Conversation Types
export interface Message {
  id: string;
  bot_id: string;
  user_message: string;
  bot_response: string;
  tokens_used: number;
  created_at: string;
}

// Conversation History
export interface Conversation {
  id: string;
  bot_id: string;
  user_session_id: string;
  messages: Message[];
  started_at: string;
  ended_at?: string;
}

// Subscription Types
export interface Subscription {
  plan: 'free' | 'starter' | 'pro' | 'business';
  price: number;
  message_quota: number;
  bot_limit: number;
  file_limit: number;
  features: string[];
}

// Payment Types
export interface Payment {
  id: string;
  user_id: string;
  plan: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed';
  payment_method: 'gumroad' | 'lemonsqueezy';
  transaction_id: string;
  created_at: string;
}

// Preview Mode Data
export interface PreviewData {
  botName: string;
  description: string;
  tone: Bot['tone'];
  language: Bot['language'];
  welcomeMessage: string;
  sampleResponses: string[];
  widgetPreview: {
    backgroundColor: string;
    textColor: string;
    buttonColor: string;
  };
}

// AI Auto-Marketer Output
export interface MarketingContent {
  tiktokContent: string[];
  instagramContent: string[];
  xContent: string[];
  videoScripts: string[];
  hashtags: string[];
  campaignIdeas: string[];
  weeklySchedule: {
    day: string;
    content: string;
    platform: string;
  }[];
}

// Admin Types
export interface AdminStats {
  totalUsers: number;
  totalBots: number;
  activeSubscriptions: number;
  totalRevenue: number;
  messagesSentToday: number;
}
