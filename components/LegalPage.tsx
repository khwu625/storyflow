
import React from 'react';

export const LegalPage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-20 space-y-12 text-slate-400 leading-relaxed">
      <h1 className="text-4xl font-black text-white">Legal Imprint</h1>
      <div className="space-y-8 bg-slate-900 border border-slate-800 p-8 rounded-3xl">
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Company Information</h2>
          <p>
            StoryFlow AI Technologies Ltd.<br />
            Registered Office: 123 Innovation Way<br />
            London, EC1A 1BB<br />
            United Kingdom
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Management</h2>
          <p>Chief Executive Officer: Sarah J. Aris</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Contact</h2>
          <p>
            Email: legal@storyflow.ai<br />
            Phone: +44 20 7946 0000
          </p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Registration</h2>
          <p>Commercial Register: Companies House, London<br />Registration Number: 01234567</p>
        </section>
      </div>
    </div>
  );
};
