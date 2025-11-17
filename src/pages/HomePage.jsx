import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portofolio';

export default function HomePage({ onNavigate }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 bg-slate-50 text-slate-800">
      <div className="max-w-4xl mx-auto text-center">
        <div className={`fade-in ${loaded ? 'active' : ''}`}>
          <h2 className="text-5xl md:text-7xl font-light mb-6">{portfolioData.hero.title}</h2>
          <p className="text-xl md:text-2xl mb-8 opacity-80 font-medium">{portfolioData.hero.subtitle}</p>
          <p className="text-lg max-w-2xl mx-auto mb-12 opacity-70">{portfolioData.hero.desc}</p>
          <button 
            onClick={() => onNavigate('gallery')}
            className="px-8 py-3 rounded-full border-2 border-[#667eea] text-[#667eea] hover:bg-[#667eea] hover:text-white transition-all duration-300 font-medium"
          >
            Jelajahi Project saya
          </button>
        </div>
      </div>
    </section>
  );
}