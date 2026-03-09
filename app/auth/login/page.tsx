'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(lang === 'en' ? 'Login successful!' : 'تم الدخول بنجاح!');
    setLoading(false);
  };

  const t = {
    en: {
      title: "Welcome Back",
      subtitle: "Sign in to your BotRix account",
      email: "Email Address",
      password: "Password",
      login: "Sign In",
      google: "Sign in with Google",
      forgot: "Forgot password?",
      noAccount: "Don't have an account?",
      signup: "Create one",
      remember: "Remember me",
    },
    ar: {
      title: "أهلاً بعودتك",
      subtitle: "دخول إلى حسابك في BotRix",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      login: "دخول",
      google: "دخول عبر Google",
      forgot: "هل نسيت كلمة المرور؟",
      noAccount: "ليس لديك حساب؟",
      signup: "أنشئ واحداً",
      remember: "تذكرني",
    }
  };

  const content = t[lang as keyof typeof t] || t.en;

  return (
    <div className={`min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="flex justify-between items-center p-4">
        <Link href="/" className="text-purple-400 hover:text-cyan-400 font-semibold">← {lang === 'en' ? 'Back' : 'رجوع'}</Link>
        <div className="flex gap-2">
          <button onClick={() => setLang('en')} className={`px-3 py-1 rounded ${lang === 'en' ? 'bg-cyan-500 text-black' : 'bg-slate-800'}`}>EN</button>
          <button onClick={() => setLang('ar')} className={`px-3 py-1 rounded ${lang === 'ar' ? 'bg-cyan-500 text-black' : 'bg-slate-800'}`}>AR</button>
        </div>
      </div>

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-md px-4">
          <div className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-2xl p-8">
            <div className="text-center mb-8">
              <div className="inline-block w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center font-bold text-2xl mb-4">B</div>
              <h1 className="text-3xl font-bold mb-2">{content.title}</h1>
              <p className="text-gray-400">{content.subtitle}</p>
            </div>

            <button className="w-full px-4 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold mb-6">
              🔵 {content.google}
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-px bg-purple-500/30 flex-1"></div>
              <span className="text-gray-400 text-sm">OR</span>
              <div className="h-px bg-purple-500/30 flex-1"></div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">{content.email}</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{content.password}</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
              </div>

              <div className="flex justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>{content.remember}</span>
                </label>
                <Link href="#" className="text-cyan-400 hover:text-cyan-300">{content.forgot}</Link>
              </div>

              <button type="submit" disabled={loading} className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold transform hover:scale-105">
                {loading ? '⏳...' : content.login}
              </button>
            </form>

            <p className="text-center mt-6 text-gray-400">
              {content.noAccount} <Link href="/auth/signup" className="text-cyan-400 font-semibold">{content.signup}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
