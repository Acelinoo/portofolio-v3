import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUpRight, FiMinus, FiPlus, FiAward } from 'react-icons/fi';
import SplitLineReveal from '../animations/SplitLineReveal';
import { useLanguage } from '../../../context/LanguageContext';

const journeyData = [
  {
    id: '2026',
    year: '2026',
    periodLabel: 'Present',
    headline: 'Web Design, Frontend Delivery & Remote Work',
    summary: 'Gerobaklink (Part-time Frontend Developer) • Independent SMB Web Projects • MySkill Certifications',
    items: [
      {
        category: 'Experience',
        role: 'Frontend Developer (Part-time)',
        organization: 'Gerobaklink',
        period: 'May 2026 – Present',
        description:
          'Building responsive business websites and landing pages using React, Tailwind CSS, and clean frontend practices focused on visual hierarchy and cross-device usability.',
      },
      {
        category: 'Experience',
        role: 'Web Designer & Frontend Developer',
        organization: 'Independent Web Design & Frontend Projects',
        period: '2024 – Present',
        description:
          "Designing and deploying responsive desktop and mobile websites and web apps—including Skyscape Caffe, Bokis Soreang, Acelino's Store, and ISS Tracker—using HTML5, CSS3, Tailwind CSS, React, Next.js, and AI-assisted workflows.",
      },
      {
        category: 'Certifications',
        isBadge: true,
        role: 'Front-End Development Introduction & Career in Website Development',
        organization: 'MySkill',
        period: 'Dec 24, 2026',
        link: '/sertifikat/myskill-frontend-development-introduction.pdf',
        linkLabel: 'View Certificate',
        description:
          'Completed Website Development Fundamental e-learning courses covering front-end development foundations and web career pathways (IDs: MS-20261224-2Qtu4y8SA1nWQGtSmrAN & MS-20261224-OmgCO75fHoH2z84pTOOG).',
      },
    ],
  },
  {
    id: '2025',
    year: '2025',
    periodLabel: 'Credentials & Remote Reliability',
    headline: 'Verified Technical Certifications & Remote Support',
    summary: 'Cisco CCNA: Introduction to Networks • Dicoding SQL • CharshafHijab (Remote)',
    items: [
      {
        category: 'Certifications',
        isBadge: true,
        role: 'CCNA: Introduction to Networks',
        organization: 'Cisco Networking Academy',
        period: 'Aug 7, 2025',
        link: '/sertifikat/cisco-ccna-introduction-to-networks.pdf',
        linkLabel: 'View Certificate',
        description:
          'Completed Cisco Networking Academy coursework covering networking fundamentals, IP addressing, routing principles, and network architecture.',
      },
      {
        category: 'Certifications',
        isBadge: true,
        role: 'Belajar Dasar SQL (ID: JMZVEW7MOPN9)',
        organization: 'Dicoding Indonesia',
        period: 'Apr 2025 – Apr 2028',
        link: 'https://dicoding.com/certificates/JMZVEW7MOPN9',
        linkLabel: 'Verify Certificate',
        description:
          'Verified certification in relational database fundamentals and Structured Query Language queries.',
      },
      {
        category: 'Experience',
        role: 'Remote Co-Host & Live-Selling Support (Freelance)',
        organization: 'CharshafHijab',
        period: 'Mar 2025 – Mar 2026',
        description:
          'Supported scheduled remote live-selling operations, demonstrating reliable remote availability, time management, and clear customer-facing communication.',
      },
    ],
  },
  {
    id: '2024',
    year: '2024',
    periodLabel: 'Higher Education & Web Foundations',
    headline: 'Diploma 3 Study & Verified Web Fundamentals',
    summary: 'UNIKOM (Diploma 3 Informatics Management) • Dicoding Web Programming',
    items: [
      {
        category: 'Education',
        role: 'Diploma 3 (D3), Informatics Management (Manajemen Informatika)',
        organization: 'Universitas Komputer Indonesia (UNIKOM)',
        period: 'Oct 2024 – Sep 2027 (Expected)',
        link: 'https://unikom.ac.id/',
        linkLabel: 'Official Website',
        description:
          'Pursuing a Diploma 3 (D3) in Informatics Management while applying responsive web design, UI/UX, and frontend engineering fundamentals to live projects.',
      },
      {
        category: 'Certifications',
        isBadge: true,
        role: 'Belajar Dasar Pemrograman Web (ID: N9ZOYO6W0PG5)',
        organization: 'Dicoding Indonesia',
        period: 'Oct 2024 – Oct 2027',
        link: 'https://dicoding.com/certificates/N9ZOYO6W0PG5',
        linkLabel: 'Verify Certificate',
        description:
          'Verified certification in semantic HTML5, CSS3 layout systems, and responsive web development fundamentals.',
      },
    ],
  },
  {
    id: '2023',
    year: '2023',
    periodLabel: 'Industry Internship',
    headline: 'One-Year Remote Web Development Internship',
    summary: 'PT Nusantech — Junior Web Developer (Internship / PKL)',
    items: [
      {
        category: 'Experience',
        role: 'Junior Web Developer (Internship / PKL)',
        organization: 'PT Nusantech',
        period: 'Aug 2023 – Aug 2024 · Remote',
        description:
          'Completed a one-year remote internship contributing to a Hotel Booking & Reservation System—handling UI/UX implementation, web pages and components, functional testing/debugging, and backend/database integration.',
      },
    ],
  },
  {
    id: '2021',
    year: '2021',
    periodLabel: 'Foundations',
    headline: 'Vocational Software Engineering Foundations',
    summary: 'SMK Yadika Soreang — Rekayasa Perangkat Lunak (RPL)',
    items: [
      {
        category: 'Education',
        role: 'Vocational Software Engineering (Rekayasa Perangkat Lunak)',
        organization: 'SMK Yadika Soreang',
        period: 'Jul 2021 – Jun 2024',
        link: 'https://smkyadikasoreang.sch.id/Home',
        linkLabel: 'Official Website',
        description:
          'Built core foundations in software engineering, HTML/CSS/JavaScript, basic SQL, and practical web programming through three years of vocational study.',
      },
    ],
  },
];

