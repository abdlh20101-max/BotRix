'use client';

import { useState, useEffect, useRef } from 'react';
import { supabase, getBot, getBotMessages, saveMessage } from '@/lib/supabase';
import { useParams } from 'next/navigation';

export default function ChatPage() {
  const params = useParams();
  const botId = params.botId as string;
  
  const [bot, setBot] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadBot();
  }, [botId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function loadBot() {
    const { data } = await getBot(botId);
    if (data) {
      setBot(data);
      const { data: msgs } = await getBotMessages(botId);
      setMessages(msgs || []);
    }
  }

  async function sendMessage() {
    if (!input.trim() || !bot) return;

    const userMessage = input;
    setInput('');

    // إضافة رسالة المستخدم
    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);

    setLoading(true);
    try {
      // حفظ رسالة المستخدم
      const { data: { user } } = await supabase.auth.getUser();
      await saveMessage(botId, user?.id || '', userMessage, 'user');

      // استدعاء OpenAI
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          botId,
          userMessage,
          botPrompt: bot.prompt,
          conversationHistory: newMessages,
        }),
      });

      const data = await response.json();
      const assistantMessage = data.message;

      // إضافة رسالة المساعد
      setMessages([...newMessages, { role: 'assistant', content: assistantMessage }]);

      // حفظ رسالة المساعد
      await saveMessage(botId, user?.id || '', assistantMessage, 'assistant');
    } catch (error) {
      console.error('Error:', error);
      alert('Error sending message');
    }
    setLoading(false);
  }

  if (!bot) return <div className="text-white text-center pt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white flex flex-col">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">{bot.name}</h1>
            <p className="text-sm text-gray-400">{bot.description}</p>
          </div>
          <a
            href="/dashboard"
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold"
          >
            Back
          </a>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg">Start a conversation with {bot.name}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-800/50 border border-purple-500/20 text-gray-200'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/50 border border-purple-500/20 px-4 py-3 rounded-lg text-gray-400">
                  Thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-slate-950/90 backdrop-blur-xl border-t border-purple-500/20 py-4 sticky bottom-0">
        <div className="max-w-4xl mx-auto px-4 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type your message..."
            disabled={loading}
            className="flex-1 px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white placeholder-gray-500 disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
