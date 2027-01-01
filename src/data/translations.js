export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      journey: 'Journey',
      works: 'Works',
      contact: 'Contact',
      more: 'More',
      toggleMenu: 'Toggle navigation menu dropdown',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    hero: {
      subtitle: 'FRONTEND DEVELOPER & WEB DESIGNER',
      scrollCue: 'Scroll ↓',
      scrollAria: 'Scroll to About section',
    },
    about: {
      tag: 'ABOUT',
      location: 'BANDUNG, WEST JAVA, INDONESIA',
      headline:
        "I'm Marchelino Kurniawan (Acelino) — a Frontend Developer & Web Designer based in Bandung, Indonesia.",
      p1:
        'I am pursuing a Diploma 3 (D3) in Informatics Management at Universitas Komputer Indonesia (UNIKOM, Oct 2024 – Sep 2027) following a vocational Software Engineering background at SMK Yadika Soreang. Previously, I completed a one-year remote internship as a Junior Web Developer at PT Nusantech (Aug 2023 – Aug 2024), contributing to a Hotel Booking & Reservation System across UI/UX implementation, web components, testing, and backend/database integration.',
      p2:
        'Currently, I work part-time as a Frontend Developer at Gerobaklink (May 2026 – Present) while building responsive websites, e-commerce storefronts, and interactive web applications. I specialize in HTML5, CSS3, JavaScript, TypeScript, React, Next.js, and Tailwind CSS—backed by SQL and networking fundamentals, clean UI/UX craft, and AI-assisted workflows—and I am currently prioritizing remote / WFH opportunities (part-time, internship, or freelance) while completing my D3 degree.',
      roleLabel: 'CORE ROLE',
      roleValue: 'Frontend Dev · Web Design · UI/UX',
      expLabel: 'EXPERIENCE',
      expValue: 'PT Nusantech (1 Yr) · Gerobaklink',
      techLabel: 'TECH & IT',
      techValue: 'React · Next.js · SQL · CCNA Intro',
      availLabel: 'AVAILABILITY',
      availValue: 'Remote / WFH Preferred · Active D3 Student',
      cvTitle: 'View & Download Curriculum Vitae',
    },
    journey: {
      tag: '// 02 JOURNEY (2021 — 2026)',
      title: 'Career & Growth',
      subtitle:
        'A reverse-chronological record of education, remote & industry experience, and verified certifications.',
      milestoneSingular: 'Milestone',
      milestonePlural: 'Milestones',
      categories: {
        Experience: 'Experience',
        Education: 'Education',
        Certifications: 'Certifications',
        'Programs & Events': 'Programs & Events',
        'Skills Badges': 'Skills Badges',
      },
      defaultLinkLabel: 'Official Website',
      viewCertificate: 'View Certificate',
      verifyCertificate: 'Verify Certificate',
    },
    works: {
      tagProjects: 'WORKS / PROJECTS',
      tagCertificates: 'WORKS / CERTIFICATES',
      title: 'Selected works.',
      tabProjects: 'Projects',
      tabCertificates: 'Certificates',
      selectHint: 'Select category to explore',
      liveLabel: 'Live ↗',
      openLiveTitle: 'Open Live Website',
      viewCaseStudyTitle: 'View Case Study',
      verified: 'Verified',
      previewPdf: 'Preview PDF',
      verify: 'Verify ↗',
      openPdf: 'Open PDF ↗',
      verifyTitle: 'Verify Credential',
      openPdfTitle: 'Open PDF in New Tab',
      closePreviewAria: 'Close certificate preview',
      archiveTag: 'PORTFOLIO ARCHIVE',
      viewAllBtn: 'View All Projects',
      descProjects: (count) =>
        `Showcasing ${count} live web applications and responsive websites—combining clean UI/UX design, modern frontend engineering, and cross-device performance.`,
      descCertificates: (count) =>
        `Verified ${count} technical certifications across frontend engineering, responsive design, API fundamentals, SQL databases, and networking.`,
      archiveDesc: (count) =>
        `Explore the complete collection of ${count} web applications & websites.`,
    },
    worksPage: {
      backHome: 'Return to Home',
      totalProjects: (count) => `${count} TOTAL PROJECTS`,
      tag: (count) => `(ALL WORKS ARCHIVE — ${count} WORKS)`,
      title: 'All Selected works.',
      subtitle:
        'A comprehensive index of web applications, client solutions, e-commerce systems, and digital platforms engineered by Marchelino Kurniawan (Acelino).',
      allFilter: 'ALL',
    },
    projectDetail: {
      notFoundTitle: 'Project Not Found',
      notFoundDesc:
        'The project you are looking for does not exist or has been moved.',
      returnHome: '← Return to Home',
      allWorks: 'All Works',
      liveWebsite: 'Live Website',
      projectTag: 'PROJECT',
      client: 'CLIENT',
      role: 'ROLE',
      timeline: 'TIMELINE',
      stack: 'STACK',
      liveDemo: 'LIVE DEMO',
      visitWebsite: 'Visit Website',
      briefTag: '(01) — THE BRIEF',
      briefTitle: 'Project Overview & Objective',
      challengeTag: '(02) — EXECUTION & CRAFT',
      challengeTitle: 'Engineering & Architecture',
      featuresTag: '(03) — KEY FEATURES & DELIVERABLES',
      featuresTitle: 'What Was Built',
      prevProject: '← PREVIOUS PROJECT',
      nextProject: 'NEXT PROJECT →',
    },
    mediaPreview: {
      preview: 'PREVIEW',
      loading: 'LOADING...',
      play: 'Play',
      pause: 'Pause',
      playAria: 'Play preview video',
      pauseAria: 'Pause preview video',
    },
    contact: {
      tag: 'CONTACT',
      title: 'Say hello.',
      emailTag: '(EMAIL)',
      clickToCopy: 'Click to copy.',
      copied: 'Copied to clipboard! ✓',
      sendEmail: 'Send Email ↗',
      availabilityTag: '(AVAILABILITY)',
      availabilityMain: 'Remote / WFH Preferred (Active D3 Student)',
      availabilitySub: 'Open to Part-Time, Internship & Freelance · Bandung (UTC+7)',
      elsewhereTag: '(ELSEWHERE)',
      nameLabel: 'YOUR NAME',
      namePlaceholder: 'Your name',
      emailLabel: 'EMAIL ADDRESS',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'TELL ME ABOUT THE PROJECT',
      messagePlaceholder: 'Share a brief about your website, role, or timeline...',
      sendBtn: 'SEND MESSAGE',
      sendingBtn: 'SENDING...',
      sentBtn: 'MESSAGE SENT!',
      errorSend: (email) => `Unable to send right now. Please email ${email} directly.`,
      errorNetwork: (email) => `Network error. Please email ${email} directly.`,
    },
    footer: {
      location: 'Bandung, West Java, ID',
      backToTop: 'BACK TO TOP',
      backToTopAria: 'Scroll back to top of page',
    },
    notFound: {
      title: 'Page Not Found',
      desc: "Looks like you hit a broken route. Let's redirect you back to the main branch.",
      backHome: 'Back to Home',
    },
  },

  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      journey: 'Perjalanan',
      works: 'Karya',
      contact: 'Kontak',
      more: 'Lainnya',
      toggleMenu: 'Buka menu navigasi tambahan',
      switchToLight: 'Beralih ke mode terang',
      switchToDark: 'Beralih ke mode gelap',
    },
    hero: {
      subtitle: 'DEVELOPER FRONTEND & DESAINER WEB',
      scrollCue: 'Gulir ↓',
      scrollAria: 'Gulir ke bagian Tentang',
    },
    about: {
      tag: 'TENTANG',
      location: 'BANDUNG, JAWA BARAT, INDONESIA',
      headline:
        'Saya Marchelino Kurniawan (Acelino) — seorang Frontend Developer & Web Designer berbasis di Bandung, Indonesia.',
      p1:
        'Saya sedang menempuh pendidikan Diploma 3 (D3) Manajemen Informatika di Universitas Komputer Indonesia (UNIKOM, Okt 2024 – Sep 2027) setelah lulus dari jurusan Rekayasa Perangkat Lunak di SMK Yadika Soreang. Sebelumnya, saya menyelesaikan magang jarak jauh selama satu tahun sebagai Junior Web Developer di PT Nusantech (Agu 2023 – Agu 2024), berkontribusi pada Sistem Pemesanan & Reservasi Hotel meliputi implementasi UI/UX, komponen web, pengujian, serta integrasi backend/basis data.',
      p2:
        'Saat ini, saya bekerja paruh waktu sebagai Frontend Developer di Gerobaklink (Mei 2026 – Sekarang) sambil membangun website responsif, toko e-commerce, dan aplikasi web interaktif. Saya berfokus pada HTML5, CSS3, JavaScript, TypeScript, React, Next.js, dan Tailwind CSS—didukung dasar SQL, jaringan komputer, desain UI/UX yang rapi, dan alur kerja berbantuan AI—serta memprioritaskan peluang remote / WFH (paruh waktu, magang, atau freelance) sembari menyelesaikan studi D3.',
      roleLabel: 'PERAN UTAMA',
      roleValue: 'Frontend Dev · Desain Web · UI/UX',
      expLabel: 'PENGALAMAN',
      expValue: 'PT Nusantech (1 Thn) · Gerobaklink',
      techLabel: 'TEKNOLOGI & IT',
      techValue: 'React · Next.js · SQL · CCNA Intro',
      availLabel: 'KETERSEDIAAN',
      availValue: 'Utamakan Remote / WFH · Mahasiswa D3 Aktif',
      cvTitle: 'Lihat & Unduh Curriculum Vitae',
    },
    journey: {
      tag: '// 02 PERJALANAN (2021 — 2026)',
      title: 'Karier & Perjalanan',
      subtitle:
        'Catatan kronologis terbalik mengenai pendidikan, pengalaman kerja remote & industri, serta sertifikasi terverifikasi.',
      milestoneSingular: 'Pencapaian',
      milestonePlural: 'Pencapaian',
      categories: {
        Experience: 'Pengalaman',
        Education: 'Pendidikan',
        Certifications: 'Sertifikasi',
        'Programs & Events': 'Program & Acara',
        'Skills Badges': 'Lencana Keahlian',
      },
      defaultLinkLabel: 'Situs Resmi',
      viewCertificate: 'Lihat Sertifikat',
      verifyCertificate: 'Verifikasi Sertifikat',
    },
    works: {
      tagProjects: 'WORKS / PROYEK',
      tagCertificates: 'WORKS / SERTIFIKAT',
      title: 'Karya pilihan.',
      tabProjects: 'Proyek',
      tabCertificates: 'Sertifikat',
      selectHint: 'Pilih kategori untuk dijelajahi',
      liveLabel: 'Live ↗',
      openLiveTitle: 'Buka Website Live',
      viewCaseStudyTitle: 'Lihat Studi Kasus',
      verified: 'Terverifikasi',
      previewPdf: 'Pratinjau PDF',
      verify: 'Verifikasi ↗',
      openPdf: 'Buka PDF ↗',
      verifyTitle: 'Verifikasi Kredensial',
      openPdfTitle: 'Buka PDF di Tab Baru',
      closePreviewAria: 'Tutup pratinjau sertifikat',
      archiveTag: 'ARSIP PORTOFOLIO',
      viewAllBtn: 'Lihat Semua Proyek',
      descProjects: (count) =>
        `Menampilkan ${count} aplikasi web dan situs responsif live—memadukan desain UI/UX bersih, rekayasa frontend modern, dan performa lintas perangkat.`,
      descCertificates: (count) =>
        `${count} sertifikasi teknis terverifikasi di bidang pengembangan frontend, desain responsif, dasar API, basis data SQL, dan jaringan komputer.`,
      archiveDesc: (count) =>
        `Jelajahi koleksi lengkap ${count} aplikasi web & website.`,
    },
    worksPage: {
      backHome: 'Kembali ke Beranda',
      totalProjects: (count) => `${count} TOTAL PROYEK`,
      tag: (count) => `(ARSIP SEMUA KARYA — ${count} KARYA)`,
      title: 'Semua karya pilihan.',
      subtitle:
        'Indeks lengkap aplikasi web, solusi klien, sistem e-commerce, dan platform digital yang dikembangkan oleh Marchelino Kurniawan (Acelino).',
      allFilter: 'SEMUA',
    },
    projectDetail: {
      notFoundTitle: 'Proyek Tidak Ditemukan',
      notFoundDesc:
        'Proyek yang Anda cari tidak tersedia atau telah dipindahkan.',
      returnHome: '← Kembali ke Beranda',
      allWorks: 'Semua Karya',
      liveWebsite: 'Website Live',
      projectTag: 'PROYEK',
      client: 'KLIEN',
      role: 'PERAN',
      timeline: 'LINIMASA',
      stack: 'TEKNOLOGI',
      liveDemo: 'DEMO LIVE',
      visitWebsite: 'Kunjungi Website',
      briefTag: '(01) — RINGKASAN',
      briefTitle: 'Gambaran Umum & Tujuan Proyek',
      challengeTag: '(02) — EKSEKUSI & PROSES',
      challengeTitle: 'Rekayasa & Arsitektur',
      featuresTag: '(03) — FITUR UTAMA & HASIL',
      featuresTitle: 'Yang Telah Dibangun',
      prevProject: '← PROYEK SEBELUMNYA',
      nextProject: 'PROYEK BERIKUTNYA →',
    },
    mediaPreview: {
      preview: 'PRATINJAU',
      loading: 'MEMUAT...',
      play: 'Putar',
      pause: 'Jeda',
      playAria: 'Putar video pratinjau',
      pauseAria: 'Jeda video pratinjau',
    },
    contact: {
      tag: 'KONTAK',
      title: 'Sapa saya.',
      emailTag: '(EMAIL)',
      clickToCopy: 'Klik untuk salin.',
      copied: 'Tersalin ke clipboard! ✓',
      sendEmail: 'Kirim Email ↗',
      availabilityTag: '(KETERSEDIAAN)',
      availabilityMain: 'Utamakan Remote / WFH (Mahasiswa D3 Aktif)',
      availabilitySub: 'Terbuka untuk Part-Time, Magang & Freelance · Bandung (UTC+7)',
      elsewhereTag: '(LAINNYA)',
      nameLabel: 'NAMA ANDA',
      namePlaceholder: 'Nama Anda',
      emailLabel: 'ALAMAT EMAIL',
      emailPlaceholder: 'anda@perusahaan.com',
      messageLabel: 'CERITAKAN TENTANG PROYEK',
      messagePlaceholder: 'Jelaskan singkat tentang website, posisi, atau jadwal Anda...',
      sendBtn: 'KIRIM PESAN',
      sendingBtn: 'MENGIRIM...',
      sentBtn: 'PESAN TERKIRIM!',
      errorSend: (email) => `Belum dapat mengirim saat ini. Silakan kirim email langsung ke ${email}.`,
      errorNetwork: (email) => `Terjadi gangguan jaringan. Silakan kirim email langsung ke ${email}.`,
    },
    footer: {
      location: 'Bandung, Jawa Barat, ID',
      backToTop: 'KEMBALI KE ATAS',
      backToTopAria: 'Gulir kembali ke bagian atas halaman',
    },
    notFound: {
      title: 'Halaman Tidak Ditemukan',
      desc: 'Sepertinya alamat yang Anda buka tidak tersedia. Mari kembali ke halaman utama.',
      backHome: 'Kembali ke Beranda',
    },
  },
};

