import React from 'react';
import { ActivePage } from './Navbar';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenLegalModal: (topic: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegalModal }) => {
  const legalItems = [
    'Privacy Policy',
    'Disclaimer',
    'Terms of Service',
    'Correction Policy',
    'Contact Us',
  ];

  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-[#191C2B] bg-slate-50 dark:bg-[#07080D]">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-200 dark:border-[#191C2B]">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
              HynoLabs Banner
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
              HynoLabs Banners - Creative Banner For Your Businesses &amp; Celebrations. All edits and designs stay locally on your device.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Explore
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('categories')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('learn')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Learn
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
              Legal
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              {legalItems.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onOpenLegalModal(item)}
                    className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-500">
          <span>&copy; 2026 HynoLabs. All rights reserved.</span>
          <span>Made with ♥</span>
        </div>
      </div>
    </footer>
  );
};
