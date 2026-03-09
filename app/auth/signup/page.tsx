'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState('en');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert(lang === 'en' ? 'Passwords do not match' : 'كلمات المرور لا تتطابق');
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert(lang === 'en' ? 'Account created! Check your email.' : 'تم إنشاء الحساب! تحقق من بريدك');
    setLoading(false);
  };

  const t = {
    en: {
      title: "Start Your Free Trial",
      subtitle: "Join 300+ businesses using AI",
      name: "Full Name",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      signup: "Create Account",
      agree: "I agree to terms and conditions",
      haveAccount: "Already have an account?",
      login: "Sign in",
      google: "Sign up with Google",
      passwordHint: "At least 8 characters",
    },
    ar: {
      title: "ابدأ النسخة المجانية",
      subtitle: "انضم إلى 300+ شركة",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      confirmPassword: "تأكيد كلمة المرور",
      signup: "إنشاء حساب",
      agree: "أوافق على الشروط والأحكام",
      haveAccount: "هل لديك حساب؟",
      login: "دخول",
      google: "التسجيل عبر Google",
      passwordHint: "8 أحرف على الأقل",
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

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] px-4">
        <div className="w-full max-w-md">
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

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">{content.name}</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{content.email}</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{content.password}</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
                <p className="text-xs text-gray-400 mt-1">{content.passwordHint}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">{content.confirmPassword}</label>
                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white" required />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" name="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="w-4 h-4" required />
                <span className="text-sm">{content.agree}</span>
              </label>

              <button type="submit" disabled={loading} className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg font-bold text-black transform hover:scale-105 disabled:opacity-50">
                {loading ? '⏳...' : '🚀 ' + content.signup}
              </button>
            </form>

            <p className="text-center mt-6 text-gray-400">
              {content.haveAccount} <Link href="/auth/login" className="text-cyan-400 font-semibold">{content.login}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
