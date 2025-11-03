import React from 'react';
import { LogoIcon, MoonIcon, SunIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme, className = '' }) => {
  return (
    <header className={`flex gap-5 items-center justify-between ${className}`}>
      <div className="flex items-center gap-3">
        <div 
          className="w-14 h-14 rounded-full bg-[conic-gradient(from_180deg,#111_10%,#f97316_10%_30%,#0d1720_30%)] shadow-lg shadow-black/50 flex items-center justify-center"
          title="Auto DJ"
        >
          <LogoIcon />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Minha Webradio</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">Transmissão ao vivo — peça sua música via WhatsApp</p>
        </div>
      </div>
      <button 
        onClick={onToggleTheme}
        className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </header>
  );
};

export default Header;