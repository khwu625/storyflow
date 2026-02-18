
import React from 'react';

interface HeroProps {
  onGetStarted: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  return (
    <section className="relative pt-12 md:pt-24 pb-16 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-full -z-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-violet-600/30 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[140px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-10">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-slate-700/50 animate-bounce">
          <span className="flex h-2 w-2 rounded-full bg-violet-500"></span>
          <span className="text-sm font-medium text-slate-300">New: AI Story Engine</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight">
          Scale your automated <br />
          <span className="gradient-text">faceless channel</span> <br />
          with AI storytelling
        </h1>

        <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
          Produce high-retention long-form illustrated videos optimized for growth. Simply select your niche and let our engine handle the narrative and illustration.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto px-12 py-5 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-xl transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-violet-500/40"
          >
            Get Started
          </button>
          <button className="w-full sm:w-auto px-12 py-5 glass text-white rounded-full font-bold text-xl hover:bg-slate-800 transition-colors">
            View Success Stories
          </button>
        </div>

        {/* Categories Preview */}
        <div className="pt-10 flex flex-wrap justify-center gap-4 opacity-70">
          {['World History', 'Horror Stories', 'True Crime', 'Sci-Fi Lore'].map((cat) => (
            <div key={cat} className="px-5 py-2 rounded-full border border-slate-800 bg-slate-900/50 text-slate-400 text-sm font-medium">
              {cat}
            </div>
          ))}
        </div>

        {/* Video Mockup / Visual */}
        <div className="relative mt-12 max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(124,58,237,0.15)] border border-slate-800">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
            alt="Automated Production Dashboard" 
            className="w-full h-auto object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-center justify-center group cursor-pointer">
            <div className="w-20 h-20 bg-violet-600 rounded-full flex items-center justify-center transform transition-transform group-hover:scale-110 shadow-2xl">
              <svg className="w-10 h-10 text-white ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.841z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
