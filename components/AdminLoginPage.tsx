
import React, { useState, useEffect } from 'react';

interface AdminLoginPageProps {
  onSuccess: () => void;
}

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION = 30000; // 30 seconds

export const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Bot detection
  const [error, setError] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  // Handle countdown for lockout
  useEffect(() => {
    let interval: number;
    if (lockoutUntil) {
      interval = window.setInterval(() => {
        const remaining = Math.max(0, Math.ceil((lockoutUntil - Date.now()) / 1000));
        setTimeLeft(remaining);
        if (remaining === 0) {
          setLockoutUntil(null);
          setAttempts(0);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [lockoutUntil]);

  const sanitizeInput = (val: string) => {
    // Basic sanitization: remove potential script tags or SQL-like chars
    return val.replace(/[<>'";]/g, '').trim();
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Bot Detection
    if (honeypot !== '') {
      console.warn('Bot detected via honeypot');
      return; 
    }

    // 2. Rate Limiting Check
    if (lockoutUntil && Date.now() < lockoutUntil) {
      setError(`Too many attempts. Please try again in ${timeLeft}s.`);
      return;
    }

    const cleanEmail = sanitizeInput(email);
    const cleanPassword = password; // Passwords shouldn't be stripped of symbols, but we compare strictly

    // 3. Credential Validation
    // Required: majalplus@gamil.com / 0501494116@
    if (cleanEmail === 'majalplus@gamil.com' && cleanPassword === '0501494116@') {
      onSuccess();
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      
      if (newAttempts >= MAX_ATTEMPTS) {
        const until = Date.now() + LOCKOUT_DURATION;
        setLockoutUntil(until);
        setError(`Security Lockout: Too many failed attempts.`);
      } else {
        setError(`Invalid credentials. ${MAX_ATTEMPTS - newAttempts} attempts remaining.`);
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 bg-slate-900 p-10 rounded-[32px] border border-slate-800 shadow-2xl">
        <div className="text-center">
          <div className="w-16 h-16 bg-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black text-white">Admin Access</h1>
          <p className="text-slate-400 mt-2">Authenticated personnel only</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {error && (
            <div className={`p-3 border rounded-lg text-sm text-center transition-all ${
              lockoutUntil ? 'bg-red-500/20 border-red-500 text-red-400 font-bold' : 'bg-red-500/10 border-red-500/30 text-red-500'
            }`}>
              {error}
            </div>
          )}

          {/* Honeypot field - hidden from users */}
          <div className="hidden" aria-hidden="true">
            <input 
              type="text" 
              name="website_url" 
              value={honeypot} 
              onChange={(e) => setHoneypot(e.target.value)} 
              tabIndex={-1} 
              autoComplete="off" 
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Admin Email</label>
              <input 
                required
                disabled={!!lockoutUntil}
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@storyflow.ai"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white outline-none transition-all disabled:opacity-50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Security Key</label>
              <input 
                required
                disabled={!!lockoutUntil}
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white outline-none transition-all disabled:opacity-50"
              />
            </div>
          </div>

          <button 
            disabled={!!lockoutUntil}
            className="w-full py-4 bg-violet-600 hover:bg-violet-700 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-violet-500/20 active:scale-[0.98]"
          >
            {lockoutUntil ? `Locked (${timeLeft}s)` : 'Authorize Access'}
          </button>
        </form>

        <div className="text-center pt-4">
          <p className="text-xs text-slate-600 italic">
            All access attempts are logged and monitored.
          </p>
        </div>
      </div>
    </div>
  );
};
