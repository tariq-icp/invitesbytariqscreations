import React from 'react';
import { Bookmark, BookOpen, Home, Info, LayoutGrid, Moon, Sun } from 'lucide-react';

export type ActivePage = 'home' | 'categories' | 'saved' | 'learn' | 'about';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  theme,
  onToggleTheme,
  savedCount,
}) => {
  const navItems: { id: ActivePage; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'categories', label: 'Categories', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
    { id: 'learn', label: 'Learn', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'about', label: 'About Us', icon: <Info className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-[#181B29] bg-white/95 dark:bg-[#08090F]/95 backdrop-blur-md">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark matching screenshot */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C5CFC] rounded-lg cursor-pointer"
        >
          <span className="w-6 h-6 rounded-md bg-slate-900 dark:bg-white text-white dark:text-[#08090F] flex items-center justify-center font-bold text-xs tracking-tight shadow-sm">
            H
          </span>
          <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
            HynoLabs
          </span>
        </button>

        {/* Center: Exact 4-item navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-xs font-medium"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#7C5CFC] dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span className={isActive ? 'text-[#7C5CFC]' : ''}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Saved designs shortcut + Theme Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('saved')}
            title="My Saved Designs"
            aria-label="My Saved Designs"
            className={`relative p-1.5 rounded-lg border transition-colors cursor-pointer ${
              activePage === 'saved'
                ? 'bg-[#7C5CFC]/15 border-[#7C5CFC] text-[#7C5CFC]'
                : 'bg-slate-100 dark:bg-[#131624] border-slate-200 dark:border-[#23263A] text-slate-600 dark:text-slate-300 hover:border-[#7C5CFC]/60'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            {savedCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#7C5CFC] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="relative w-11 h-6 rounded-full bg-slate-200 dark:bg-[#23263A] border border-slate-300 dark:border-[#343854] p-0.5 transition-colors cursor-pointer flex items-center"
          >
            <span
              className={`w-5 h-5 rounded-full bg-[#7C5CFC] text-white flex items-center justify-center shadow-sm transition-transform duration-200 ${
                theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
              }`}
            >
              {theme === 'dark' ? (
                <Moon className="w-3 h-3" />
              ) : (
                <Sun className="w-3 h-3" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Strip */}
      <div className="md:hidden border-t border-slate-200/70 dark:border-[#1B1E2E] px-4 py-2 flex items-center gap-4 overflow-x-auto">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
                isActive
                  ? 'text-[#7C5CFC] font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
