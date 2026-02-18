
import React from 'react';

export const CreatorSection: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
            The secret to <br /> <span className="gradient-text">faceless growth.</span>
          </h2>
          
          <div className="space-y-6">
            <div className="flex gap-6 p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:bg-slate-900 transition-colors">
              <div className="flex-shrink-0 w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">100% Automated Workflow</h4>
                <p className="text-slate-400">No manual drawing, editing, or voiceovers. Just select your template and go from idea to viral in 5 minutes.</p>
              </div>
            </div>

            <div className="flex gap-6 p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:bg-slate-900 transition-colors">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Dominate Any Niche</h4>
                <p className="text-slate-400">Launch multiple channels across different genres simultaneously. Scale your reach without increasing your workload.</p>
              </div>
            </div>

            <div className="flex gap-6 p-6 rounded-3xl bg-slate-900/50 border border-slate-800 hover:bg-slate-900 transition-colors">
              <div className="flex-shrink-0 w-12 h-12 bg-violet-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Professional Retention</h4>
                <p className="text-slate-400">Our engine ensures every video has the right hooks, pacing, and visual style to maximize watch time and channel revenue.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-violet-600/20 rounded-[40px] blur-2xl"></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-[32px] overflow-hidden p-4 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200" 
              alt="Faceless Creator Dashboard" 
              className="w-full h-auto rounded-2xl opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
