// Single source of truth — Yugi Indra Prakasa

export type SkillDomain = "all" | "dataScience" | "database" | "web" | "design" | "languages"

export interface Project {
  id: string
  plate: string
  tag: string
  outcome: string
  title: string
  description: string
  role: string
  period: string
  techStack: string[]
  liveUrl?: string
  embeddable?: boolean
  image?: string
  imageAlt?: string
  pipeline?: string[]
}

export const projects: Project[] = [
  {
    id: "applyai",
    plate: "PLATE 01",
    tag: "AI & Full-Stack",
    outcome: "FastAPI · React/Vite · Selenium · OpenAI RAG · SQLite",
    title: "APPLYAI — Platform Otomasi Lamaran Kerja & Tailoring CV Berbasis AI",
    description:
      "Aplikasi full-stack lokal untuk analisis kesesuaian lowongan, tailoring CV & Cover Letter HTML-ke-PDF otomatis dengan verifikasi relevansi dan QA cache lokal, serta orkestrasi lamaran multi-portal (LinkedIn SDUI Easy Apply, JobStreet Quick Apply, dan JobSpy) lengkap dengan dashboard React/Vite.",
    role: "Full-Stack AI Developer",
    period: "2026 · Terbaru",
    techStack: ["Python", "FastAPI", "React", "Vite", "SQLite", "Selenium", "OpenAI API"],
    image: "/assets/project-applyai.jpg",
    imageAlt: "Tumpukan dossier kertas matte dalam wadah aluminium dengan lensa optik biru kobalt melambangkan APPLYAI",
    pipeline: ["Job Analysis", "Candidate RAG", "HTML→PDF CV", "QA Cache", "Auto Apply", "Audit Log"],
  },
  {
    id: "bnsp-ds",
    plate: "PLATE 02",
    tag: "Data Science · SQL",
    outcome: "6 Tahap End-to-End · BNSP 1st & 2nd Case",
    title: "Uji Kompetensi BNSP Data Science & Pelatihan Database",
    description:
      "First Case (Sep 2025) & Second Case (Mei 2026) di LePKom Universitas Gunadarma mencakup 6 tahapan end-to-end data science (data collection, cleaning, preparation, modeling, evaluation, deployment) menggunakan Python, Pandas, dan NumPy, serta praktik SQL Server & Oracle.",
    role: "Data Science & Database",
    period: "Sep 2025 – Mei 2026",
    techStack: ["Python", "Pandas", "NumPy", "SQL Server", "Oracle Database"],
    image: "/assets/project-bnsp.jpg",
    imageAlt: "Enam lapisan kaca frosted dan silinder biru kobalt yang merepresentasikan alur 6 tahap data science dan SQL",
    pipeline: ["Collection", "Cleaning", "Preparation", "Modeling", "Evaluation", "Deployment"],
  },
  {
    id: "hotel",
    plate: "PLATE 03",
    tag: "Database · Web Dev",
    outcome: "Relational DB · Dashboard Staf & Pelaporan",
    title: "Hotel Senang Hati — Manajemen Basis Data Reservasi",
    description:
      "Merancang struktur basis data tamu, reservasi kamar, dan transaksi menggunakan PHP dan MySQL, lengkap dengan dashboard staf dan fitur pelaporan operasional.",
    role: "Database & Web Developer",
    period: "Proyek Akademik",
    techStack: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    liveUrl: "https://hotel-app-git-main-diabloxxxxs-projects.vercel.app/",
    image: "/assets/project-hotel.jpg",
    imageAlt: "Gantungan kunci hotel aluminium dan blok ruang arsitektural dengan kubus kaca biru kobalt",
  },
  {
    id: "goriset",
    plate: "PLATE 04",
    tag: "Data Analysis · Research",
    outcome: "450 Responden Tervalidasi · Analisis Deskriptif",
    title: "Pengolahan Data Riset Organisasi (GoRiset & Telinga FTI)",
    description:
      "Mengumpulkan, memvalidasi, dan merekap jawaban kuesioner dari 450 mahasiswa FTI melalui program GoRiset serta wawancara program Telinga FTI, lalu menyusun analisis deskriptif sebagai dasar rekomendasi pengurus BEM FTI.",
    role: "Staf Biro Riset & Penelitian",
    period: "Des 2023 – Agu 2024",
    techStack: ["Data Validation", "Analisis Deskriptif", "Riset Kuesioner", "Reporting"],
    image: "/assets/project-goriset.jpg",
    imageAlt: "Tumpukan kartu indeks putih bertingkat dengan pembatas akrilik biru kobalt merepresentasikan riset 450 responden",
  },
  {
    id: "inventaris",
    plate: "PLATE 05",
    tag: "IT Support · Inventory",
    outcome: "110+ Kegiatan · 25+ Inventaris · 10+ Perangkat",
    title: "Pengelolaan Data Inventaris & Dukungan Teknis Operasional",
    description:
      "Pengecekan dan pencatatan rutin terhadap 25+ item inventaris IT, troubleshooting pada 10+ perangkat, serta persiapan teknis (setup dan instalasi) untuk lebih dari 110 kegiatan kampus Universitas Gunadarma.",
    role: "Dukungan Teknis",
    period: "Jun 2024 – Jun 2025",
    techStack: ["IT Inventory", "Troubleshooting", "Hardware & Software", "Operasional"],
    image: "/assets/project-inventaris.jpg",
    imageAlt: "Tata letak knolling modul hardware aluminium dan kabel biru kobalt merepresentasikan dukungan teknis IT",
  },
]

