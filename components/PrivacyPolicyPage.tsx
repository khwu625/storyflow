
import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 prose prose-invert prose-slate">
      <h1 className="text-white">Privacy Policy</h1>
      <p className="text-slate-400">Last updated: May 2024</p>
      
      <h2 className="text-white">1. Introduction</h2>
      <p>StoryFlow AI ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our storytelling platform.</p>
      
      <h2 className="text-white">2. Information We Collect</h2>
      <p>We collect information you provide directly, such as your name, email address, and country when you register. We also collect usage data and the content you generate using our AI tools.</p>
      
      <h2 className="text-white">3. How We Use Your Information</h2>
      <ul>
        <li>To provide and maintain our service.</li>
        <li>To notify you about changes to our platform.</li>
        <li>To generate AI content based on your prompts.</li>
        <li>To improve our AI models and user experience.</li>
      </ul>
      
      <h2 className="text-white">4. Data Security</h2>
      <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
      
      <h2 className="text-white">5. Your Rights</h2>
      <p>Under GDPR and other privacy laws, you have the right to access, rectify, or delete your personal data. Contact us at privacy@storyflow.ai to exercise these rights.</p>
    </div>
  );
};
