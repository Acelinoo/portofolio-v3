import React from 'react';
import { FiFileText, FiAward, FiExternalLink } from 'react-icons/fi';
import SplitLineReveal from '../animations/SplitLineReveal';

const About = () => {
  return (
    <div className="relative w-full flex items-center justify-center bg-black text-white py-20 md:py-28 lg:py-36 px-4 sm:px-6 overflow-hidden">
      {/* Main Content Area */}
      <div className="w-full max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-8 md:px-12 lg:px-16 gap-10 lg:gap-20 relative z-10">
        {/* Teks Kiri */}
        <div className="lg:w-3/5 w-full text-left">
          {/* Section Tag + Location */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase font-semibold">
              ABOUT
            </span>
            <span className="h-[1px] w-8 bg-gray-700 hidden sm:block" />
            <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">
              BANDUNG, WEST JAVA, INDONESIA
            </span>
          </div>

          {/* Large Statement Typography */}
          <SplitLineReveal
            as="h2"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[42px] font-normal leading-[1.3] md:leading-[1.25] tracking-tight text-white font-sans mb-6"
          >
            I'm Marchelino Kurniawan (Acelino) — a Frontend Developer &amp; Web Designer based in Bandung, Indonesia.
          </SplitLineReveal>

          {/* Narrative Paragraphs */}
          <div className="space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-gray-300 font-sans font-normal max-w-2xl mb-8">
            <SplitLineReveal delay={0.1}>
              I am pursuing a Diploma 3 (D3) in Informatics Management at Universitas Komputer Indonesia (UNIKOM, Oct 2024 – Sep 2027) following a vocational Software Engineering background at SMK Yadika Soreang. Previously, I completed a one-year remote internship as a Junior Web Developer at PT Nusantech (Aug 2023 – Aug 2024), contributing to a Hotel Booking &amp; Reservation System across UI/UX implementation, web components, testing, and backend/database integration.
            </SplitLineReveal>
            <SplitLineReveal delay={0.2}>
              Currently, I work part-time as a Frontend Developer at Gerobaklink (May 2026 – Present) while building responsive websites, e-commerce storefronts, and interactive web applications. I specialize in HTML5, CSS3, JavaScript, TypeScript, React, Next.js, and Tailwind CSS—backed by SQL and networking fundamentals, clean UI/UX craft, and AI-assisted workflows—and I am currently prioritizing remote / WFH opportunities (part-time, internship, or freelance) while completing my D3 degree.
            </SplitLineReveal>
          </div>

          {/* 2x2 Scannable Summary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-gray-800 font-mono text-xs">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">CORE ROLE</span>
              <span className="text-gray-200 font-semibold">Frontend Dev · Web Design · UI/UX</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">EXPERIENCE</span>
              <span className="text-gray-200 font-semibold">PT Nusantech (1 Yr) · Gerobaklink</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">TECH &amp; IT</span>
              <span className="text-gray-200 font-semibold">React · Next.js · SQL · CCNA Intro</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[10px] tracking-widest text-gray-500 uppercase">AVAILABILITY</span>
              <span className="text-gray-200 font-semibold">Remote / WFH Preferred · Active D3 Student</span>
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
              title="View & Download Curriculum Vitae"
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

            {/* Verified Certifications Section */}
            <div className="border border-gray-800 bg-gray-950/80 p-3.5 flex flex-col gap-2.5">
              <div className="flex items-center justify-between pb-2 border-b border-gray-800">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400 font-semibold flex items-center gap-1.5">
                  <FiAward className="w-3.5 h-3.5 text-gray-300" />
                  VERIFIED CERTIFICATES
                </span>
                <span className="font-mono text-[10px] text-gray-400 font-bold">
                  (05)
                </span>
              </div>

              {/* Certificate 1: MySkill Front-End */}
              <a
                href="/sertifikat/myskill-frontend-development-introduction.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-start justify-between gap-2 p-2 hover:bg-white/5 border border-transparent hover:border-gray-800 transition-all duration-200"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-200 group-hover/item:text-white transition-colors leading-snug">
                    Front-End Development Introduction
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    MySkill • Dec 24, 2026
                  </span>
                </div>
                <FiExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white shrink-0 mt-0.5 transition-colors" />
              </a>

              {/* Certificate 2: MySkill Career in Web Dev */}
              <a
                href="/sertifikat/myskill-career-in-website-development.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-start justify-between gap-2 p-2 hover:bg-white/5 border border-transparent hover:border-gray-800 transition-all duration-200"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-200 group-hover/item:text-white transition-colors leading-snug">
                    Career in Website Development
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    MySkill • Dec 24, 2026
                  </span>
                </div>
                <FiExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white shrink-0 mt-0.5 transition-colors" />
              </a>

              {/* Certificate 3: Cisco CCNA */}
              <a
                href="/sertifikat/cisco-ccna-introduction-to-networks.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-start justify-between gap-2 p-2 hover:bg-white/5 border border-transparent hover:border-gray-800 transition-all duration-200"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-200 group-hover/item:text-white transition-colors leading-snug">
                    CCNA: Introduction to Networks
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    Cisco Networking Academy • Aug 7, 2025
                  </span>
                </div>
                <FiExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white shrink-0 mt-0.5 transition-colors" />
              </a>

              {/* Certificate 2: Dicoding Web Dasar */}
              <a
                href="/sertifikat/dicoding-pemrograman-web-dasar.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-start justify-between gap-2 p-2 hover:bg-white/5 border border-transparent hover:border-gray-800 transition-all duration-200"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-200 group-hover/item:text-white transition-colors leading-snug">
                    Belajar Dasar Pemrograman Web
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    Dicoding Indonesia • Oct 2024 • ID: N9ZOYO6W0PG5
                  </span>
                </div>
                <FiExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white shrink-0 mt-0.5 transition-colors" />
              </a>

              {/* Certificate 3: Dicoding SQL Dasar */}
              <a
                href="/sertifikat/dicoding-sql-dasar.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex items-start justify-between gap-2 p-2 hover:bg-white/5 border border-transparent hover:border-gray-800 transition-all duration-200"
              >
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-gray-200 group-hover/item:text-white transition-colors leading-snug">
                    Belajar Dasar SQL
                  </span>
                  <span className="text-[10px] font-mono text-gray-500">
                    Dicoding Indonesia • Apr 2025 • ID: JMZVEW7MOPN9
                  </span>
                </div>
                <FiExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white shrink-0 mt-0.5 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
