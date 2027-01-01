import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { translations } from '../data/translations';

const STORAGE_LANG_KEY = 'acelino_portfolio_lang';

const LanguageContext = createContext(null);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(STORAGE_LANG_KEY);
        if (saved === 'en' || saved === 'id') return saved;
      } catch {
        // Ignore storage access errors
      }
    }
    return 'en';
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  const t = useCallback(
    (path) => {
      const keys = path.split('.');
      let current = translations[lang];
      for (const key of keys) {
        if (current && Object.prototype.hasOwnProperty.call(current, key)) {
          current = current[key];
        } else {
          // Fallback to English dictionary
          let fallback = translations.en;
          for (const fbKey of keys) {
            if (fallback && Object.prototype.hasOwnProperty.call(fallback, fbKey)) {
              fallback = fallback[fbKey];
            } else {
              return path;
            }
          }
          return fallback;
        }
      }
      return current;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
