import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowUpRight,
  FiAward,
  FiExternalLink,
  FiFileText,
  FiLayers,
  FiShield,
  FiX,
} from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useProjects } from '../../../context/ProjectsContext';
import { certificatesData } from '../../../data/certificatesData';
import { useTransitionNavigate } from '../animations/TransitionContext';
import SplitLineReveal from '../animations/SplitLineReveal';

gsap.registerPlugin(ScrollTrigger);

const WORKS_TABS = [
  { id: 'projects', label: 'Projects', icon: FiLayers },
  { id: 'certificates', label: 'Certificates', icon: FiAward },
];

const Works = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedCert, setSelectedCert] = useState(null);
  const navigateWithTransition = useTransitionNavigate();
  const { projects, featuredProjects } = useProjects();

  // Refresh GSAP ScrollTrigger when switching tabs so downstream triggers stay aligned
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Close certificate modal on Escape key
  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const handleProjectClick = (e, slug) => {
    e.preventDefault();
    navigateWithTransition(`/works/${slug}`);
  };

  const handleViewAllClick = (e) => {
    e.preventDefault();
    navigateWithTransition('/works');
  };

  const activeCount =
    activeTab === 'projects' ? featuredProjects.length : certificatesData.length;

  return (
    <section
      id="works"
      className="w-full py-16 sm:py-24 md:py-32 lg:py-36 px-4 sm:px-6 md:px-12 lg:px-20 bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Header: Monospace Tag + Massive 'Selected works.' Display */}
        <div className="mb-8 sm:mb-12 md:mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-5">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase font-semibold">
                (WORKS / {activeTab === 'projects' ? 'PROJECTS' : 'CERTIFICATES'} &mdash;{' '}
                {String(activeCount).padStart(2, '0')})
              </span>
              <span className="h-[1px] w-12 bg-gray-200 dark:bg-gray-800" />
            </div>

            <SplitLineReveal
              as="h2"
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-normal font-sans tracking-tight text-gray-900 dark:text-white leading-[1.05]"
            >
              Selected works.
            </SplitLineReveal>
          </div>

          <p className="font-mono text-xs sm:text-sm text-gray-500 uppercase tracking-widest max-w-xs">
            {activeTab === 'projects'
              ? `Showcasing ${featuredProjects.length} live web applications and responsive websites—combining clean UI/UX design, modern frontend engineering, and cross-device performance.`
              : `Verified ${certificatesData.length} technical certifications across frontend engineering, web fundamentals, SQL databases, and networking.`}
          </p>
        </div>

        {/* 2-Tab Selector: Projects vs Certificates */}
        <div className="mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-gray-200 dark:border-gray-800">
          <div
            role="tablist"
            aria-label="Works category selector"
            className="inline-grid grid-cols-2 w-full sm:w-auto p-1 bg-gray-100 dark:bg-gray-950 border border-gray-200 dark:border-gray-800"
          >
            {WORKS_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              const count =
                tab.id === 'projects' ? featuredProjects.length : certificatesData.length;

              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-5 sm:px-8 py-3 sm:py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold transition-colors duration-200 cursor-pointer flex items-center justify-center gap-2.5 ${
                    isActive
                      ? 'text-white dark:text-black'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="worksTabIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-black dark:bg-white shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 shrink-0" />
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 text-[10px] px-1.5 py-0.5 font-mono ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-black/15 dark:text-black'
                        : 'bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[11px] text-gray-400 uppercase tracking-widest hidden sm:inline-block">
            Select category to explore
          </span>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'projects' ? (
            <motion.div
              key="projects-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 2-Column Responsive Card Grid for Projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
                {featuredProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col justify-between"
                  >
                    {/* Screenshot Container matching exact 1024x520 viewport */}
                    <a
                      href={`/works/${project.slug}`}
                      onClick={(e) => handleProjectClick(e, project.slug)}
                      aria-label={`View case study for ${project.title}`}
                      className="relative w-full aspect-[1024/520] overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black block mb-4 sm:mb-5 cursor-pointer"
                    >
                      <img
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        width="1024"
                        height="520"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500 will-change-transform"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    </a>

                    {/* Project Metadata & Title */}
                    <div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
                        <div>
                          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1 block">
                            {project.category}
                          </span>
                          <a
                            href={`/works/${project.slug}`}
                            onClick={(e) => handleProjectClick(e, project.slug)}
                            className="text-xl sm:text-2xl md:text-3xl font-bold font-sans tracking-tight text-gray-900 dark:text-white group-hover:opacity-60 transition-opacity block cursor-pointer"
                          >
                            {project.title}
                          </a>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 shrink-0 mt-1">
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open live website for ${project.title}`}
                              className="px-2.5 h-9 sm:h-11 border border-gray-300 dark:border-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all font-mono text-[10px] uppercase tracking-wider font-semibold cursor-pointer whitespace-nowrap"
                              title="Open Live Website"
                            >
                              Live &#8599;
                            </a>
                          )}
                          <a
                            href={`/works/${project.slug}`}
                            onClick={(e) => handleProjectClick(e, project.slug)}
                            aria-label={`Read case study for ${project.title}`}
                            className="w-9 h-9 sm:w-11 sm:h-11 border border-gray-300 dark:border-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shrink-0 font-mono text-xs cursor-pointer"
                            title="View Case Study"
                          >
                            <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                          </a>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3 sm:mb-4">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {(project.tech || project.stack || []).map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] sm:text-[11px] font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/60 px-2.5 py-1 border border-gray-200 dark:border-gray-800"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom CTA Button: View All Works */}
              <div className="mt-14 sm:mt-20 md:mt-24 pt-10 border-t border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-xs text-gray-400 uppercase tracking-widest block mb-1">
                    PORTFOLIO ARCHIVE
                  </span>
                  <p className="text-sm sm:text-base font-sans text-gray-700 dark:text-gray-300">
                    Explore the complete collection of {projects.length} web applications &amp; websites.
                  </p>
                </div>

                <a
                  href="/works"
                  onClick={handleViewAllClick}
                  className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-4.5 bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-300 font-mono text-xs sm:text-sm uppercase tracking-widest font-semibold shrink-0 cursor-pointer shadow-md hover:shadow-xl"
                >
                  <span>View All Projects ({projects.length})</span>
                  <FiArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="certificates-panel"
              role="tabpanel"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* 2-Column Responsive Card Grid for Certificates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
                {certificatesData.map((cert) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col justify-between"
                  >
                    {/* Certificate Visual Frame */}
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      aria-label={`Preview certificate ${cert.title}`}
                      className="relative w-full aspect-[1024/520] overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-950 p-6 sm:p-8 flex flex-col justify-between text-left mb-4 sm:mb-5 cursor-pointer transition-colors duration-300 hover:border-gray-400 dark:hover:border-gray-600"
                    >
                      {/* Top Row: Number & Verified Badge */}
                      <div className="flex items-center justify-between w-full">
                        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-semibold">
                          (CERT &mdash; {cert.number})
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 font-mono text-[10px] uppercase tracking-wider text-gray-700 dark:text-gray-300">
                          <FiShield className="w-3 h-3" />
                          Verified
                        </span>
                      </div>

                      {/* Center: Issuer & Title */}
                      <div className="my-auto py-2">
                        <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 block mb-1.5">
                          {cert.issuer}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-bold font-sans tracking-tight text-gray-900 dark:text-white leading-snug group-hover:opacity-75 transition-opacity">
                          {cert.title}
                        </h3>
                      </div>

                      {/* Bottom Row: Date & Preview Prompt */}
                      <div className="flex items-center justify-between w-full pt-3 border-t border-gray-200/80 dark:border-gray-800/80">
                        <span className="font-mono text-[10px] sm:text-xs text-gray-500 dark:text-gray-400">
                          Issued {cert.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-gray-900 dark:text-white group-hover:translate-x-0.5 transition-transform">
                          <FiFileText className="w-3.5 h-3.5" />
                          Preview PDF
                        </span>
                      </div>
                    </button>

                    {/* Certificate Metadata & Actions */}
                    <div>
                      <div className="flex items-start justify-between gap-3 sm:gap-4 mb-2">
                        <div>
                          <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-semibold mb-1 block">
                            {cert.category} &bull; {cert.issuer}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedCert(cert)}
                            className="text-left text-xl sm:text-2xl md:text-3xl font-bold font-sans tracking-tight text-gray-900 dark:text-white group-hover:opacity-60 transition-opacity block cursor-pointer"
                          >
                            {cert.title}
                          </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 shrink-0 mt-1">
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Verify ${cert.title} credential`}
                              className="px-2.5 h-9 sm:h-11 border border-gray-300 dark:border-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all font-mono text-[10px] uppercase tracking-wider font-semibold cursor-pointer whitespace-nowrap"
                              title="Verify Credential"
                            >
                              Verify &#8599;
                            </a>
                          )}
                          <a
                            href={cert.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open PDF for ${cert.title}`}
                            className="w-9 h-9 sm:w-11 sm:h-11 border border-gray-300 dark:border-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all shrink-0 font-mono text-xs cursor-pointer"
                            title="Open PDF in New Tab"
                          >
                            <FiExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                          </a>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed mb-3 sm:mb-4">
                        {cert.description}
                      </p>

                      {/* Skill Tags */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {cert.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] sm:text-[11px] font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/60 px-2.5 py-1 border border-gray-200 dark:border-gray-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Certificate PDF Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-gray-200 dark:border-gray-800">
                <div>
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 block mb-1">
                    {selectedCert.issuer} &bull; {selectedCert.date}
                    {selectedCert.credentialId ? ` • ID: ${selectedCert.credentialId}` : ''}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold font-sans text-gray-900 dark:text-white">
                    {selectedCert.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 border border-gray-300 dark:border-gray-800 font-mono text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                    >
                      Verify &#8599;
                    </a>
                  )}
                  <a
                    href={selectedCert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 bg-black dark:bg-white text-white dark:text-black font-mono text-[10px] sm:text-xs uppercase tracking-wider font-semibold hover:opacity-80 transition-opacity"
                  >
                    Open PDF &#8599;
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="p-2 border border-gray-300 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    <FiX className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* PDF Viewer */}
              <div className="w-full h-[65vh] sm:h-[72vh] bg-gray-100 dark:bg-black">
                <iframe
                  src={selectedCert.pdf}
                  title={selectedCert.title}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Works;
