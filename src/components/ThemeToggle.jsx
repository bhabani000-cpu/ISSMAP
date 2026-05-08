// src/components/ThemeToggle.jsx
import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useLocalStorage('theme_dark', false);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-full glass-card hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
      aria-label="Toggle Dark Mode"
    >
      {isDark ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-600" />}
      <span className="hidden sm:inline text-sm font-medium">
        Switch to {isDark ? 'Light' : 'Dark'}
      </span>
    </button>
  );
}
