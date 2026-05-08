import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { Rocket } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="w-full glass sticky top-0 z-50 mb-8 rounded-b-2xl px-6 py-4 flex justify-between items-center">
      <div className="flex flex-col">
        <span className="text-xs font-bold text-brand uppercase tracking-wider">Mission Control Dashboard</span>
        <h1 className="text-2xl font-black text-slate-800 dark:text-white flex items-center gap-2">
          Real-Time ISS and News Intelligence
          <Rocket className="text-brand hidden sm:block" size={24} />
        </h1>
      </div>
      <ThemeToggle />
    </nav>
  );
}