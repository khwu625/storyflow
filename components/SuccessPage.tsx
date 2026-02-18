
import React from 'react';

interface SuccessPageProps {
  onBackToHome: () => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({ onBackToHome }) => {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 className="text-4xl font-black text-white">Registration Received!</h2>
        
        <div className="p-8 md:p-12 rounded-[32px] bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <p className="text-2xl text-slate-200 font-medium leading-relaxed">
            We are experiencing high demand at the moment.
          </p>
          <p className="text-lg text-slate-400">
            We will inform you as soon as your account is ready. 
            Thank you for your interest.
          </p>
          
          <div className="pt-8">
            <button 
              onClick={onBackToHome}
              className="px-12 py-4 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-bold text-lg transition-all"
            >
              Return to Homepage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
