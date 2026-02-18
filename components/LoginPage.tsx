
import React, { useState } from 'react';
import { supabase } from '../supabase';

interface LoginPageProps {
  onSuccess: () => void;
  onBackToLanding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSuccess, onBackToLanding }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setStatus(null);

    const cleanEmail = email.trim().toLowerCase();

    try {
      const { data: user, error: dbErr } = await supabase
        .from('users')
        .select('status, password')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (dbErr) throw dbErr;

      if (!user) {
        setError("Invalid email or password.");
      } else if (user.password !== password) {
        setError("Invalid email or password.");
      } else {
        setStatus(user.status);
      }
    } catch (err: any) {
      setError("Unable to connect to service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-black text-white">Login</h2>
          <p className="mt-4 text-slate-400">Access your dashboard and check status.</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-500 text-sm font-medium">
              {error}
            </div>
          )}

          {status && (
            <div className="mb-6 p-6 bg-violet-600/10 border border-violet-500/30 rounded-2xl text-center">
              <span className="text-slate-400 text-sm block mb-1">Account Status:</span>
              <span className="text-2xl font-black text-violet-400 uppercase tracking-widest">
                {status}
              </span>
              <p className="mt-4 text-sm text-slate-300">
                {status === 'active' ? "Your application is active! We'll notify you via email for dashboard access." : "Access restricted."}
              </p>
            </div>
          )}
          
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none text-white"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <input 
                required
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 outline-none text-white"
                placeholder="••••••••"
              />
            </div>

            <button 
              disabled={loading}
              className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-violet-500/20 disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Log In"}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <button 
              onClick={onBackToLanding}
              className="text-slate-500 hover:text-slate-400 font-medium"
            >
              ← Back to homepage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
