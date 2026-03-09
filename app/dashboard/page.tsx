'use client';

import { useState, useEffect } from 'react';
import { supabase, getUserBots, createBot } from '@/lib/supabase';
import Link from 'next/link';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [bots, setBots] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    prompt: '',
  });

  useEffect(() => {
    checkUser();
  }, []);

  async function checkUser() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      window.location.href = '/auth/login';
      return;
    }
    setUser(user);
    loadBots(user.id);
  }

  async function loadBots(userId: string) {
    const { data } = await getUserBots(userId);
    setBots(data || []);
  }

  async function handleCreateBot() {
    if (!user || !formData.name || !formData.prompt) {
      alert('Fill all fields');
      return;
    }

    setLoading(true);
    const { data, error } = await createBot(user.id, formData.name, formData.description, formData.prompt);
    
    if (error) {
      alert('Error: ' + error.message);
    } else {
      setBots([...bots, data[0]]);
      setFormData({ name: '', description: '', prompt: '' });
      setShowForm(false);
    }
    setLoading(false);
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
          <div>
            <h1 className="text-2xl font-bold text-cyan-400">BotRix Dashboard</h1>
            <p className="text-sm text-gray-400">{user?.email}</p>
          </div>
          <button
            onClick={() => supabase.auth.signOut().then(() => window.location.href = '/')}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-semibold"
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Create Bot Button */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold">Your Bots</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 rounded-lg font-bold"
          >
            + New Bot
          </button>
        </div>

        {/* Create Bot Form */}
        {showForm && (
          <div className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Create New Bot</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Bot Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Customer Support Bot"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="What does this bot do?"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Bot Prompt (Instructions)</label>
                <textarea
                  value={formData.prompt}
                  onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
                  placeholder="e.g., You are a helpful customer service bot. Be friendly and professional..."
                  className="w-full px-4 py-3 bg-slate-700/50 border border-purple-500/30 rounded-lg focus:border-cyan-500 outline-none text-white h-32 resize-none"
                />
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleCreateBot}
                  disabled={loading}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 rounded-lg font-bold disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Bot'}
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-bold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Bots List */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bots.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 text-lg">No bots yet. Create your first one!</p>
            </div>
          ) : (
            bots.map((bot) => (
              <div
                key={bot.id}
                className="bg-slate-800/50 border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/60 transition"
              >
                <h3 className="text-xl font-bold mb-2 text-cyan-400">{bot.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{bot.description}</p>
                <Link
                  href={`/dashboard/bot/${bot.id}`}
                  className="inline-block px-6 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold"
                >
                  Open Chat
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
