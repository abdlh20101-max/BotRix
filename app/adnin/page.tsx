'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export default function AdminPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBots: 0,
    totalMessages: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const { count: usersCount } = await supabase
      .from('bots')
      .select('*', { count: 'exact', head: true });

    const { count: botsCount } = await supabase
      .from('bots')
      .select('*', { count: 'exact', head: true });

    const { count: messagesCount } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true });

    setStats({
      totalUsers: usersCount || 0,
      totalBots: botsCount || 0,
      totalMessages: messagesCount || 0,
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Header */}
      <nav className="bg-slate-950/90 backdrop-blur-xl border-b border-purple-500/20 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">Admin Panel</h1>
          <Link href="/" className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold">
            Back to Home
          </Link>
        </div>
      </nav>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8">Dashboard Statistics</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">Total Users</h3>
            <p className="text-4xl font-bold text-cyan-400">{stats.totalUsers}</p>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">Total Bots</h3>
            <p className="text-4xl font-bold text-cyan-400">{stats.totalBots}</p>
          </div>

          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8">
            <h3 className="text-gray-400 text-sm mb-2">Total Messages</h3>
            <p className="text-4xl font-bold text-cyan-400">{stats.totalMessages}</p>
          </div>
        </div>

        {/* Settings */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Settings</h2>
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8 space-y-4">
            <div className="flex justify-between items-center">
              <span>Maintenance Mode</span>
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg">Off</button>
            </div>
            <div className="flex justify-between items-center">
              <span>New Signups</span>
              <button className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg">On</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}