
import React from 'react';
import { Hero } from './Hero';
import { Features } from './Features';
import { HowItWorks } from './HowItWorks';
import { CreatorSection } from './CreatorSection';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="space-y-32 pb-32">
      <Hero onGetStarted={onGetStarted} />
      <Features />
      <HowItWorks />
      <CreatorSection />
      
      {/* CTA Final Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl p-12 md:p-24 overflow-hidden bg-slate-900 border border-slate-800 text-center">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-8">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              Ready to automate your <br className="hidden md:block" /> illustrated content?
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Join thousands of creators using StoryFlow AI to scale their storytelling channels without the friction of manual illustration and editing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={onGetStarted}
                className="w-full sm:w-auto px-10 py-4 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-violet-500/30"
              >
                Get Started Now
              </button>
              <button className="w-full sm:w-auto px-10 py-4 glass text-white rounded-full font-bold text-lg hover:bg-slate-800 transition-colors">
                View Sample Videos
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
