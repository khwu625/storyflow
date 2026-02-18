
import React from 'react';
import { Step } from '../types';

const STEPS: Step[] = [
  {
    number: 1,
    title: "Pick a Niche",
    description: "Choose a high-growth category like History, Horror, or Fantasy."
  },
  {
    number: 2,
    title: "Auto-Scripting",
    description: "Our engine builds the narrative arc and writes the full story for you."
  },
  {
    number: 3,
    title: "Scale & Publish",
    description: "Export long-form videos and grow your faceless empire on autopilot."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="relative py-24 bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white">The Faceless Channel Blueprint</h2>
          <p className="mt-4 text-xl text-slate-400">Professional production designed for creator-entrepreneurs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {STEPS.map((step, idx) => (
            <div key={idx} className="relative group">
              {idx < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-gradient-to-r from-violet-600/50 to-transparent z-0"></div>
              )}
              <div className="relative z-10 space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-violet-600 flex items-center justify-center text-3xl font-black text-white shadow-lg shadow-violet-500/30 group-hover:scale-110 transition-transform">
                  {step.number}
                </div>
                <h4 className="text-2xl font-bold text-white">{step.title}</h4>
                <p className="text-slate-400 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
