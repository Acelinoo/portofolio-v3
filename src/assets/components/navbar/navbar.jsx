import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSun, FiMoon, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useTheme } from '../theme/ThemeContext';

const navContainerVariants = {
  hidden: {
    y: -80,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.04,
      delayChildren: 0.03,
    },
  },
};

const navItemVariants = {
  hidden: { y: -12, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const lastScrollY = useRef(0);
  const showNavbarRef = useRef(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const delta = currentScrollY - lastScrollY.current;

          if (currentScrollY <= 80) {
            if (!showNavbarRef.current) {
              showNavbarRef.current = true;
              setShowNavbar(true);
            }
          } else if (Math.abs(delta) > 6) {
            if (delta < 0) {
              if (!showNavbarRef.current) {
                showNavbarRef.current = true;
                setShowNavbar(true);
              }
            } else if (currentScrollY > 120) {
              if (showNavbarRef.current) {
                showNavbarRef.current = false;
                setShowNavbar(false);
                setDropdownOpen(false);
              }
            }
          }

          lastScrollY.current = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const primaryLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/#about' },
    { name: 'Journey', href: '/#journey' },
    { name: 'Works', href: '/#works' },
  ];

  const secondaryLinks = [
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <motion.nav
      variants={navContainerVariants}
      initial="visible"
      animate={showNavbar ? 'visible' : 'hidden'}
      style={{ pointerEvents: showNavbar ? 'auto' : 'none' }}
      className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 bg-white/85 dark:bg-black/80 backdrop-blur-md border border-gray-200/80 dark:border-gray-800/80 text-gray-900 dark:text-white rounded-full shadow-sm px-4 sm:px-6 py-2.5 flex justify-center items-center gap-3.5 sm:gap-6 md:gap-7 z-50 max-w-[94vw] transition-colors duration-300"
    >
      {primaryLinks.map((item) => (
        <motion.a
          key={item.name}
          variants={navItemVariants}
          href={item.href}
          className="text-[11px] sm:text-xs font-mono font-bold uppercase hover:opacity-60 transition-opacity duration-200 inline-block tracking-wider whitespace-nowrap"
        >
          {item.name}
        </motion.a>
      ))}

      {secondaryLinks.map((item) => (
        <motion.a
          key={item.name}
          variants={navItemVariants}
          href={item.href}
          className="hidden md:inline-block text-[11px] sm:text-xs font-mono font-bold uppercase hover:opacity-60 transition-opacity duration-200 tracking-wider whitespace-nowrap"
        >
          {item.name}
        </motion.a>
      ))}

      {/* Mobile Dropdown for Secondary Links */}
      <div ref={dropdownRef} className="relative md:hidden">
        <motion.button
          variants={navItemVariants}
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 cursor-pointer bg-transparent border-0 text-gray-900 dark:text-white p-0"
          aria-expanded={dropdownOpen}
          aria-label="Toggle navigation menu dropdown"
        >
          <span>More</span>
          {dropdownOpen ? (
            <FiChevronUp className="w-3.5 h-3.5" />
          ) : (
            <FiChevronDown className="w-3.5 h-3.5" />
          )}
        </motion.button>

        <AnimatePresence>
          {dropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 top-full mt-3 w-36 bg-white/95 dark:bg-black/95 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded-xl p-1.5 shadow-xl backdrop-blur-lg flex flex-col gap-1 z-[60]"
            >
              {secondaryLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setDropdownOpen(false)}
                  className="px-3 py-2 text-xs font-mono font-bold uppercase tracking-widest rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-left block"
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <span className="h-3.5 w-[1px] bg-gray-200 dark:bg-gray-800 hidden sm:inline-block" aria-hidden="true" />

      <motion.button
        variants={navItemVariants}
        onClick={toggleTheme}
        className="text-sm sm:text-base hover:opacity-60 transition-opacity relative cursor-pointer flex items-center justify-center p-0 bg-transparent border-0 text-gray-900 dark:text-white shrink-0"
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </motion.button>
    </motion.nav>
  );
};

export default Navbar;
