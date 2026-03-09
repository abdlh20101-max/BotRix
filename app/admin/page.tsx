'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const ADMIN_EMAIL = 'xbotrix@gmail.com';
const ADMIN_PASSWORD = 'adminxbot';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setError('');
    setLoading(true);

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // حفظ الجلسة
      localStorage.setItem('admin_token', btoa(`${ADMIN_EMAIL}:${ADMIN_PASSWORD}`));
      localStorage.setItem('admin_email', ADMIN_EMAIL);
      
      // انتقل للـ Dashboard
      router.push('/admin/dashboard');
    } else {
      setError('بيانات إدارية غير صحيحة!');
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white flex items-center justify-center">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      <div className="w-full max-w-md px-4">
        <div className="bg-slate-800/50 border border-purple-500/30 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-cyan-400 mb-2">Admin Panel</h1>
            <p className="text-gray-400">لوحة التحكم الإدارية</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">البريد الإدارى</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الإلكتروني"
                className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="كلمة المرور"
                className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold disabled:opacity-50"
            >
              {loading ? '⏳ جارِ الدخول...' : '🔐 دخول الإدارة'}
            </button>
          </div>

          <p className="text-center mt-6 text-gray-400">
            <a href="/" className="text-cyan-400 hover:text-cyan-300">← العودة للرئيسية</a>
          </p>
        </div>
      </div>
    </div>
  );
}
