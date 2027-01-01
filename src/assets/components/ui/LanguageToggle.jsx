import React from 'react';
import { useLanguage } from '../../../context/LanguageContext';

/**
 * Clean, borderless typographic language toggle matching the exact style
 * of the Navbar / Header Theme Toggle across Home, WorksPage, and ProjectDetail.
 */
const LanguageToggle = ({ className = '', variant = 'header' }) => {
  const { lang, setLang } = useLanguage();
  const isNav = variant === 'nav';

  return (
    <div
      role="group"
      aria-label={lang === 'en' ? 'Switch language' : 'Ganti bahasa'}
      className={`inline-flex items-center gap-1 shrink-0 select-none ${
        isNav
          ? 'text-xs sm:text-xs md:text-sm font-bold uppercase tracking-wider text-white'
          : 'text-xs font-mono font-bold uppercase tracking-wider text-gray-900 dark:text-white'
      } ${className}`}
    >
      {['en', 'id'].map((code, idx) => {
        const isActive = lang === code;
        return (
          <React.Fragment key={code}>
            {idx > 0 && <span className="opacity-35">/</span>}
            <button
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={isActive}
              title={code === 'en' ? 'English' : 'Bahasa Indonesia'}
              className={`cursor-pointer bg-transparent border-0 p-0 uppercase transition-opacity duration-200 hover:-translate-y-0.5 ${
                isNav ? 'text-white' : 'text-gray-900 dark:text-white'
              } ${
                isActive
                  ? 'opacity-100'
                  : 'opacity-40 hover:opacity-80'
              }`}
            >
              {code}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
