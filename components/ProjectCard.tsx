"use client"

import { ArrowUpRight, Globe } from "lucide-react"
import type { Project } from "@/lib/data"

interface ProjectCardProps {
  project: Project
  index: number
  featured?: boolean
  onClick: () => void
}

export function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="project-preview-container">
        <img
          src={project.image}
          alt={project.imageAlt ?? ""}
          loading="lazy"
          decoding="async"
          className="project-preview-img"
        />
        <span className="plate-stamp" aria-hidden="true">
          {project.plate}
        </span>
      </div>
    )
  }

  return (
    <div className="project-preview-placeholder" aria-hidden="true">
      <Globe size={18} strokeWidth={1.75} />
      <span>{project.techStack.slice(0, 3).join(" · ")}</span>
    </div>
  )
}

export function ProjectCard({ project, index, featured = false, onClick }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={`project-card ${featured ? "is-featured" : ""}`}
      onClick={onClick}
      aria-label={`Detail proyek ${project.title}`}
    >
      <ProjectPreview project={project} />
      <div className="project-info">
        <div className="project-meta-row">
          <span className="project-tag">{project.tag}</span>
          <span className="project-num">{String(index).padStart(2, "0")}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-outcome">{project.outcome}</p>
        <p className="project-role">{project.role} · {project.period}</p>
        <div className="project-foot">
          <div className="project-chips">
            {project.techStack.slice(0, 3).map((t) => (
              <span key={t} className="project-chip">
                {t}
              </span>
            ))}
          </div>
          <span className="project-more">
            Detail <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </div>
      </div>
    </button>
  )
}
