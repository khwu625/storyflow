
import React from 'react';

interface HowItWorksPageProps {
  onGetStarted: () => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onGetStarted }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-24">
      <div className="text-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-black text-white">How StoryFlow Works</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Our proprietary AI engine bridges the gap between a simple idea and a viral masterpiece. Here is the magic behind the curtain.
        </p>
      </div>

      <div className="space-y-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-violet-600/20 text-violet-400 text-sm font-bold uppercase tracking-wider">Step 01</div>
            <h2 className="text-3xl font-bold text-white">Deep Niche Analysis</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              When you select a niche, our system scans trending topics and successful narrative patterns in that genre. We don't just write a story; we write a story that audiences are already looking for.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
             <div className="aspect-video bg-slate-800 rounded-xl animate-pulse"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="md:order-2 space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-600/20 text-blue-400 text-sm font-bold uppercase tracking-wider">Step 02</div>
            <h2 className="text-3xl font-bold text-white">Character Consistency Engine</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              The biggest hurdle in AI video is consistency. StoryFlow generates a "Visual Seed" for your characters, ensuring they look identical across every frame, maintaining immersion and brand identity.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
             <div className="aspect-video bg-slate-800 rounded-xl animate-pulse"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 rounded-full bg-green-600/20 text-green-400 text-sm font-bold uppercase tracking-wider">Step 03</div>
            <h2 className="text-3xl font-bold text-white">Dynamic Illustration & Pacing</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Our editor automatically syncs high-quality 2D illustrations with AI voiceovers. It calculates the perfect "hook" at the 3-second mark and maintains high retention through strategic visual shifts.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
             <div className="aspect-video bg-slate-800 rounded-xl animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="text-center pt-16">
        <button 
          onClick={onGetStarted}
          className="px-12 py-5 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-xl shadow-xl shadow-violet-500/30 transition-all"
        >
          Start Your First Story
        </button>
      </div>
    </div>
  );
};
