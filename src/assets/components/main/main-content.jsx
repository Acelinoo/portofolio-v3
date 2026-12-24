import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { useTransitionNavigate } from '../animations/TransitionContext';

const MainContent = () => {
  const navigateWithTransition = useTransitionNavigate();

  const handleFeaturedClick = (e) => {
    e.preventDefault();
    navigateWithTransition('/works/skyscapecaffe');
  };

  return (
    <div className="w-full max-w-7xl mx-auto min-h-screen px-5 sm:px-8 md:px-12 lg:px-16 pt-22 pb-12 lg:py-0 flex items-center overflow-x-clip">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Positioning, Value Proposition & Clear CTAs */}
        <div className="lg:col-span-6 text-left z-10 min-w-0">
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-2.5 mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gray-900 dark:bg-white shrink-0" aria-hidden="true" />
            <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
              Bandung, Indonesia &middot; Remote (10&ndash;20 hrs/wk)
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl xl:text-[64px] font-extrabold tracking-tight leading-[1.04] text-gray-900 dark:text-white"
            >
              MARCHELINO
              <br />
              KURNIAWAN
            </motion.h1>
          </div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 inline-flex flex-col w-fit max-w-full"
          >
            <p className="text-[11px] sm:text-sm md:text-[15px] font-mono font-bold tracking-[0.1em] sm:tracking-[0.12em] leading-snug text-gray-800 dark:text-gray-200 uppercase">
              Web Designer &amp; Frontend Developer
              <span className="text-gray-400 dark:text-gray-500 font-normal"> &middot; Acelino</span>
            </p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              style={{ originX: 0 }}
              className="h-[2px] bg-gray-900 dark:bg-white mt-1.5 w-full block"
            />
          </motion.div>

          <motion.p
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-sm sm:text-base md:text-[17px] leading-relaxed text-gray-600 dark:text-gray-400 max-w-xl"
          >
            Designing and building clean, responsive desktop and mobile websites for small businesses and digital products&mdash;combining HTML5, CSS3, React, and Next.js with AI-assisted workflows.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="#works"
              className="group inline-flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors duration-200 font-mono text-xs uppercase tracking-widest font-bold"
            >
              <span>View Selected Work</span>
              <FiArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white hover:border-black dark:hover:border-white transition-colors duration-200 font-mono text-xs uppercase tracking-widest font-bold"
            >
              <span>Get in Touch</span>
            </a>
          </motion.div>

          {/* Recruiter Quick Links */}
          <motion.div
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 pt-5 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-gray-600 dark:text-gray-400"
          >
            <a
              href="https://www.linkedin.com/in/marchelino-kurniawan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors font-semibold"
            >
              <span>LinkedIn</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://github.com/Acelinoo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-black dark:hover:text-white transition-colors font-semibold"
            >
              <span>GitHub</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="/cv/Marchelino_Kurniawan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-black dark:hover:text-white transition-colors font-semibold"
            >
              <FiFileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Featured Work Preview Card */}
        <motion.div
          initial={{ scale: 0.96, y: 24, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 w-full min-w-0"
        >
          <a
            href="/works/skyscapecaffe"
            onClick={handleFeaturedClick}
            className="group block border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-neutral-950 p-3 sm:p-4 transition-colors duration-300 hover:border-gray-900 dark:hover:border-white shadow-sm"
            aria-label="View case study for Skyscape Caffe"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-gray-200 dark:border-gray-800">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gray-500 dark:text-gray-400 font-semibold truncate">
                Featured SMB Build &middot; 01 &mdash; Skyscape Caffe
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-gray-900 dark:text-white font-semibold shrink-0">
                Case Study
                <FiArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>

            <div className="relative w-full aspect-[1024/520] overflow-hidden bg-white dark:bg-black border border-gray-200/80 dark:border-gray-800">
              <img
                src="/images/skyscapecaffe.webp"
                alt="Skyscape Caffe — editorial monochrome hospitality website designed and built by Marchelino Kurniawan"
                width="1024"
                height="520"
                fetchpriority="high"
                decoding="sync"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {['Responsive Design', 'Editorial UI', 'HTML5 / CSS3'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-gray-600 dark:text-gray-400 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 px-2 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Next.js &middot; Tailwind CSS
              </span>
            </div>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default MainContent;
