"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

type LensKey = "all" | "data" | "web" | "support" | "design"

interface LensItem {
  key: LensKey
  label: string
  headline: string
  summary: string
  proof: string[]
  mailSubject: string
}

const LENSES: LensItem[] = [
  {
    key: "all",
    label: "Ringkasan",
    headline: "Pengalaman dari pengolahan data, basis data SQL, sampai laporan korporat.",
    summary:
      "Lulusan baru S1 Teknik Informatika dengan sertifikasi BNSP Data Science, pelatihan SQL Server & Oracle Intermediate, pengembangan web PHP/MySQL, dukungan teknis 110+ kegiatan kampus, dan magang desain laporan korporat.",
    proof: ["IPK 3,63 / 4,00", "BNSP Data Science", "SQL & Oracle Intermediate", "PT Surveyor Indonesia"],
    mailSubject: "Peluang Entry-Level / Junior — Yugi Indra Prakasa",
  },
  {
    key: "data",
    label: "Data & SQL",
    headline: "Python, SQL Server & Oracle Intermediate, plus pengolahan data 450 responden.",
    summary:
      "Lulus uji kompetensi BNSP Data Science (First & Second Case) dengan Python, Pandas, dan NumPy. Terlatih SQL Server & Oracle Intermediate (normalisasi, indexing, stored procedure, optimasi kueri) dan menyusun analisis deskriptif untuk 450 responden mahasiswa FTI.",
    proof: ["Python · Pandas · NumPy", "SQL Server & Oracle Int", "450 Responden GoRiset", "BNSP 1st & 2nd Case"],
    mailSubject: "Peluang Data Analyst / SQL — Yugi Indra Prakasa",
  },
  {
    key: "web",
    label: "Web Dev",
    headline: "Membangun aplikasi web dan basis data relasional dengan PHP, MySQL, dan JavaScript.",
    summary:
      "Merancang struktur tabel tamu, reservasi kamar, transaksi, dashboard staf, dan pelaporan operasional pada proyek Hotel Senang Hati (PHP & MySQL), ditambah pelatihan JavaScript dan Desktop Programming Fundamental.",
    proof: ["PHP · MySQL", "JavaScript · HTML · CSS", "Hotel Senang Hati", "Fundamental DBMS"],
    mailSubject: "Peluang Junior Web Developer — Yugi Indra Prakasa",
  },
  {
    key: "support",
    label: "IT Support",
    headline: "Menangani setup, troubleshooting 10+ perangkat, dan 25+ inventaris IT di 110+ acara.",
    summary:
      "Selama setahun menjadi Dukungan Teknis di Universitas Gunadarma: menyiapkan perangkat untuk lebih dari 110 kegiatan kampus, menyelesaikan kendala 10+ perangkat, serta pengecekan dan pencatatan rutin 25+ item inventaris IT.",
    proof: ["110+ Kegiatan Kampus", "10+ Perangkat Ditangani", "25+ Item Inventaris IT", "Setup & Troubleshooting"],
    mailSubject: "Peluang IT / Application Support — Yugi Indra Prakasa",
  },
  {
    key: "design",
    label: "Visual Report",
    headline: "Menyusun Sustainability Report, Annual Report, dan materi presentasi korporat.",
    summary:
      "Magang Desain Grafis di PT Surveyor Indonesia (Persero), mengolah informasi korporat terstruktur menjadi layout laporan tahunan, laporan keberlanjutan, dan presentasi dengan Figma, Adobe Photoshop, Affinity Designer, dan Canva.",
    proof: ["PT Surveyor Indonesia", "Sustainability & Annual Report", "Figma · Photoshop", "Affinity Designer · Canva"],
    mailSubject: "Peluang Desain & Visual Reporting — Yugi Indra Prakasa",
  },
]

const CERT_BREAKDOWN = [
  { label: "Database & SQL", count: 5, share: (5 / 9) * 100, tone: "primary" },
  { label: "BNSP Data Science", count: 2, share: (2 / 9) * 100, tone: "accent" },
  { label: "Web & Programming", count: 2, share: (2 / 9) * 100, tone: "muted" },
]

const CERT_BY_YEAR = [
  { year: "2023", count: 2 },
  { year: "2024", count: 3 },
  { year: "2025", count: 3 },
  { year: "2026", count: 1 },
]

export function RecruiterLens() {
  const [lens, setLens] = useState<LensKey>("all")
  const active = LENSES.find((l) => l.key === lens) ?? LENSES[0]

  return (
    <section className="dossier-band" aria-label="Ringkasan peran dan progres kompetensi">
      {/* Recruiter Lens Switcher */}
      <div className="lens-panel">
        <div className="lens-header">
          <span className="lens-kicker">Lihat sesuai posisi</span>
          <div className="lens-tabs" role="tablist" aria-label="Pilih fokus peran">
            {LENSES.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={lens === item.key}
                className={`lens-tab ${lens === item.key ? "is-active" : ""}`}
                onClick={() => setLens(item.key)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lens-body" role="tabpanel">
          <h2 className="lens-headline">{active.headline}</h2>
          <p className="lens-summary">{active.summary}</p>
          <div className="lens-foot">
            <ul className="lens-proofs">
              {active.proof.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <a
              href={`mailto:yugiindra40@gmail.com?subject=${encodeURIComponent(active.mailSubject)}`}
              className="lens-mail-link"
            >
              Hubungi untuk peran ini <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Visual Data Strip: Honest Proportional Bar + Year Distribution + Precision Figures */}
      <div className="data-strip">
        <div className="timeline-box">
          <div className="timeline-head">
            <span className="timeline-title">Komposisi 9 Sertifikasi &amp; Pelatihan</span>
            <span className="timeline-range">2023–2026 · n = 9</span>
          </div>

          <div
            className="stacked-bar"
            role="img"
            aria-label="Komposisi 9 sertifikasi: 5 Database dan SQL, 2 BNSP Data Science, 2 Web dan Programming"
          >
            {CERT_BREAKDOWN.map((seg) => (
              <div
                key={seg.label}
                className={`stacked-seg is-${seg.tone}`}
                style={{ width: `${seg.share}%` }}
                title={`${seg.label}: ${seg.count} sertifikasi`}
              />
            ))}
          </div>

          <ul className="stacked-legend">
            {CERT_BREAKDOWN.map((seg) => (
              <li key={seg.label}>
                <span className={`legend-swatch is-${seg.tone}`} aria-hidden="true" />
                <span className="legend-name">{seg.label}</span>
                <span className="legend-val">{seg.count}</span>
              </li>
            ))}
          </ul>

          <div className="year-strip" aria-label="Sebaran sertifikasi per tahun">
            <span className="year-strip-label">Per tahun</span>
            <div className="year-pills">
              {CERT_BY_YEAR.map((y) => (
                <span key={y.year} className="year-cell">
                  <b>{y.year}</b>
                  <i>{y.count}</i>
                </span>
              ))}
            </div>
          </div>
        </div>

        <dl className="figures-box" aria-label="Metrik kunci">
          <div className="figure-gpa">
            <div className="figure-gpa-top">
              <dt>Indeks Prestasi Kumulatif</dt>
              <dd className="figure-accent">3,63 / 4,00</dd>
            </div>
            <div className="gpa-track" aria-hidden="true">
              <div className="gpa-fill" style={{ width: "90.75%" }} />
            </div>
          </div>

          <div className="figure-pair">
            <div>
              <dt>Responden GoRiset</dt>
              <dd>450</dd>
            </div>
            <div>
              <dt>Kegiatan didukung</dt>
              <dd>110+</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  )
}
