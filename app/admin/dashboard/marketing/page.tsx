'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function MarketingAIPage() {
  const router = useRouter();
  const [contentType, setContentType] = useState('instagram');
  const [prompt, setPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // التحقق من كونه Admin
  useState(() => {
    const adminEmail = localStorage.getItem('admin_email');
    if (adminEmail !== 'xbotrix@gmail.com') {
      router.push('/admin');
    }
  }, []);

  async function generateContent() {
    if (!prompt.trim()) {
      alert('الرجاء إدخال وصف المحتوى المطلوب!');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/marketing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType,
          prompt,
          adminEmail: localStorage.getItem('admin_email'),
        }),
      });

      const data = await response.json();
      
      if (data.content) {
        setGeneratedContent(data.content);
      } else {
        alert('خطأ: ' + (data.error || 'لم يتم إنشاء المحتوى'));
      }
    } catch (error) {
      console.error('Error:', error);
      alert('خطأ في الاتصال');
    }
    setLoading(false);
  }

  function copyToClipboard() {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function sendToEmail() {
    if (!generatedContent) return;

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: 'xbotrix@gmail.com',
          subject: `محتوى تسويقي - ${contentType}`,
          content: generatedContent,
          adminEmail: localStorage.getItem('admin_email'),
        }),
      });

      if (response.ok) {
        alert('✅ تم الإرسال إلى البريد بنجاح!');
      }
    } catch (error) {
      alert('❌ خطأ في الإرسال');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <nav className="bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">🎨 Marketing AI</h1>
          <a
            href="/admin/dashboard"
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg"
          >
            ← رجوع
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-slate-800/50 border border-purple-500/20 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-8 text-cyan-400">
            إنشاء محتوى تسويقي بالذكاء الاصطناعي
          </h2>

          <div className="space-y-6">
            {/* Content Type Selection */}
            <div>
              <label className="block text-lg font-semibold mb-4">نوع المحتوى</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: 'instagram', label: 'انستقرام' },
                  { value: 'tiktok', label: 'تيكتوك' },
                  { value: 'twitter', label: 'تويتر' },
                  { value: 'linkedin', label: 'لينكد إن' },
                  { value: 'email', label: 'بريد إلكتروني' },
                  { value: 'blog', label: 'مقالة بلوج' },
                  { value: 'ad', label: 'إعلان' },
                  { value: 'description', label: 'وصف منتج' },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setContentType(type.value)}
                    className={`px-4 py-3 rounded-lg font-semibold transition ${
                      contentType === type.value
                        ? 'bg-cyan-500 text-black'
                        : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Prompt */}
            <div>
              <label className="block text-lg font-semibold mb-2">صف المحتوى المطلوب</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: محتوى عن فوائد الذكاء الاصطناعي في الأعمال..."
                className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white h-32 resize-none"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={generateContent}
              disabled={loading}
              className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold disabled:opacity-50"
            >
              {loading ? '⏳ جاري الإنشاء...' : '🚀 إنشاء المحتوى'}
            </button>

            {/* Generated Content */}
            {generatedContent && (
              <div className="bg-slate-700/50 border border-cyan-500/30 rounded-lg p-6 mt-8">
                <h3 className="text-xl font-bold mb-4">📝 المحتوى المُنتج</h3>
                <div className="bg-slate-800/50 p-4 rounded-lg mb-4 whitespace-pre-wrap text-gray-200">
                  {generatedContent}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={copyToClipboard}
                    className="flex-1 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold"
                  >
                    {copied ? '✅ تم النسخ!' : '📋 نسخ'}
                  </button>
                  <button
                    onClick={sendToEmail}
                    className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold"
                  >
                    📧 إرسال للبريد
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