export const projectDescriptionsId = {
  'isstracker-by-acelino':
    'Visualisasi Bumi 3D fotorealistis dan mesin pelacak telemetri satelit International Space Station (ISS) secara real-time dengan fisika orbit langsung dan HUD glassmorphism.',
  gerobaklink:
    'Platform studio desain & pengembangan web yang menyediakan solusi digital untuk profil perusahaan, toko online, undangan digital, dan portofolio pribadi.',
  skyscapecaffe:
    'Landing page kafe, eatery & restoran panoramik di Punclut Bandung pada ketinggian 1.240 MDPL dengan showcase city lights 360°, katalog menu digital, dan reservasi glasshouse VIP.',
  'shine-family-reflexology':
    'Landing page pusat pijat & refleksi keluarga bernuansa tenang di Soreang Bandung, dilengkapi paket layanan terapi, harga promo, dan pemesanan Home Service.',
  'bokis-soreang':
    'Platform digital F&B modern untuk bakery premium di Soreang, Bandung, dengan tampilan produk interaktif, kategori dinamis, dan pemesanan terintegrasi WhatsApp.',
  'acelino-store':
    'Etalase e-commerce produk digital responsif dengan kartu katalog terstruktur, pencarian langsung, multi-filter, pergantian bahasa, mata uang IDR/USD, dan halaman pelacakan pesanan.',
  ciyengmamim:
    'Platform e-commerce kuliner modern untuk cireng crispy bergaya resto dengan Creamy Ranch Sauce khas, lengkap dengan kustomisasi paket, keranjang langsung, dan checkout WhatsApp.',
  dapurnyaviaaa:
    'Tampilan kuliner menggugah selera untuk camilan rumahan favorit Gen Z di Soreang Bandung, menampilkan udang keju crispy, basreng chili oil, dan pemesanan langsung via WhatsApp.',
  kopimage:
    'Landing page coffee space & roastery berkonsep industrial hangat untuk 2 cabang resmi di Soreang & Margahayu, dilengkapi pemesanan QR meja dan jadwal live event.',
  saudarajayamotor:
    'Platform showroom otomotif kontras tinggi & sistem manajemen inventori dengan alur pertanyaan via WhatsApp, filter katalog kendaraan, dan pemesanan test drive.',
  'lauk-at-me':
    'Platform e-commerce seafood segar online dengan pilihan potongan khusus, sistem Pre-Order, dan integrasi pemesanan WhatsApp.',
  belajarinaja:
    'Platform kurikulum web development terstruktur 20 tahap bagi pemula, lengkap dengan sandbox coding interaktif di browser, evaluasi real-time, dan progres roadmap.',
  'web-undangan-nikah':
    'Platform undangan pernikahan digital elegan dengan tautan personalisasi nama tamu, hitung mundur acara, dan RSVP digital.',
  monolotik:
    'Website profil perusahaan modern untuk solusi logistik & rantai pasok UMKM dengan desain UI rapi serta kanal pertanyaan bisnis B2B.',
  'kopi-tenang-jiwa':
    'Platform kafe digital bernuansa tenang untuk kedai kopi spesialti dengan pilihan kopi Nusantara dan rekomendasi minuman interaktif sesuai suasana hati.',
  neonest:
    'Frontend platform layanan modern menggunakan Next.js dan Tailwind CSS dengan optimasi komponen UI untuk meminimalkan layout shift dan mempercepat rendering.',
  'learn-with-acel':
    'Platform pembelajaran interaktif untuk pengalaman belajar pemrograman web yang nyaman dan terstruktur dengan teknologi web modern.',
};

