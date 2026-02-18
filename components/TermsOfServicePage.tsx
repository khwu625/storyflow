
import React from 'react';

export const TermsOfServicePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 prose prose-invert prose-slate">
      <h1 className="text-white">Terms of Service</h1>
      <p className="text-slate-400">Effective Date: May 2024</p>
      
      <h2 className="text-white">1. Acceptance of Terms</h2>
      <p>By accessing or using StoryFlow AI, you agree to be bound by these Terms of Service. If you do not agree, you may not use our platform.</p>
      
      <h2 className="text-white">2. AI Content Generation</h2>
      <p>StoryFlow AI uses artificial intelligence to generate stories and images. While you own the rights to the final video output for commercial use, the underlying AI models and platform code remain our intellectual property.</p>
      
      <h2 className="text-white">3. User Conduct</h2>
      <p>You agree not to use StoryFlow AI to generate content that is illegal, harmful, threatening, abusive, or violates the intellectual property rights of others.</p>
      
      <h2 className="text-white">4. Subscription and Billing</h2>
      <p>We offer various subscription tiers. Billing is processed monthly or annually. You may cancel your subscription at any time, but we do not offer refunds for partial billing cycles.</p>
      
      <h2 className="text-white">5. Limitation of Liability</h2>
      <p>StoryFlow AI is provided "as is" without any warranties. We shall not be liable for any damages arising from your use of the platform.</p>
    </div>
  );
};
