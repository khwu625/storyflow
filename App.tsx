
import React, { useState, useCallback, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { RegistrationPage } from './components/RegistrationPage';
import { LoginPage } from './components/LoginPage';
import { SuccessPage } from './components/SuccessPage';
import { HowItWorksPage } from './components/HowItWorksPage';
import { AboutUsPage } from './components/AboutUsPage';
import { ContactPage } from './components/ContactPage';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsOfServicePage } from './components/TermsOfServicePage';
import { CookiePolicyPage } from './components/CookiePolicyPage';
import { AdminLoginPage } from './components/AdminLoginPage';
import { AdminDashboard } from './components/AdminDashboard';
import { ViewState } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

function App() {
  const [view, setView] = useState<ViewState>('LANDING');

  const navigateTo = useCallback((newView: ViewState) => {
    setView(newView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogout = () => {
    navigateTo('LANDING');
  };

  const renderView = () => {
    switch (view) {
      case 'LANDING':
        return <LandingPage onGetStarted={() => navigateTo('REGISTER')} />;
      case 'REGISTER':
        return <RegistrationPage onComplete={() => navigateTo('SUCCESS')} onLogin={() => navigateTo('LOGIN')} />;
      case 'LOGIN':
        return <LoginPage onSuccess={() => navigateTo('SUCCESS')} onBackToLanding={() => navigateTo('LANDING')} />;
      case 'SUCCESS':
        return <SuccessPage onBackToHome={() => navigateTo('LANDING')} />;
      case 'HOW_IT_WORKS':
        return <HowItWorksPage onGetStarted={() => navigateTo('REGISTER')} />;
      case 'ABOUT_US':
        return <AboutUsPage />;
      case 'CONTACT':
        return <ContactPage />;
      case 'PRIVACY_POLICY':
        return <PrivacyPolicyPage />;
      case 'TERMS_OF_SERVICE':
        return <TermsOfServicePage />;
      case 'COOKIE_POLICY':
        return <CookiePolicyPage />;
      case 'ADMIN_LOGIN':
        return <AdminLoginPage onSuccess={() => navigateTo('ADMIN_DASHBOARD')} />;
      case 'ADMIN_DASHBOARD':
        return <AdminDashboard onLogout={() => navigateTo('ADMIN_LOGIN')} />;
      default:
        return <LandingPage onGetStarted={() => navigateTo('REGISTER')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-violet-500/30">
      <Navbar onNavigate={navigateTo} onLogout={handleLogout} currentView={view} />
      <main className="flex-grow pt-20">
        {renderView()}
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default App;
