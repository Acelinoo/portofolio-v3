import React from 'react';
import { FiFileText } from 'react-icons/fi';
import SplitLineReveal from '../animations/SplitLineReveal';
import { useLanguage } from '../../../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="relative w-full flex items-center justify-center bg-black text-white py-20 md:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      {/* Main Content Area */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 gap-10 lg:gap-20 relative z-10">
        {/* Teks Kiri */}
        <div className="lg:w-3/5 w-full text-left">
          {/* Section Tag + Location */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase font-semibold">
              {t('about.tag')}
            </span>
            <span className="h-[1px] w-8 bg-gray-700 hidden sm:block" />
            <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
              {t('about.location')}
            </span>
          </div>

          {/* Large Statement Typography */}
          <SplitLineReveal
            as="h2"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] font-normal leading-[1.3] md:leading-[1.25] tracking-tight text-white font-sans mb-6"
          >
            {t('about.headline')}
          </SplitLineReveal>

          {/* Narrative Paragraphs */}
          <div className="space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 font-sans font-normal max-w-2xl mb-8">
            <SplitLineReveal delay={0.1}>
              {t('about.p1')}
            </SplitLineReveal>
            <SplitLineReveal delay={0.2}>
              {t('about.p2')}
            </SplitLineReveal>
          </div>

          {/* 2x2 Scannable Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-gray-800 font-mono text-xs">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">{t('about.roleLabel')}</span>
              <span className="text-gray-200 font-semibold">{t('about.roleValue')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">{t('about.expLabel')}</span>
              <span className="text-gray-200 font-semibold">{t('about.expValue')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">{t('about.techLabel')}</span>
              <span className="text-gray-200 font-semibold">{t('about.techValue')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">{t('about.availLabel')}</span>
              <span className="text-gray-200 font-semibold">{t('about.availValue')}</span>
            </div>
          </div>
        </div>

        {/* Gambar Kanan & Credentials (CV + Sertifikasi) */}
        <div className="lg:w-2/5 w-full flex flex-col items-center lg:items-end">
          {/* Foto Container */}
          <div className="relative w-52 h-70 sm:w-60 sm:h-80 md:w-68 md:h-92 lg:w-76 lg:h-[400px] group cursor-pointer mb-8">
            <div className="absolute -top-3.5 left-0 right-0 h-[1px] bg-gray-800 group-hover:bg-gray-600 transition-colors duration-300" />
            <div className="absolute -bottom-3.5 left-0 right-0 h-[1px] bg-gray-800 group-hover:bg-gray-600 transition-colors duration-300" />

            <img
              src="/images/me3.webp"
              alt=""
              aria-hidden="true"
              width="320"
              height="400"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover absolute top-4 left-4 opacity-25 transition-all duration-500 group-hover:top-0 group-hover:left-0 brightness-75 pointer-events-none"
            />
            <img
              src="/images/me3.webp"
              alt="Acelino (Marchelino Kurniawan) - Frontend Developer & Web Designer"
              width="320"
              height="400"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* Credentials Area (CV & Sertifikat) */}
          <div className="w-52 sm:w-60 md:w-68 lg:w-76 flex flex-col gap-3.5">
            {/* CV Download / View Button */}
            <a
              href="/cv/Marchelino_Kurniawan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group/cv relative flex items-center justify-between px-4 py-3 bg-white text-black hover:bg-gray-200 transition-all duration-300 shadow-md font-mono"
              title={t('about.cvTitle')}
            >
              <div className="flex items-center gap-2.5">
                <FiFileText className="w-4 h-4 text-black shrink-0" />
                <span className="text-xs uppercase tracking-wider font-bold">
                  CURRICULUM VITAE
                </span>
              </div>
              <span className="text-[10px] bg-black text-white px-2 py-0.5 uppercase tracking-widest font-semibold group-hover/cv:bg-gray-800 transition-colors">
                PDF
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
