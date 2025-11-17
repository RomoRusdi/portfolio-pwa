import React from 'react';

export default function Navbar({ currentPage, onNavigate }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-slate-200 transition-all duration-300 bg-white/80">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-800">Portfolio</h1>
          <div className="flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`nav-link text-sm font-medium hover:opacity-70 transition-opacity text-slate-800 
                  ${currentPage === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}