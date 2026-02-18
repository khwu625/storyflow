
import React, { useState, useEffect } from 'react';
import { User, StoryTemplate, UserStatus } from '../types';
import { supabase } from '../supabase';

const INITIAL_TEMPLATES: StoryTemplate[] = [
  { id: '1', name: 'Dark Horror', description: 'Gothic and atmospheric storytelling', icon: '👻' },
  { id: '2', name: 'Cyberpunk Lore', description: 'Sci-fi narratives with neon aesthetics', icon: '🤖' },
  { id: '3', name: 'Ancient Myths', description: 'Historical and mythological tales', icon: '🏛️' }
];

export const AdminDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [templates, setTemplates] = useState<StoryTemplate[]>(INITIAL_TEMPLATES);
  const [newTemplateName, setNewTemplateName] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'templates' | 'finances'>('users');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: dbError } = await supabase
        .from('users')
        .select('*')
        .order('timestamp', { ascending: false });

      if (dbError) {
        if (dbError.code === 'PGRST204' || dbError.code === 'PGRST205') {
          setError("The 'users' table does not exist in your Supabase database. Please create it using the SQL editor.");
          setLoading(false);
          return;
        }
        throw dbError;
      }

      if (data) {
        setUsers(data.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          password: u.password,
          country: u.country,
          timestamp: u.timestamp,
          status: u.status as UserStatus,
          youtubeConnected: u.youtube_connected,
          incomeGenerated: u.income_generated,
          activeTemplateId: u.active_template_id
        })));
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateUserStatus = async (userId: string, status: UserStatus) => {
    const { error } = await supabase
      .from('users')
      .update({ status })
      .eq('id', userId);
    if (!error) fetchUsers();
  };

  const deleteUser = async (userId: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);
      if (!error) fetchUsers();
    }
  };

  const changeUserTemplate = async (userId: string, templateId: string) => {
    await supabase
      .from('users')
      .update({ active_template_id: templateId })
      .eq('id', userId);
    fetchUsers();
  };

  const addTemplate = () => {
    if (!newTemplateName) return;
    const newT: StoryTemplate = {
      id: Date.now().toString(),
      name: newTemplateName,
      description: 'Newly created niche template',
      icon: '✨'
    };
    setTemplates([...templates, newT]);
    setNewTemplateName('');
  };

  const totalIncome = users.reduce((sum, u) => sum + (u.incomeGenerated || 0), 0);
  const netProfit = totalIncome * 0.72;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-20 h-20 bg-amber-500/10 rounded-3xl flex items-center justify-center mx-auto text-amber-500">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-black text-white">Database Not Ready</h1>
        <p className="text-slate-400 max-w-lg mx-auto">{error}</p>
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-left">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Required SQL Setup</p>
          <pre className="text-[10px] text-violet-400 bg-slate-950 p-4 rounded-xl overflow-x-auto select-all">
{`CREATE TABLE public.users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL, 
  email TEXT UNIQUE NOT NULL, 
  password TEXT NOT NULL,
  country TEXT, 
  status TEXT DEFAULT 'active',
  youtube_connected BOOLEAN DEFAULT false,
  income_generated NUMERIC DEFAULT 0,
  active_template_id TEXT DEFAULT '1',
  timestamp TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public Access" ON public.users FOR ALL USING (true) WITH CHECK (true);`}
          </pre>
        </div>
        <div className="flex justify-center gap-4">
          <button onClick={fetchUsers} className="px-8 py-3 bg-violet-600 text-white rounded-xl font-bold">Retry Connection</button>
          <button onClick={onLogout} className="px-8 py-3 bg-slate-800 text-white rounded-xl font-bold">Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-white">Dashboard Overview</h1>
          <p className="text-slate-400">Live data from Supabase</p>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={fetchUsers} className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 text-white transition-all">
            <svg className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button onClick={onLogout} className="px-4 py-2 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-lg transition-all font-bold">
            Exit Admin
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Total Income</div>
          <div className="text-3xl font-black text-white">${totalIncome.toLocaleString()}</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Net Profit</div>
          <div className="text-3xl font-black text-violet-500">${netProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Active Users</div>
          <div className="text-3xl font-black text-white">{users.filter(u => u.status === 'active').length}</div>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800">
          <div className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">DB Connectivity</div>
          <div className="text-3xl font-black text-green-500">Live</div>
        </div>
      </div>

      <div className="flex space-x-2 mb-8 bg-slate-950 p-1.5 rounded-2xl w-fit border border-slate-900">
        <button onClick={() => setActiveTab('users')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'users' ? 'bg-violet-600 text-white' : 'text-slate-500 hover:text-white'}`}>User Management</button>
        <button onClick={() => setActiveTab('templates')} className={`px-6 py-2.5 rounded-xl font-bold transition-all ${activeTab === 'templates' ? 'bg-violet-600 text-white' : 'text-slate-500 hover:text-white'}`}>Niche Templates</button>
      </div>

      {activeTab === 'users' && (
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/50 text-xs uppercase tracking-widest text-slate-500 font-bold">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Template</th>
                <th className="px-6 py-4">YouTube</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-5">
                    <div className="font-bold text-white">{user.name}</div>
                    <div className="text-xs text-slate-500">{user.email}</div>
                  </td>
                  <td className="px-6 py-5">
                    <select 
                      value={user.activeTemplateId}
                      onChange={(e) => changeUserTemplate(user.id, e.target.value)}
                      className="bg-slate-950 text-xs border border-slate-800 rounded-lg px-2 py-1 outline-none text-slate-300"
                    >
                      {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${user.youtubeConnected ? 'bg-green-500/10 text-green-500' : 'bg-slate-800 text-slate-500'}`}>
                      {user.youtubeConnected ? 'Connected' : 'Disconnected'}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      user.status === 'active' ? 'bg-blue-500/10 text-blue-500' : 
                      user.status === 'paused' ? 'bg-orange-500/10 text-orange-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right space-x-2">
                    <button onClick={() => updateUserStatus(user.id, user.status === 'active' ? 'paused' : 'active')} className="p-2 text-slate-400 hover:text-blue-400" title="Toggle Pause">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </button>
                    <button onClick={() => deleteUser(user.id)} className="p-2 text-slate-400 hover:text-red-500" title="Delete User">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {users.length === 0 && !loading && <div className="p-20 text-center text-slate-500">No users found.</div>}
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 flex items-center justify-between">
            <div className="flex-grow max-w-md">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 block">Create New Story Niche</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  placeholder="Template Name"
                  className="flex-grow px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white outline-none focus:ring-2 focus:ring-violet-500"
                />
                <button onClick={addTemplate} className="px-6 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold transition-all">Add Niche</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates.map(template => (
              <div key={template.id} className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-violet-500/30 transition-all">
                <div className="text-4xl mb-4">{template.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{template.name}</h3>
                <p className="text-slate-500 text-sm mb-6">{template.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
