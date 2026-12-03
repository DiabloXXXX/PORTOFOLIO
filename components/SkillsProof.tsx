"use client"

import { useState } from "react"
import { Award, ShieldCheck } from "lucide-react"
import { certifications, skills, type SkillDomain } from "@/lib/data"

const SKILL_GROUPS: { key: Exclude<SkillDomain, "all">; title: string; items: string[] }[] = [
  { key: "dataScience", title: "Data Science & Analysis", items: skills.dataScience },
  { key: "database", title: "Database & SQL", items: skills.database },
  { key: "web", title: "Web & Programming", items: skills.web },
  { key: "design", title: "Desain & Laporan Korporat", items: skills.design },
  { key: "languages", title: "Bahasa", items: skills.languages },
]

export function SkillsProof() {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>("all")

  const toggleDomain = (key: Exclude<SkillDomain, "all">) => {
    setActiveDomain((prev) => (prev === key ? "all" : key))
  }

  const matchedCount =
    activeDomain === "all"
      ? certifications.length
      : certifications.filter((c) => c.domain === activeDomain).length

  return (
    <section id="skills" className="section">
      <div className="section-bar">
        <div className="section-title-group">
          <span className="section-index">04</span>
          <h2 className="section-title">Perangkat Keahlian &amp; <em>Bukti</em></h2>
        </div>

        <p className="proof-hint">
          {activeDomain === "all"
            ? "Klik kategori keahlian untuk menyorot sertifikasi terkait"
            : `Menyorot ${matchedCount} sertifikasi terkait · `}
          {activeDomain !== "all" && (
            <button type="button" className="proof-reset" onClick={() => setActiveDomain("all")}>
              Reset
            </button>
          )}
        </p>
      </div>

      <div className="skills-matrix">
        {SKILL_GROUPS.map((g) => {
          const isSelected = activeDomain === g.key
          const isDimmed = activeDomain !== "all" && !isSelected
          return (
            <button
              key={g.key}
              type="button"
              onClick={() => toggleDomain(g.key)}
              aria-pressed={isSelected}
              className={`skill-row skill-row-btn ${isSelected ? "is-selected" : ""} ${isDimmed ? "is-dimmed" : ""}`}
            >
              <span className="skill-row-label">{g.title}</span>
              <span className="skill-pills">
                {g.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </span>
            </button>
          )
        })}
      </div>

      <h3 className="subsection-heading">Sertifikasi &amp; Pelatihan (LePKom Universitas Gunadarma)</h3>
      <ul className="cert-ledger">
        {certifications.map((cert) => {
          const Icon = cert.highlight ? Award : ShieldCheck
          const isMatch = activeDomain === "all" || cert.domain === activeDomain
          const isLinked = activeDomain !== "all" && cert.domain === activeDomain
          return (
            <li
              key={cert.name}
              className={`cert-row ${cert.highlight ? "is-highlight" : ""} ${isLinked ? "is-linked" : ""} ${!isMatch ? "is-dimmed" : ""}`}
            >
              <Icon size={16} strokeWidth={1.75} className="cert-row-icon" aria-hidden="true" />
              <span className="cert-row-name">{cert.name}</span>
              <span className="cert-row-issuer">{cert.issuer}</span>
              <span className="cert-row-date">{cert.date}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
