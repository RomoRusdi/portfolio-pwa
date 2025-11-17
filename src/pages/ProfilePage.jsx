import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portofolio';

export default function ProfilePage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section className="min-h-screen px-6 pt-24 pb-12 bg-slate-50 text-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 fade-in ${loaded ? 'active' : ''}`}>
          <div className="w-32 h-32 mx-auto mb-8 rounded-full gradient-bg flex items-center justify-center text-white shadow-xl">
            <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-light mb-2">{portfolioData.profile.name}</h2>
          <p className="text-xl font-medium text-[#667eea] mb-1">{portfolioData.profile.nim}</p>
          <p className="text-lg font-bold text-gray-500 mb-4">{portfolioData.profile.kelompok}</p>
          <p className="text-lg opacity-80 max-w-lg mx-auto">{portfolioData.profile.bio}</p>
        </div>

        <div className={`bg-white p-8 rounded-2xl shadow-lg border border-slate-100 fade-in ${loaded ? 'active' : ''}`} style={{ transitionDelay: '200ms' }}>
           <h3 className="text-2xl font-light mb-6 border-b pb-4">About Me</h3>
           <p className="opacity-80 leading-relaxed mb-6">
             Aplikasi ini dibuat sebagai tugas Modul 4 Praktikum PPB. 
             Mengimplementasikan React, Vite, dan Tailwind CSS dalam bentuk Progressive Web App (PWA).
           </p>
           <div className="flex justify-between items-center mb-2">
             <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-full h-full gradient-bg"></div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}