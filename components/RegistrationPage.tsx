
import React, { useState } from 'react';
import { supabase } from '../supabase';

interface RegistrationPageProps {
  onComplete: () => void;
  onLogin: () => void;
}

const COUNTRIES = [
  "Saudi Arabia", "United Arab Emirates", "Qatar", "Kuwait", "Egypt", "Jordan", "Oman", "Bahrain",
  "United States", "United Kingdom", "Canada", "Australia", "Germany", 
  "France", "India", "Brazil", "Japan", "Other"
];

export const RegistrationPage: React.FC<RegistrationPageProps> = ({ onComplete, onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{message: string, isTableMissing: boolean} | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: '',
    password: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanName = formData.name.trim();

    if (formData.password.length < 6) {
      setError({ message: "Password must be at least 6 characters long.", isTableMissing: false });
      setLoading(false);
      return;
    }

    try {
      const { data: existingUser, error: checkError } = await supabase
        .from('users')
        .select('id')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (checkError) {
        if (checkError.code === 'PGRST204' || checkError.code === 'PGRST205' || checkError.message.includes('not found')) {
          setError({ message: "Table 'users' is missing in Supabase.", isTableMissing: true });
          setLoading(false);
          return;
        }
        throw checkError;
      }

      if (existingUser) {
        setError({ message: "This email is already registered. Try logging in.", isTableMissing: false });
        setLoading(false);
        return;
      }

      const { error: insertError } = await supabase
        .from('users')
        .insert([{
          name: cleanName,
          email: cleanEmail,
          country: formData.country,
          password: formData.password,
          status: 'active',
          youtube_connected: false,
          income_generated: 0,
          active_template_id: '1'
        }]);

      if (insertError) throw insertError;

      onComplete();
    } catch (err: any) {
      console.error("Registration Error:", err);
      setError({ message: err.message || "An unexpected error occurred.", isTableMissing: false });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-4xl font-black text-white leading-tight">Create Account</h2>
          <p className="mt-4 text-slate-400">Join the StoryFlow AI waitlist.</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
          {error && (
            <div className={`mb-6 p-4 rounded-xl text-sm font-medium ${error.isTableMissing ? 'bg-amber-500/10 border border-amber-500/50 text-amber-400' : 'bg-red-500/10 border border-red-500/50 text-red-500'}`}>
              <p className="font-bold">{error.message}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Full Name</label>
              <input required name="name" type="text" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white placeholder-slate-600 outline-none" placeholder="John Doe" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Email Address</label>
              <input required name="email" type="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white placeholder-slate-600 outline-none" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Country</label>
              <select required name="country" value={formData.country} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white outline-none">
                <option value="" disabled>Select your country</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Password</label>
              <input required name="password" type="password" value={formData.password} onChange={handleChange} className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl focus:ring-2 focus:ring-violet-500 text-white placeholder-slate-600 outline-none" placeholder="••••••••" />
            </div>

            <button disabled={loading} type="submit" className="w-full py-4 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 text-white rounded-xl font-bold text-lg shadow-lg shadow-violet-500/20 active:scale-95 transition-all">
              {loading ? "Creating Account..." : "Register Now"}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-400">
              Already have an account?{' '}
              <button onClick={onLogin} className="text-violet-500 font-bold hover:text-violet-400">Log In</button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
