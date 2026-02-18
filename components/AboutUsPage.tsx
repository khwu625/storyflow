
import React from 'react';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 space-y-12">
      <h1 className="text-4xl md:text-5xl font-black text-white text-center">Our Mission</h1>
      
      <div className="prose prose-invert prose-lg max-w-none text-slate-400 space-y-8">
        <p className="text-xl text-white font-medium italic">
          "We believe that every story deserves to be seen, regardless of whether the creator has a team of animators or an illustration background."
        </p>
        <p>
          StoryFlow AI was founded in 2024 by a group of storytellers, engineers, and content creators who were frustrated by the high barriers to entry in the animated video space. Long-form video production used to take weeks; we've shortened that to minutes.
        </p>
        <p>
          Our headquarters is distributed across the globe, with team members in Riyadh, London, and San Francisco. We are dedicated to building the most ethically responsible and creatively empowering AI tools for the creator economy.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-12">
          <div className="text-center p-6 bg-slate-900 rounded-2xl border border-slate-800">
            <div className="text-3xl font-bold text-violet-500 mb-1">500k+</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest">Stories Generated</div>
          </div>
          <div className="text-center p-6 bg-slate-900 rounded-2xl border border-slate-800">
            <div className="text-3xl font-bold text-blue-500 mb-1">12k</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest">Active Creators</div>
          </div>
          <div className="text-center p-6 bg-slate-900 rounded-2xl border border-slate-800">
            <div className="text-3xl font-bold text-green-500 mb-1">45+</div>
            <div className="text-sm text-slate-500 uppercase tracking-widest">Countries</div>
          </div>
        </div>
      </div>
    </div>
  );
};