export const workExperience = [
  {
    title: "Magang Desain Grafis",
    company: "PT Surveyor Indonesia (Persero)",
    period: "Mei 2026 – Agu 2026",
    highlights: [
      "Mengolah informasi korporat terstruktur menjadi layout Sustainability Report, Annual Report, dan materi presentasi yang rapi dan komunikatif.",
    ],
  },
  {
    title: "Dukungan Teknis",
    company: "Universitas Gunadarma",
    period: "Jun 2024 – Jun 2025",
    highlights: [
      "Menyiapkan perangkat (setup, instalasi, troubleshooting) untuk mendukung kesiapan teknis lebih dari 110 kegiatan kampus.",
      "Menangani kendala pada 10+ perangkat serta mengelola pengecekan dan pencatatan rutin terhadap 25+ item inventaris IT.",
    ],
  },
  {
    title: "Staf Biro Riset dan Penelitian",
    company: "BEM FTI, Universitas Gunadarma",
    period: "Des 2023 – Agu 2024",
    highlights: [
      "Mengumpulkan, memvalidasi, dan merekap jawaban kuesioner dari 450 mahasiswa FTI melalui program GoRiset untuk mendukung riset dan evaluasi fakultas.",
      "Mewawancarai peserta, mahasiswa, dan panitia pada program Telinga FTI untuk menghimpun umpan balik kegiatan.",
      "Menyusun ringkasan hasil dan analisis deskriptif sebagai dasar rekomendasi bagi pengurus organisasi.",
    ],
  },
]

export const organizations = [
  {
    title: "Divisi Multimedia",
    org: "UKM Hockey, Universitas Gunadarma",
    period: "Sep 2023 – Sekarang",
    highlights: [
      "Membuat materi visual dan dokumentasi untuk publikasi kegiatan UKM.",
    ],
  },
  {
    title: "Divisi Acara",
    org: "IT'S SOCIART Fest 2024",
    period: "Jun 2024 – Agu 2024",
    highlights: [
      "Mengoordinasikan kebutuhan internet dengan Telkomsel dan mendukung pelaksanaan livestream yang meraih ~3.000 total penonton YouTube.",
    ],
  },
  {
    title: "Kepala Divisi Humas dan Registrasi",
    org: "FTI EXPO X Ruang Ekspresi",
    period: "Apr 2024 – Mei 2024",
    highlights: [
      "Mengoordinasikan laboratorium dan lembaga kampus untuk menghadirkan 10 booth serta mengelola registrasi peserta dan pengunjung.",
    ],
  },
]

export interface Certification {
  name: string
  issuer: string
  date: string
  shortLabel: string
  domain: Exclude<SkillDomain, "all">
  highlight?: boolean
}

export const certifications: Certification[] = [
  {
    name: "Sertifikasi Kompetensi BNSP Data Science — Second Case",
    issuer: "BNSP · LePKom Gunadarma",
    date: "Mei 2026",
    shortLabel: "BNSP 2nd",
    domain: "dataScience",
    highlight: true,
  },
  {
    name: "Sertifikasi Kompetensi BNSP Data Science — First Case",
    issuer: "BNSP · LePKom Gunadarma",
    date: "Sep 2025",
    shortLabel: "BNSP 1st",
    domain: "dataScience",
    highlight: true,
  },
  {
    name: "Oracle for Intermediate",
    issuer: "LePKom Universitas Gunadarma",
    date: "Agu 2025",
    shortLabel: "Oracle Int",
    domain: "database",
  },
  {
    name: "SQL Server for Intermediate",
    issuer: "LePKom Universitas Gunadarma",
    date: "Feb 2025",
    shortLabel: "SQL Int",
    domain: "database",
  },
  {
    name: "Oracle for Beginner",
    issuer: "LePKom Universitas Gunadarma",
    date: "Agu 2024",
    shortLabel: "Oracle Beg",
    domain: "database",
  },
  {
    name: "SQL Server for Beginner",
    issuer: "LePKom Universitas Gunadarma",
    date: "Feb 2024",
    shortLabel: "SQL Beg",
    domain: "database",
  },
  {
    name: "JavaScript Programming Language Fundamental",
    issuer: "LePKom Universitas Gunadarma",
    date: "Jan 2024",
    shortLabel: "JS Fund",
    domain: "web",
  },
  {
    name: "Fundamental Desktop Programming",
    issuer: "LePKom Universitas Gunadarma",
    date: "Agu 2023",
    shortLabel: "Desktop",
    domain: "web",
  },
  {
    name: "Fundamental DBMS",
    issuer: "LePKom Universitas Gunadarma",
    date: "Feb 2023",
    shortLabel: "DBMS",
    domain: "database",
  },
]

export const skills = {
  dataScience: ["Python", "Pandas", "NumPy", "End-to-End Data Science", "Analisis Deskriptif"],
  database: [
    "SQL",
    "SQL Server",
    "Oracle Database",
    "MySQL",
    "Normalisasi & Indexing",
    "Stored Procedure & View",
    "Query Optimization",
  ],
  web: ["PHP", "JavaScript", "HTML", "CSS", "Desktop Programming"],
  design: ["Figma", "Adobe Photoshop", "Affinity Designer", "Canva", "Sustainability & Annual Report"],
  languages: ["Bahasa Indonesia (Native)", "Bahasa Inggris (Professional Working)"],
}
