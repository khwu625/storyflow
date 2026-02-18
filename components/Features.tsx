
import React from 'react';
import { Feature } from '../types';

const FEATURES: Feature[] = [
  {
    title: "Faceless Growth Engine",
    description: "The ultimate platform for creators who want to build massive audiences without ever stepping in front of a camera.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    )
  },
  {
    title: "Genre-Specific Logic",
    description: "Each niche—from Ancient History to True Crime—uses custom-tuned AI models to ensure the storytelling feels authentic.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  {
    title: "Consistent Identity AI",
    description: "Keep your characters consistent across every minute of your long videos. Build a brand your audience recognizes.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    )
  },
  {
    title: "Long-Form Video Export",
    description: "Go beyond short clips. Export full narrative-driven long videos optimized for YouTube's monetization standards.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    )
  },
  {
    title: "Auto-Distribution",
    description: "Schedule your content directly from the StoryFlow dashboard with AI-generated SEO titles and tags for your niche.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
    )
  },
  {
    title: "Premium 2D Art",
    description: "Sophisticated illustration styles that outshine standard stock footage and generic AI loops.",
    icon: (
      <svg className="w-8 h-8 text-violet-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20 space-y-4">
        <h2 className="text-sm font-bold tracking-widest text-violet-500 uppercase">Automation Suite</h2>
        <h3 className="text-4xl md:text-5xl font-extrabold text-white">The Faceless Creator Toolkit</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURES.map((feature, idx) => (
          <div key={idx} className="p-10 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-violet-500/50 transition-all hover:-translate-y-2 group">
            <div className="mb-6 p-4 rounded-2xl bg-violet-600/10 w-fit group-hover:scale-110 transition-transform">
              {feature.icon}
            </div>
            <h4 className="text-2xl font-bold text-white mb-4">{feature.title}</h4>
            <p className="text-slate-400 leading-relaxed text-lg">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