export const certificateDescriptionsId = {
  'cert-myskill-api':
    'Menyelesaikan kursus e-learning Website Development Fundamental yang mencakup konsep API, siklus request-response HTTP, dan integrasi layanan web modern.',
  'cert-myskill-responsive':
    'Menyelesaikan kursus e-learning Website Development Fundamental yang mencakup grid fluida, media fleksibel, breakpoint, dan tata letak web responsif mobile-first.',
  'cert-myskill-frontend':
    'Menyelesaikan kursus e-learning Website Development Fundamental yang mencakup arsitektur front-end, alur kerja UI modern, dan prinsip dasar rekayasa web.',
  'cert-myskill-career':
    'Menyelesaikan kursus e-learning Website Development Fundamental yang mencakup jalur karier pengembangan web, alur kerja industri, dan standar produksi.',
  'cert-cisco-ccna':
    'Menyelesaikan materi Cisco Networking Academy mengenai dasar jaringan komputer, pengalamatan IP, prinsip routing, dan arsitektur jaringan.',
  'cert-dicoding-sql':
    'Sertifikasi terverifikasi mengenai dasar basis data relasional, konsep perancangan skema, dan kueri Structured Query Language (SQL).',
  'cert-dicoding-web':
    'Sertifikasi terverifikasi mengenai HTML5 semantik, sistem layout CSS3, dan fundamental pengembangan web responsif.',
};
