import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portofolio';

export default function GalleryPage() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section className="min-h-screen px-6 pt-24 pb-12 bg-slate-50 text-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 fade-in ${loaded ? 'active' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-light mb-4">Gallery</h2>
          <p className="text-lg opacity-70">Koleksi Project Yang Pernah Saya Kerjakan</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioData.gallery.map((item, index) => (
            <div 
              key={item.id} 
              className={`rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition-transform duration-300 fade-in ${loaded ? 'active' : ''}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`aspect-square flex items-center justify-center text-white ${item.color}`}>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                     {/* Simple Icon SVG */}
                     <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" /></svg>
                  </div>
                  <h3 className="font-medium text-xl">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}