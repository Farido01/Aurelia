'use client';

import React, { useEffect, useState } from 'react';
import { SunIcon, MoonIcon, MonitorIcon } from './Icons';

type ThemeMode = 'light' | 'dark' | 'system';

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>('system');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Read saved theme from localStorage
    const saved = localStorage.getItem('aurelia-theme') as ThemeMode | null;
    if (saved) {
      setTheme(saved);
      applyTheme(saved);
    } else {
      applyTheme('system');
    }
  }, []);

  const applyTheme = (mode: ThemeMode) => {
    const root = document.documentElement;
    if (mode === 'system') {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', systemDark ? 'dark' : 'light');
    } else if (mode === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
    }
  };

  const handleSelect = (mode: ThemeMode) => {
    setTheme(mode);
    localStorage.setItem('aurelia-theme', mode);
    applyTheme(mode);
    setIsOpen(false);
  };

  const getIcon = () => {
    if (theme === 'light') return <SunIcon className="h-4 w-4" />;
    if (theme === 'dark') return <MoonIcon className="h-4 w-4" />;
    return <MonitorIcon className="h-4 w-4" />;
  };

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Выбор темы"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-stone-800 dark:text-stone-200 transition-all duration-200 hover:bg-stone-950/6 dark:hover:bg-white/10"
      >
        {getIcon()}
      </button>

      {isOpen && (
        <div className="absolute right-0 top-12 z-50 min-w-[140px] border border-[#ddd5c4] bg-[#faf7f2] p-1.5 shadow-xl backdrop-blur-xl dark:border-stone-800 dark:bg-[#151310] dark:text-stone-200 animate-fade-up">
          <button
            type="button"
            onClick={() => handleSelect('light')}
            className={`flex w-full items-center gap-2.5 px-3 py-2 text-[10.5px] font-mono uppercase tracking-[0.2em] transition-colors ${
              theme === 'light' ? 'text-[#9c7a46] font-bold' : 'text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            <SunIcon className="h-3.5 w-3.5" />
            <span>Светлая</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('dark')}
            className={`flex w-full items-center gap-2.5 px-3 py-2 text-[10.5px] font-mono uppercase tracking-[0.2em] transition-colors ${
              theme === 'dark' ? 'text-[#9c7a46] font-bold' : 'text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            <MoonIcon className="h-3.5 w-3.5" />
            <span>Тёмная</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('system')}
            className={`flex w-full items-center gap-2.5 px-3 py-2 text-[10.5px] font-mono uppercase tracking-[0.2em] transition-colors ${
              theme === 'system' ? 'text-[#9c7a46] font-bold' : 'text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
            }`}
          >
            <MonitorIcon className="h-3.5 w-3.5" />
            <span>Система</span>
          </button>
        </div>
      )}
    </div>
  );
}
