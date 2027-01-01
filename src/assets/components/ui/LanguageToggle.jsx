import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

const LanguageToggle = ({ className = '', variant = 'default' }) => {
  const { lang, setLang } = useLanguage();

  const isNav = variant === 'nav';

  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Switch language' : 'Ganti bahasa'}
      className={`inline-flex items-center font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider shrink-0 select-none ${
        isNav
          ? 'text-white gap-1'
          : 'border border-gray-300 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-sm p-0.5 gap-0.5'
      } ${className}`}
    >
      {['en', 'id'].map((code, idx) => {
        const isActive = lang === code;
        if (isNav) {
          return (
            <React.Fragment key={code}>
              {idx > 0 && <span className="opacity-40">/</span>}
              <button
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={isActive}
                title={code === 'en' ? 'English' : 'Bahasa Indonesia'}
                className={`cursor-pointer bg-transparent border-0 p-0 text-white transition-opacity ${
                  isActive ? 'opacity-100 underline underline-offset-4' : 'opacity-50 hover:opacity-80'
                }`}
              >
                {code.toUpperCase()}
              </button>
            </React.Fragment>
          );
        }

        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={isActive}
            title={code === 'en' ? 'English' : 'Bahasa Indonesia'}
            className={`px-2 py-1 cursor-pointer transition-colors duration-200 ${
              isActive
                ? 'bg-black text-white dark:bg-white dark:text-black'
                : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
