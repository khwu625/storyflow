
import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
  currentView: ViewState;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onLogout, currentView }) => {
  const isUserSection = currentView === 'SUCCESS';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('LANDING')}
          >
            <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center group-hover:bg-violet-500 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">StoryFlow<span className="text-violet-500">AI</span></span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {isUserSection ? (
              <button 
                onClick={onLogout}
                className="text-slate-400 hover:text-white transition-colors"
              >
                Logout
              </button>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('LOGIN')}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Login
                </button>
                <button 
                  onClick={() => onNavigate('REGISTER')}
                  className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-full font-medium transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-violet-500/20"
                >
                  Get Started
                </button>
              </>
            )}
          </div>

          <div className="md:hidden">
            <button className="p-2 text-slate-400" onClick={() => onNavigate('REGISTER')}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};
