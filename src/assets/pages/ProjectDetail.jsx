import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowUpRight, FiSun, FiMoon } from 'react-icons/fi';
import { useProjects } from '../../context/ProjectsContext';
import { useLanguage } from '../../context/LanguageContext';
import { projectDescriptionsId } from '../../data/translations';
import { useTheme } from '../components/theme/ThemeContext';
import { useTransitionNavigate } from '../components/animations/TransitionContext';
import SplitLineReveal from '../components/animations/SplitLineReveal';
import Footer from '../components/footer/footer';
import ProjectMediaPreview from '../components/works/ProjectMediaPreview';
import LanguageToggle from '../components/ui/LanguageToggle';

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigateWithTransition = useTransitionNavigate();
  const { theme, toggleTheme } = useTheme();
  const { projects, allProjects } = useProjects();
  const { lang, t } = useLanguage();

  // Find project by slug
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project =
    currentIndex !== -1
      ? projects[currentIndex]
      : allProjects?.find((p) => p.slug === slug);

  // Scroll to top on page load / slug change
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    }
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-black text-gray-900 dark:text-white px-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 font-sans">{t('projectDetail.notFoundTitle')}</h1>
        <p className="text-gray-500 mb-8 font-mono text-sm">
          {t('projectDetail.notFoundDesc')}
        </p>
        <button
          onClick={() => navigateWithTransition('/')}
          className="px-6 py-3 bg-black dark:bg-white text-white dark:text-black font-mono text-xs uppercase tracking-widest cursor-pointer"
        >
          {t('projectDetail.returnHome')}
        </button>
      </div>
    );
  }

  // Next & Previous projects for seamless cycling
  const prevProject =
    currentIndex > 0
      ? projects[currentIndex - 1]
      : projects[projects.length - 1];
  const nextProject =
    currentIndex !== -1 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : projects[0];

  const handleBackToWorks = (e) => {
    e.preventDefault();
    navigateWithTransition('/works');
  };

  const handleNavigateProject = (e, targetSlug) => {
    e.preventDefault();
    navigateWithTransition(`/works/${targetSlug}`);
  };

  return (
    <div className="w-full min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
      
      {/* Top Floating Minimal Nav Header */}
      <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-900 px-4 sm:px-6 md:px-12 lg:px-20 py-4 transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a
            href="/works"
            onClick={handleBackToWorks}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-widest text-gray-900 dark:text-white hover:opacity-60 transition-opacity cursor-pointer"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>{t('projectDetail.allWorks')}</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider px-3 py-1.5 border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all"
            >
              <span>{t('projectDetail.liveWebsite')}</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <LanguageToggle />

            <button
              onClick={toggleTheme}
              className="p-1.5 text-base hover:opacity-70 transition-opacity cursor-pointer text-gray-900 dark:text-white"
              aria-label={theme === 'dark' ? t('nav.switchToLight') : t('nav.switchToDark')}
            >
              {theme === 'dark' ? <FiSun /> : <FiMoon />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Project Hero Header */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20 pt-12 sm:pt-16 md:pt-24 pb-20 sm:pb-28">
        
        {/* Number Tag & Large Project Title */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase font-semibold">
              ({t('projectDetail.projectTag')} — {project.number})
            </span>
            <span className="h-[1px] w-12 bg-gray-200 dark:bg-gray-800" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-400 font-semibold">
              {project.category}
            </span>
          </div>

          <SplitLineReveal
            as="h1"
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal font-sans tracking-tight text-gray-900 dark:text-white leading-[1.05] mb-6"
          >
            {project.title}
          </SplitLineReveal>

          <SplitLineReveal
            as="p"
            delay={0.15}
            className="text-base sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 font-sans font-normal max-w-4xl leading-relaxed"
          >
            {lang === 'id' ? projectDescriptionsId[project.slug] || project.description : project.description}
          </SplitLineReveal>
        </div>

        {/* Top Metadata Row */}
        <div className="border-y border-gray-200 dark:border-gray-800 py-6 sm:py-8 my-10 sm:my-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 font-mono text-xs sm:text-sm">
          {/* Client */}
          <div>
            <span className="text-gray-400 uppercase tracking-widest block mb-1 text-[11px]">
              {t('projectDetail.client')}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {project.client}
            </span>
          </div>

          {/* Role */}
          <div>
            <span className="text-gray-400 uppercase tracking-widest block mb-1 text-[11px]">
              {t('projectDetail.role')}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {project.role}
            </span>
          </div>

          {/* Timeline / Started */}
          <div>
            <span className="text-gray-400 uppercase tracking-widest block mb-1 text-[11px]">
              {t('projectDetail.timeline')}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {project.timeline || (project.started ? `Started ${project.started}` : project.year)}
            </span>
          </div>

          {/* Stack */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-1">
            <span className="text-gray-400 uppercase tracking-widest block mb-1 text-[11px]">
              {t('projectDetail.stack')}
            </span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {(project.stack || project.tech || []).join(' • ')}
            </span>
          </div>

          {/* Live */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <span className="text-gray-400 uppercase tracking-widest block mb-1 text-[11px]">
              {t('projectDetail.liveDemo')}
            </span>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-900 dark:text-white hover:opacity-60 transition-opacity inline-flex items-center gap-1 underline underline-offset-4"
            >
              <span>{t('projectDetail.visitWebsite')}</span>
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Full-Width Preview Showcase Mockup */}
        <div className="w-full aspect-[1024/520] border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-neutral-950 overflow-hidden mb-16 sm:mb-24 shadow-sm">
          <ProjectMediaPreview
            key={project.slug}
            image={project.image}
            previewVideo={project.previewVideo}
            alt={`${project.title} Interface Showcase`}
            mode="autoplay"
            priority
          />
        </div>

        {/* 2-Column Editorial Breakdown */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-20 ${
            Array.isArray(project.features) && project.features.length > 0
              ? 'mb-16 sm:mb-20'
              : 'mb-20 sm:mb-28 border-b border-gray-200 dark:border-gray-800 pb-16 sm:pb-24'
          }`}
        >
          {/* Column 1: The Brief */}
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-400 font-semibold block mb-2">
              {t('projectDetail.briefTag')}
            </span>
            <SplitLineReveal
              as="h2"
              className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-gray-900 dark:text-white mb-4"
            >
              {t('projectDetail.briefTitle')}
            </SplitLineReveal>
            <div className="space-y-4">
              {(Array.isArray(project.brief) ? project.brief : [project.brief].filter(Boolean)).map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Column 2: Challenge & Solution */}
          <div className="lg:col-span-6 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-400 font-semibold block mb-2">
              {t('projectDetail.challengeTag')}
            </span>
            <SplitLineReveal
              as="h2"
              className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-gray-900 dark:text-white mb-4"
            >
              {t('projectDetail.challengeTitle')}
            </SplitLineReveal>
            <div className="space-y-4">
              {(Array.isArray(project.challenge) ? project.challenge : [project.challenge].filter(Boolean)).map((paragraph, idx) => (
                <p key={idx} className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Key Features & Deliverables */}
        {Array.isArray(project.features) && project.features.length > 0 && (
          <div className="mb-20 sm:mb-28 border-t border-b border-gray-200 dark:border-gray-800 py-14 sm:py-20">
            <span className="font-mono text-xs uppercase tracking-widest text-gray-400 font-semibold block mb-2">
              {t('projectDetail.featuresTag')}
            </span>
            <SplitLineReveal
              as="h2"
              className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-gray-900 dark:text-white mb-8 sm:mb-10"
            >
              {t('projectDetail.featuresTitle')}
            </SplitLineReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {project.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 dark:border-gray-800 p-5 sm:p-6 flex items-start gap-4"
                >
                  <span className="font-mono text-xs font-bold text-gray-400 shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 font-sans leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Next / Previous Project Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-6">
          {/* Previous Project Card */}
          <a
            href={`/works/${prevProject.slug}`}
            onClick={(e) => handleNavigateProject(e, prevProject.slug)}
            className="p-6 sm:p-8 border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all group block cursor-pointer"
          >
            <span className="font-mono text-xs text-gray-400 uppercase tracking-widest block mb-2">
              {t('projectDetail.prevProject')}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-sans text-gray-900 dark:text-white group-hover:opacity-70 transition-opacity">
              {prevProject.title}
            </h3>
            <span className="font-mono text-xs text-gray-500 uppercase mt-1 block">
              {prevProject.category}
            </span>
          </a>

          {/* Next Project Card */}
          <a
            href={`/works/${nextProject.slug}`}
            onClick={(e) => handleNavigateProject(e, nextProject.slug)}
            className="p-6 sm:p-8 border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white transition-all group block md:text-right cursor-pointer"
          >
            <span className="font-mono text-xs text-gray-400 uppercase tracking-widest block mb-2">
              {t('projectDetail.nextProject')}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-sans text-gray-900 dark:text-white group-hover:opacity-70 transition-opacity">
              {nextProject.title}
            </h3>
            <span className="font-mono text-xs text-gray-500 uppercase mt-1 block">
              {nextProject.category}
            </span>
          </a>
        </div>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProjectDetail;
