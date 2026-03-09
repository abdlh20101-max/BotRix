import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })
  return { data, error }
}

export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signOut() {
  await supabase.auth.signOut()
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function createBot(userId: string, name: string, description: string, prompt: string) {
  const { data, error } = await supabase
    .from('bots')
    .insert([{ user_id: userId, name, description, prompt }])
    .select()
  return { data, error }
}

export async function getUserBots(userId: string) {
  const { data, error } = await supabase
    .from('bots')
    .select('*')
    .eq('user_id', userId)
  return { data, error }
}

export async function getBot(botId: string) {
  const { data, error } = await supabase
    .from('bots')
    .select('*')
    .eq('id', botId)
    .single()
  return { data, error }
}

export async function updateBot(botId: string, updates: any) {
  const { data, error } = await supabase
    .from('bots')
    .update(updates)
    .eq('id', botId)
    .select()
  return { data, error }
}

export async function deleteBot(botId: string) {
  const { error } = await supabase
    .from('bots')
    .delete()
    .eq('id', botId)
  return { error }
}

export async function saveMessage(botId: string, userId: string, content: string, role: string) {
  const { data, error } = await supabase
    .from('messages')
    .insert([{ bot_id: botId, user_id: userId, content, role }])
    .select()
  return { data, error }
}

export async function getBotMessages(botId: string) {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('bot_id', botId)
    .order('created_at', { ascending: true })
  return { data, error }
}

export async function getUserSubscription(userId: string) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .single()
  return { data, error }
}

export async function createSubscription(userId: string, plan: string) {
  const { data, error } = await supabase
    .from('subscriptions')
    .insert([{ user_id: userId, plan, status: 'active' }])
    .select()
  return { data, error }
}
