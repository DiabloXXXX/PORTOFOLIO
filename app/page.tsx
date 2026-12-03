"use client"

import dynamic from "next/dynamic"
import { ArrowRight, Download, MapPin } from "lucide-react"
import { workExperience, organizations } from "@/lib/data"
import { LiquidGlassNav } from "@/components/LiquidGlassNav"
import { RecruiterLens } from "@/components/RecruiterLens"
import { ProjectsSection } from "@/components/ProjectsSection"
import { SkillsProof } from "@/components/SkillsProof"
import { Footer } from "@/components/Footer"

const Lanyard = dynamic(() => import("@/components/Lanyard"), { ssr: false })

export default function Home() {
  return (
    <div className="page-shell">
      <LiquidGlassNav />

      <main className="container">
        {/* Hero: 1 clear visual focus (3D Lanyard on architectural studio backdrop) */}
        <section id="top" className="hero">
          <div className="hero-content">
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Fresh Graduate · Siap bergabung segera · Cibinong, Bogor</span>
            </p>

            <h1 className="hero-title">
              Yugi Indra <em>Prakasa</em>
            </h1>

            <p className="hero-lead">
              Mengubah data mentah, kueri relasional, dan informasi korporat menjadi keputusan yang mudah dibaca.
            </p>
            <p className="hero-sub">
              Lulusan baru S1 Teknik Informatika Universitas Gunadarma (IPK 3,63/4,00) — bersertifikasi BNSP Data
              Science, terlatih SQL Server &amp; Oracle Intermediate, berpengalaman merangkum 450 responden riset,
              menjaga operasional 110+ kegiatan kampus, hingga menata Sustainability &amp; Annual Report.
            </p>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                Jelajahi Karya <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a href="/CV-Yugi-Indra-Prakasa-ATS.pdf" download className="btn btn-secondary">
                <Download size={16} strokeWidth={1.75} aria-hidden="true" /> Simpan CV (PDF)
              </a>
            </div>
          </div>

          <div className="hero-lanyard-stage">
            <img
              src="/assets/hero-backdrop.jpg"
              alt=""
              aria-hidden="true"
              loading="eager"
              fetchPriority="high"
              className="hero-stage-bg"
            />
            <Lanyard className="lanyard-canvas" />
            <span className="lanyard-hint">Geser atau ketuk kartu 3D</span>
          </div>
        </section>

        {/* Interactive Recruiter Lens + Visual Certification Progression & Key Figures */}
        <RecruiterLens />

        {/* 01 · Akar Akademik & Arah Peran */}
        <section id="about" className="section">
          <div className="section-bar">
            <div className="section-title-group">
              <span className="section-index">01</span>
              <h2 className="section-title">Akar Akademik &amp; <em>Arah Peran</em></h2>
            </div>
          </div>

          <div className="editorial-split">
            <div className="editorial-side">
              <h3 className="editorial-subtitle">Posisi yang Dituju</h3>
              <p className="editorial-copy">
                Siap bergabung segera untuk posisi Entry-Level, Junior, atau Intern — membawa kombinasi analitik data,
                ketelitian basis data, dan komunikasi visual yang jernih.
              </p>
              <ul className="inline-roles">
                <li>Data Analyst</li>
                <li>Data Science</li>
                <li>Database / SQL</li>
                <li>IT Support</li>
                <li>Web Development</li>
              </ul>
            </div>

            <div className="ledger-list">
              <article className="ledger-row">
                <span className="ledger-period">2022 – 2026</span>
                <div className="ledger-body">
                  <div className="ledger-head">
                    <h3>Universitas Gunadarma</h3>
                    <span className="ledger-metric">IPK 3,63 / 4,00</span>
                  </div>
                  <p className="ledger-role">S1 Teknik Informatika · Fakultas Teknologi Industri</p>
                  <p className="ledger-meta">
                    <MapPin size={13} strokeWidth={1.75} aria-hidden="true" /> Depok, Jawa Barat
                  </p>
                </div>
              </article>

              <article className="ledger-row">
                <span className="ledger-period">2019 – 2022</span>
                <div className="ledger-body">
                  <div className="ledger-head">
                    <h3>SMAN 04 Cibinong</h3>
                  </div>
                  <p className="ledger-role">Jurusan MIPA</p>
                  <p className="ledger-meta">
                    <MapPin size={13} strokeWidth={1.75} aria-hidden="true" /> Kabupaten Bogor, Jawa Barat
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 02 · Jejak Kerja & Lapangan */}
        <section id="experience" className="section">
          <div className="section-bar">
            <div className="section-title-group">
              <span className="section-index">02</span>
              <h2 className="section-title">Jejak Kerja &amp; <em>Lapangan</em></h2>
            </div>
          </div>

          <div className="ledger-list">
            {workExperience.map((exp) => (
              <article key={exp.title} className="ledger-row">
                <span className="ledger-period">{exp.period}</span>
                <div className="ledger-body">
                  <h3 className="ledger-title">{exp.title}</h3>
                  <p className="ledger-role">{exp.company}</p>
                  <ul className="clean-bullets">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <h3 className="subsection-heading">Di Balik Layar Organisasi</h3>
          <div className="org-columns">
            {organizations.map((org) => (
              <article key={org.title} className="org-item">
                <span className="ledger-period">{org.period}</span>
                <h4 className="org-title">{org.title}</h4>
                <p className="org-name">{org.org}</p>
                <ul className="clean-bullets compact">
                  {org.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 03 · Proyek Utama (Editorial Case-Study Plates + Filter + 6-Stage Pipeline Modal) */}
        <ProjectsSection />

        {/* 04 · Keahlian & Bukti Sertifikasi (Interactive Proof Linking) */}
        <SkillsProof />

        <Footer />
      </main>
    </div>
  )
}
