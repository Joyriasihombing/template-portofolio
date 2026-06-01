// ============================================================
// FILE KONFIGURASI UTAMA PORTFOLIO
// Edit file ini untuk mengubah semua data di website kamu
// ============================================================

export const portfolioData = {
  // ── INFORMASI DASAR ──────────────────────────────────────
  name: "joydevnotes",
  role: "Web Developer & Tech Enthusiast",
  tagline:
    "Passionate developer yang suka membangun produk digital yang bermanfaat dan berbagi ilmu lewat tulisan di joydevnotes.",
  bio: "Halo! Saya joydevnotes, seorang web developer yang antusias dalam dunia teknologi dan pengembangan software. Saya aktif berbagi catatan belajar dan pengalaman coding di blog joydevnotes. Saya percaya bahwa belajar terbaik adalah dengan membangun dan berbagi.",

  // ── FOTO PROFIL ──────────────────────────────────────────
  // Letakkan foto di folder /public/ lalu isi nama filenya
  // Contoh: jika foto bernama "foto.jpg" → isi "/foto.jpg"
  profileImage: "/logo.png",

  // ── CV / RESUME ──────────────────────────────────────────
  // Letakkan file CV di folder /public/ lalu isi nama filenya
  cvFile: "/cv.pdf",

  // ── PENDIDIKAN ───────────────────────────────────────────
  education: [
    {
      institution: "Universitas Sumatera Utara",
      degree: "S1 Ilmu Komputer",
      year: "2019 – 2023",
    },
  ],

  // ── MINAT KARIER ─────────────────────────────────────────
  careerInterests: [
    "Web Development",
    "Frontend Engineering",
    "Technical Writing",
    "Open Source",
  ],

  // ── SKILLS ───────────────────────────────────────────────
  skills: {
    technical: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS"],
    tools: ["Git", "GitHub", "VS Code", "Figma", "Tailwind CSS", "Node.js"],
    soft: ["Communication", "Problem Solving", "Teamwork", "Self-Learning"],
  },

  // ── PENGALAMAN ───────────────────────────────────────────
  experiences: [
    {
      company: "joydevnotes",
      position: "Technical Writer & Developer",
      period: "2022 – Sekarang",
      description:
        "Menulis artikel dan tutorial seputar web development, JavaScript, dan React. Membangun dan mengelola blog pribadi sebagai platform berbagi ilmu kepada komunitas developer.",
    },
    {
      company: "Freelance",
      position: "Web Developer",
      period: "2023 – Sekarang",
      description:
        "Membangun website dan aplikasi web untuk klien menggunakan React dan Next.js. Fokus pada performa, aksesibilitas, dan pengalaman pengguna yang baik.",
    },
  ],

  // ── PROYEK ───────────────────────────────────────────────
  projects: [
    {
      title: "joydevnotes",
      description:
        "Blog personal berisi catatan belajar, tutorial, dan artikel seputar web development. Dibangun dengan Next.js dan Tailwind CSS.",
      technologies: ["Next.js", "Tailwind CSS", "TypeScript", "MDX"],
      github: "https://github.com/Joyriasihombing",
      demo: "",
      image: "/logo.png",
    },
    {
      title: "Portfolio Website",
      description:
        "Website portfolio profesional yang responsif dan mudah dikustomisasi. Semua data dikelola dari satu file konfigurasi.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      github: "https://github.com/Joyriasihombing",
      demo: "",
      image: "/logo.png",
    },
    {
      title: "React Component Library",
      description:
        "Kumpulan komponen React yang reusable dan accessible untuk mempercepat pengembangan UI.",
      technologies: ["React", "TypeScript", "Storybook", "CSS Modules"],
      github: "https://github.com/Joyriasihombing",
      demo: "",
      image: "/logo.png",
    },
  ],

  // ── SERTIFIKASI ──────────────────────────────────────────
  certifications: [
    {
      name: "Dicoding — Belajar Membuat Front-End Web untuk Pemula",
      issuer: "Dicoding Indonesia",
      year: "2023",
      link: "https://www.dicoding.com/certificates/",
    },
    {
      name: "Dicoding — Belajar Dasar Pemrograman JavaScript",
      issuer: "Dicoding Indonesia",
      year: "2022",
      link: "https://www.dicoding.com/certificates/",
    },
    {
      name: "Responsive Web Design",
      issuer: "freeCodeCamp",
      year: "2022",
      link: "https://www.freecodecamp.org/certification/",
    },
  ],

  // ── KONTAK ───────────────────────────────────────────────
  contacts: {
    email: "hello@joydevnotes.dev",
    linkedin: "https://www.linkedin.com/in/joy-ria-sihombing-9703b11b6/",
    github: "https://github.com/Joyriasihombing",
    instagram: "",
  },
};

export type PortfolioData = typeof portfolioData;