const categoryBadgeStyles = {
  Experience:
    'bg-black text-white dark:bg-white dark:text-black font-semibold',
  Education:
    'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-700 font-medium',
  'Programs & Events':
    'bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-gray-200 border border-dashed border-gray-300 dark:border-gray-700 font-medium',
  Certifications:
    'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 border border-gray-800 dark:border-gray-200 font-semibold',
  'Skills Badges':
    'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900 border border-gray-800 dark:border-gray-200 font-semibold',
};

const journeyDataId = {
  '2026': {
    headline: 'Desain Web, Pengembangan Frontend & Kerja Remote',
    summary: 'Gerobaklink (Frontend Developer Paruh Waktu) • Proyek Web UMKM Mandiri • Sertifikasi MySkill',
    items: [
      {
        period: 'Mei 2026 – Sekarang',
        description:
          'Membangun website bisnis dan landing page responsif menggunakan React, Tailwind CSS, serta praktik frontend bersih yang berfokus pada hierarki visual dan kenyamanan lintas perangkat.',
      },
      {
        period: '2024 – Sekarang',
        description:
          "Merancang dan men-deploy website serta aplikasi web responsif untuk desktop maupun mobile—termasuk Skyscape Caffe, Bokis Soreang, Acelino's Store, dan ISS Tracker—menggunakan HTML5, CSS3, Tailwind CSS, React, Next.js, serta alur kerja berbantuan AI.",
      },
      {
        period: '24 Des 2026',
        linkLabel: 'Lihat Sertifikat',
        description:
          'Menyelesaikan kursus e-learning Website Development Fundamental mencakup fondasi front-end development dan jalur karier web (ID: MS-20261224-2Qtu4y8SA1nWQGtSmrAN & MS-20261224-OmgCO75fHoH2z84pTOOG).',
      },
    ],
  },
  '2025': {
    headline: 'Sertifikasi Teknis Terverifikasi & Dukungan Remote',
    summary: 'Cisco CCNA: Introduction to Networks • Dicoding SQL • CharshafHijab (Remote)',
    items: [
      {
        period: '7 Agu 2025',
        linkLabel: 'Lihat Sertifikat',
        description:
          'Menyelesaikan materi Cisco Networking Academy mencakup dasar jaringan komputer, pengalamatan IP, prinsip routing, dan arsitektur jaringan.',
      },
      {
        period: 'Apr 2025 – Apr 2028',
        linkLabel: 'Verifikasi Sertifikat',
        description:
          'Sertifikasi terverifikasi mengenai dasar basis data relasional dan kueri Structured Query Language (SQL).',
      },
      {
        period: 'Mar 2025 – Mar 2026',
        description:
          'Mendukung operasional live-selling jarak jauh terjadwal dengan kedisiplinan waktu, keandalan kerja remote, dan komunikasi yang jelas kepada pelanggan.',
      },
    ],
  },
  '2024': {
    headline: 'Pendidikan Diploma 3 & Fundamental Web Terverifikasi',
    summary: 'UNIKOM (D3 Manajemen Informatika) • Dicoding Pemrograman Web',
    items: [
      {
        period: 'Okt 2024 – Sep 2027 (Target)',
        linkLabel: 'Situs Resmi',
        description:
          'Menempuh pendidikan Diploma 3 (D3) Manajemen Informatika sambil menerapkan desain web responsif, UI/UX, dan rekayasa frontend pada proyek nyata.',
      },
      {
        period: 'Okt 2024 – Okt 2027',
        linkLabel: 'Verifikasi Sertifikat',
        description:
          'Sertifikasi terverifikasi dalam HTML5 semantik, sistem layout CSS3, dan dasar pengembangan web responsif.',
      },
    ],
  },
  '2023': {
    headline: 'Magang Pengembangan Web Jarak Jauh 1 Tahun',
    summary: 'PT Nusantech — Junior Web Developer (Magang / PKL)',
    items: [
      {
        period: 'Agu 2023 – Agu 2024 · Remote',
        description:
          'Menyelesaikan magang jarak jauh selama satu tahun dalam pengembangan Sistem Pemesanan & Reservasi Hotel—mencakup implementasi UI/UX, halaman & komponen web, pengujian/debugging fungsional, serta integrasi backend/basis data.',
      },
    ],
  },
  '2021': {
    headline: 'Fondasi Kejuruan Rekayasa Perangkat Lunak',
    summary: 'SMK Yadika Soreang — Rekayasa Perangkat Lunak (RPL)',
    items: [
      {
        period: 'Jul 2021 – Jun 2024',
        linkLabel: 'Situs Resmi',
        description:
          'Membangun fondasi rekayasa perangkat lunak, HTML/CSS/JavaScript, SQL dasar, dan pemrograman web praktis selama tiga tahun pendidikan kejuruan.',
      },
    ],
  },
};

