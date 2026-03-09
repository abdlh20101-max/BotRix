'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
  const router = useRouter();
  const [admin, setAdmin] = useState<any>(null);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBots: 0,
    totalMessages: 0,
  });

  useEffect(() => {
    checkAdmin();
  }, []);

  function checkAdmin() {
    const adminToken = localStorage.getItem('admin_token');
    const adminEmail = localStorage.getItem('admin_email');

    if (!adminToken || adminEmail !== 'xbotrix@gmail.com') {
      router.push('/admin');
      return;
    }

    setAdmin({ email: adminEmail });
    loadStats();
  }

  async function loadStats() {
    // هنا نحمل الإحصائيات من Supabase
    setStats({
      totalUsers: 0,
      totalBots: 0,
      totalMessages: 0,
    });
  }

  function handleLogout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_email');
    router.push('/admin');
  }

  if (!admin) {
    return <div className="text-white text-center pt-20">جاري التحميل...</div>;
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
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">🔐 Admin Dashboard</h1>
            <p className="text-sm text-gray-400">{admin.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold"
          >
            تسجيل خروج
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">📊 إجمالي المستخدمين</h3>
            <p className="text-4xl font-bold text-cyan-400">0</p>
          </div>
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">🤖 إجمالي البوتات</h3>
            <p className="text-4xl font-bold text-cyan-400">0</p>
          </div>
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">💬 إجمالي الرسائل</h3>
            <p className="text-4xl font-bold text-cyan-400">0</p>
          </div>
        </div>

        {/* Admin Tools */}
        <h2 className="text-3xl font-bold mb-8">أدوات الإدارة</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Marketing AI */}
          <Link href="/admin/dashboard/marketing">
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/60 transition cursor-pointer">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Marketing AI</h3>
              <p className="text-gray-400 text-sm mb-4">إنشاء محتوى تسويقي وريلز للسوشل ميديا</p>
              <span className="text-cyan-400 text-sm">اضغط للدخول →</span>
            </div>
          </Link>

          {/* Chat with Users */}
          <Link href="/admin/dashboard/chat">
            <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8 hover:border-purple-500/60 transition cursor-pointer">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold mb-2">الدردشة الإدارية</h3>
              <p className="text-gray-400 text-sm mb-4">التواصل مع فريق التسويق والدعم</p>
              <span className="text-cyan-400 text-sm">اضغط للدخول →</span>
            </div>
          </Link>

          {/* User Management */}
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-bold mb-2">إدارة المستخدمين</h3>
            <p className="text-gray-400 text-sm mb-4">عرض وإدارة المستخدمين والاشتراكات</p>
            <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold text-sm disabled:opacity-50" disabled>
              قريباً
            </button>
          </div>

          {/* Bot Management */}
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">إدارة البوتات</h3>
            <p className="text-gray-400 text-sm mb-4">عرض وإدارة جميع البوتات النشطة</p>
            <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold text-sm disabled:opacity-50" disabled>
              قريباً
            </button>
          </div>

          {/* Analytics */}
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-bold mb-2">التحليلات</h3>
            <p className="text-gray-400 text-sm mb-4">عرض الإحصائيات والتقارير التفصيلية</p>
            <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold text-sm disabled:opacity-50" disabled>
              قريباً
            </button>
          </div>

          {/* Settings */}
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-2">الإعدادات</h3>
            <p className="text-gray-400 text-sm mb-4">إعدادات النظام والمتغيرات الأساسية</p>
            <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold text-sm disabled:opacity-50" disabled>
              قريباً
            </button>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-12 text-center">
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 text-sm">
            ← العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
