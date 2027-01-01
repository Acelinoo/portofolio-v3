import React from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../theme/ThemeContext';
import { useLanguage } from '../../../context/LanguageContext';
import LanguageToggle from '../ui/LanguageToggle';

const MainContent = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-center min-h-screen px-6 md:px-8 text-center md:text-left relative overflow-hidden pt-24 md:pt-0 pb-16 md:pb-0">
      {/* Top-Right Quick Controls (Visible immediately on Hero before scrolling) */}
      <div className="absolute top-5 right-5 sm:top-6 sm:right-8 z-20 flex items-center gap-2">
        <LanguageToggle />
        <button
          type="button"
          onClick={toggleTheme}
          className="p-1.5 border border-gray-300 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-sm text-gray-900 dark:text-white hover:border-black dark:hover:border-white transition-colors cursor-pointer"
          aria-label={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
          title={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
        >
          {theme === 'dark' ? <FiSun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <FiMoon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
        </button>
      </div>
      {/* Konten Teks */}
      <div className="mt-8 md:mt-0 md:mr-12 z-10">
        {/* Teks Nama dengan Masked Slide-Up (Single H1 for SEO/Accessibility) */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide leading-tight text-gray-900 dark:text-white">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              MARCHELINO
            </motion.span>
          </span>
          <span className="block overflow-hidden mt-1">
            <motion.span
              initial={{ y: 70, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              KURNIAWAN
            </motion.span>
          </span>
        </h1>

        {/* Subtitle & Animated Line */}
        <div className="mt-4 flex justify-center md:justify-start">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-col items-center md:items-start w-fit"
          >
            <p className="text-sm sm:text-base md:text-lg font-semibold tracking-wider text-gray-800 dark:text-gray-200">
              {t('hero.subtitle')}
            </p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-[2px] bg-black dark:bg-white mt-1 w-full block"
            />
          </motion.div>
        </div>
      </div>

      {/* Gambar Profil dengan Scale & Shadow Entrance */}
      <motion.div
        initial={{ scale: 0.88, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-40 h-52 sm:w-48 sm:h-64 md:w-56 md:h-72 group cursor-pointer mb-6 md:mb-0 z-0"
      >
        <img
          src="/images/me1.webp"
          alt=""
          aria-hidden="true"
          width="224"
          height="288"
          fetchPriority="high"
          decoding="sync"
          className="absolute top-3 left-3 opacity-20 dark:opacity-10 w-full transition-all duration-500 group-hover:top-0 group-hover:left-0 pointer-events-none"
        />
        <img
          src="/images/me1.webp"
          alt="Acelino (Marchelino Kurniawan) - Frontend Developer & Web Designer"
          width="224"
          height="288"
          fetchPriority="high"
          decoding="sync"
          className="relative z-10 w-full transition-all duration-500 group-hover:scale-105"
        />
      </motion.div>

      {/* Subtle Scroll Cue */}
      <a
        href="#about"
        aria-label={t('hero.scrollAria')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.25em] uppercase text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        {t('hero.scrollCue')}
      </a>
    </div>
  );
};

export default MainContent;