const Journey = () => {
  const [activeYear, setActiveYear] = useState('2026');
  const { lang, t } = useLanguage();

  const toggleYear = (year) => {
    setActiveYear((prev) => (prev === year ? null : year));
  };

  return (
    <section
      id="journey"
      className="py-20 md:py-28 px-4 sm:px-6 md:px-10 lg:px-16 bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 w-full overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-gray-500 dark:text-gray-400 uppercase">
              {t('journey.tag')}
            </span>
            <span className="h-[1px] w-12 bg-gray-300 dark:bg-gray-700" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SplitLineReveal
              as="h2"
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white font-display uppercase"
            >
              {t('journey.title')}
            </SplitLineReveal>
            <SplitLineReveal
              as="p"
              delay={0.15}
              className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400 max-w-lg font-sans font-medium leading-relaxed"
            >
              {t('journey.subtitle')}
            </SplitLineReveal>
          </div>
        </div>

        {/* Interactive Timeline Rail with Manual Click Opening */}
        <div className="border-y border-gray-200 dark:border-gray-800 divide-y divide-gray-200 dark:divide-gray-800">
          {journeyData.map((period) => {
            const isOpen = activeYear === period.year;
            const idPeriod = lang === 'id' ? journeyDataId[period.id] : null;
            const headline = idPeriod?.headline || period.headline;
            const summary = idPeriod?.summary || period.summary;

            return (
              <div
                key={period.id}
                className={`transition-colors duration-300 ${
                  isOpen
                    ? 'bg-gray-50/60 dark:bg-gray-900/40'
                    : 'bg-transparent hover:bg-gray-50/20 dark:hover:bg-gray-900/20'
                }`}
              >
                {/* Clickable Header Row */}
                <button
                  type="button"
                  onClick={() => toggleYear(period.year)}
                  aria-expanded={isOpen}
                  className="w-full text-left py-6 sm:py-7 md:py-8 px-2 sm:px-4 flex items-center justify-between gap-4 cursor-pointer focus:outline-none transition-colors group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 md:gap-8 flex-1 min-w-0">
                    {/* Big Year Anchor */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                          isOpen
                            ? 'bg-black dark:bg-white scale-125'
                            : 'bg-gray-300 dark:bg-gray-700 group-hover:bg-gray-500 dark:group-hover:bg-gray-400'
                        }`}
                      />
                      <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-mono tracking-tight text-gray-900 dark:text-white group-hover:translate-x-0.5 transition-transform">
                        {period.year}
                      </span>
                    </div>

                    {/* Headline & Summary */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="text-base sm:text-lg font-bold font-heading text-gray-900 dark:text-gray-100 tracking-tight">
                          {headline}
                        </span>
                        <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                          {period.items.length} {period.items.length > 1 ? t('journey.milestonePlural') : t('journey.milestoneSingular')}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1 truncate font-medium">
                        {summary}
                      </p>
                    </div>
                  </div>

                  {/* Toggle Indicator Button */}
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      isOpen
                        ? 'bg-black text-white dark:bg-white dark:text-black border-black dark:border-white'
                        : 'border-gray-200 dark:border-gray-800 text-gray-500 dark:text-gray-400 group-hover:border-black dark:group-hover:border-white group-hover:text-black dark:group-hover:text-white'
                    }`}
                  >
                    {isOpen ? (
                      <FiMinus className="w-4 h-4" />
                    ) : (
                      <FiPlus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Smooth Expandable Content Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`content-${period.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 sm:px-4 pb-8 sm:pb-10 pt-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                          {period.items.map((item, itemIdx) => {
                            const idItem = idPeriod?.items?.[itemIdx];
                            const itemPeriod = idItem?.period || item.period;
                            const itemDesc = idItem?.description || item.description;
                            const itemLinkLabel = idItem?.linkLabel || item.linkLabel || t('journey.defaultLinkLabel');
                            const categoryLabel = t(`journey.categories.${item.category}`) || item.category;

                            return (
                              <div
                                key={itemIdx}
                                className="p-5 sm:p-6 bg-gray-50/60 dark:bg-gray-900/40 border-l-2 border-black dark:border-white flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2 mb-3">
                                    <span
                                      className={`text-[10px] sm:text-[11px] uppercase tracking-wider px-2.5 py-1 inline-flex items-center gap-1.5 ${
                                        categoryBadgeStyles[item.category] ||
                                        'bg-gray-100 dark:bg-gray-800'
                                      }`}
                                    >
                                      {item.isBadge && <FiAward className="w-3 h-3 shrink-0" />}
                                      <span>{categoryLabel}</span>
                                    </span>
                                    <span className="text-xs font-mono text-gray-500 dark:text-gray-400 font-medium text-right">
                                      {itemPeriod}
                                    </span>
                                  </div>

                                  <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug mb-1">
                                    {item.organization}
                                  </h3>
                                  <p className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2.5">
                                    {item.role || item.type}
                                  </p>

                                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                    {itemDesc}
                                  </p>
                                </div>

                                {item.link && (
                                  <div className="mt-4 pt-3 border-t border-gray-200/50 dark:border-gray-800/80 flex items-center justify-end">
                                    <a
                                      href={item.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`${itemLinkLabel} for ${item.organization}`}
                                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-black dark:text-white hover:underline underline-offset-4"
                                    >
                                      <span>{itemLinkLabel}</span>
                                      <FiArrowUpRight className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Journey;
