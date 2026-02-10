import React from 'react';
import { Logo } from './ui/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
            <Logo />
        </div>
        <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Algemene Voorwaarden</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Cookies</a>
        </div>
        <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Fysio Floris. Alle rechten voorbehouden.
        </p>
      </div>
    </footer>
  );
};