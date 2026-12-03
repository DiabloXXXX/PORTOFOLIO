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
  const num = String(index).padStart(2, "0")

  if (featured) {
    return (
      <button
        type="button"
        className="ed-feature"
        onClick={onClick}
        aria-label={`Baca studi kasus ${project.title}`}
      >
        <figure className="ed-feature-media">
          <div className="ed-frame">
            <img
              src={project.image}
              alt={project.imageAlt ?? ""}
              loading="eager"
              decoding="async"
              className="ed-img"
            />
          </div>
          <figcaption className="ed-caption">
            <span>{project.plate}</span>
            <span>{project.period}</span>
          </figcaption>
        </figure>

        <div className="ed-feature-body">
          <div className="ed-kicker">
            <span>{project.tag}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>
          <h3 className="ed-feature-title">{project.title}</h3>
          <p className="ed-outcome">{project.outcome}</p>
          <p className="ed-excerpt">{project.description}</p>
          <div className="ed-feature-foot">
            <span className="ed-stack">{project.techStack.slice(0, 5).join(" · ")}</span>
            <span className="ed-read">
              Baca studi kasus <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      type="button"
      className="ed-row"
      onClick={onClick}
      aria-label={`Baca detail ${project.title}`}
    >
      <div className="ed-row-index">
        <span className="ed-num">{num}</span>
        <span className="ed-period">{project.period}</span>
      </div>

      <div className="ed-row-body">
        <span className="ed-kicker">{project.tag}</span>
        <h3 className="ed-row-title">{project.title}</h3>
        <p className="ed-outcome">{project.outcome}</p>
        <div className="ed-row-meta">
          <span className="ed-stack">{project.techStack.slice(0, 4).join(" · ")}</span>
          <span className="ed-read">
            Lihat detail <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="ed-row-thumb">
        <div className="ed-frame">
          <img
            src={project.image}
            alt={project.imageAlt ?? ""}
            loading="lazy"
            decoding="async"
            className="ed-img"
          />
        </div>
      </div>
    </button>
  )
}
