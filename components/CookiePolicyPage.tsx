
import React from 'react';

export const CookiePolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20 prose prose-invert prose-slate">
      <h1 className="text-white">Cookie Policy</h1>
      <p className="text-slate-400">Last updated: May 2024</p>
      
      <h2 className="text-white">1. What are Cookies?</h2>
      <p>Cookies are small text files stored on your device that help us provide a better experience. They allow us to remember your preferences and analyze how you interact with our site.</p>
      
      <h2 className="text-white">2. How We Use Cookies</h2>
      <table className="min-w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-800">
            <th className="py-2 text-white">Type</th>
            <th className="py-2 text-white">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-slate-800/50">
            <td className="py-4">Essential</td>
            <td className="py-4">Necessary for site functionality and login.</td>
          </tr>
          <tr className="border-b border-slate-800/50">
            <td className="py-4">Analytical</td>
            <td className="py-4">Help us understand usage patterns via Google Analytics.</td>
          </tr>
          <tr className="border-b border-slate-800/50">
            <td className="py-4">Preferences</td>
            <td className="py-4">Remember your niche settings and UI preferences.</td>
          </tr>
        </tbody>
      </table>
      
      <h2 className="text-white">3. Managing Your Cookies</h2>
      <p>You can control or reset your cookies through your browser settings. Note that disabling essential cookies may prevent you from using certain parts of our service.</p>
    </div>
  );
};
