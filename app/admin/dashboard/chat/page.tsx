'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [participants, setParticipants] = useState(['You', 'AI Assistant', 'Marketing Team']);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // التحقق من Admin
    const adminEmail = localStorage.getItem('admin_email');
    if (adminEmail !== 'xbotrix@gmail.com') {
      router.push('/admin');
      return;
    }

    loadMessages();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function loadMessages() {
    try {
      const response = await fetch('/api/admin-messages', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      }
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }

  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');

    // أضف الرسالة للعرض المباشر
    const newMessage = {
      id: Date.now(),
      text: userMessage,
      sender: 'admin',
      timestamp: new Date(),
      type: 'user',
    };

    setMessages([...messages, newMessage]);
    setLoading(true);

    try {
      // إرسال الرسالة للـ API
      const response = await fetch('/api/admin-messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('admin_token')}`,
        },
        body: JSON.stringify({
          message: userMessage,
          sender: 'admin',
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.aiResponse) {
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now() + 1,
              text: data.aiResponse,
              sender: 'ai',
              timestamp: new Date(),
              type: 'ai',
            },
          ]);
        }
      }
    } catch (error) {
      console.error('Error:', error);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white flex flex-col">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <nav className="bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center w-full">
          <h1 className="text-2xl font-bold text-cyan-400">💬 Admin Chat</h1>
          <a href="/admin/dashboard" className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg">
            ← رجوع
          </a>
        </div>
      </nav>

      {/* Participants */}
      <div className="bg-slate-900/50 border-b border-purple-500/20 px-4 py-3 sticky top-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-gray-400 mb-2">المشاركون:</p>
          <div className="flex gap-2 flex-wrap">
            {participants.map((p, i) => (
              <span key={i} className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-sm">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p className="text-lg">لا توجد رسائل حتى الآن. ابدأ محادثة!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                    msg.sender === 'admin'
                      ? 'bg-cyan-600 text-white'
                      : msg.sender === 'ai'
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800/50 border border-purple-500/20 text-gray-200'
                  }`}
                >
                  <p className="text-xs opacity-75 mb-1">
                    {msg.sender === 'admin' ? '👤 أنت' : msg.sender === 'ai' ? '🤖 الذكاء الاصطناعي' : '👥 الفريق'}
                  </p>
                  <p>{msg.text}</p>
                  <p className="text-xs opacity-50 mt-2">
                    {new Date(msg.timestamp).toLocaleTimeString('ar-SA')}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-slate-800/50 border border-purple-500/20 px-4 py-3 rounded-lg text-gray-400">
                  ⏳ جاري الكتابة...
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
            placeholder="اكتب رسالتك..."
            disabled={loading}
            className="flex-1 px-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white placeholder-gray-500 disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold disabled:opacity-50"
          >
            📤 إرسال
          </button>
        </div>
      </div>
    </div>
  );
}
