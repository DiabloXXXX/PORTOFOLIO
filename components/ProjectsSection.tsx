"use client"

import { useState } from "react"
import { projects, type Project } from "@/lib/data"
import { ProjectCard } from "@/components/ProjectCard"
import { ProjectModal } from "@/components/ProjectModal"

type FilterKey = "all" | "ai-web" | "data" | "support"

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "ai-web", label: "AI & Web" },
  { key: "data", label: "Data & SQL" },
  { key: "support", label: "IT Support" },
]

function matchesFilter(project: Project, filter: FilterKey) {
  if (filter === "all") return true
  if (filter === "ai-web") return project.id === "applyai" || project.id === "hotel"
  if (filter === "data") return project.id === "bnsp-ds" || project.id === "goriset"
  return project.id === "inventaris"
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all")
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filtered = projects.filter((p) => matchesFilter(p, filter))

  const openProjectModal = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  return (
    <section id="projects" className="section">
      <div className="section-bar">
        <div className="section-title-group">
          <span className="section-index">03</span>
          <h2 className="section-title">Proyek &amp; <em>Studi Kasus</em></h2>
        </div>

        <div className="filter-group" role="tablist" aria-label="Filter kategori proyek">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={filter === f.key}
              className={`filter-btn ${filter === f.key ? "is-active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>Belum ada proyek pada kategori ini.</p>
          <button type="button" className="btn btn-secondary" onClick={() => setFilter("all")}>
            Tampilkan semua proyek
          </button>
        </div>
      ) : (
        <div className="ed-projects-list">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              index={i + 1}
              project={project}
              featured={filter === "all" && i === 0}
              onClick={() => openProjectModal(project)}
            />
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}
