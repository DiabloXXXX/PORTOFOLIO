"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Play } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { ProjectPreview } from "@/components/ProjectCard"
import type { Project } from "@/lib/data"

interface ProjectModalProps {
  project: Project | null
  isOpen: boolean
  onClose: () => void
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [showLiveEmbed, setShowLiveEmbed] = useState(false)

  useEffect(() => {
    setShowLiveEmbed(false)
  }, [project?.id, isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, onClose])

  if (!project) return null

  const canEmbed = Boolean(project.liveUrl && project.embeddable !== false)

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="project-modal" onEscapeKeyDown={onClose}>
        <DialogHeader className="modal-header">
          <span className="meta">{project.plate} · {project.tag}</span>
          <DialogTitle className="modal-title">{project.title}</DialogTitle>
          <span className="modal-role">{project.outcome}</span>
        </DialogHeader>

        <div className="modal-preview-container">
          {showLiveEmbed && canEmbed ? (
            <iframe
              src={project.liveUrl}
              title={`Preview ${project.title}`}
              className="modal-iframe-preview"
              loading="lazy"
            />
          ) : (
            <div className="modal-preview-static">
              <ProjectPreview project={project} />
              {canEmbed && (
                <button
                  type="button"
                  onClick={() => setShowLiveEmbed(true)}
                  className="modal-embed-trigger"
                >
                  <Play size={14} strokeWidth={1.75} aria-hidden="true" /> Muat preview interaktif
                </button>
              )}
            </div>
          )}
        </div>

        <DialogDescription className="modal-description">{project.description}</DialogDescription>

        {project.pipeline && (
          <div className="modal-pipeline">
            <span className="meta">6 Tahap End-to-End Pipeline</span>
            <ol className="pipeline-steps">
              {project.pipeline.map((step, idx) => (
                <li key={step}>
                  <span>{String(idx + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="modal-tech-stack">
          <span className="meta">Tech stack &amp; metode</span>
          <ul className="tech-tags">
            {project.techStack.map((tech) => (
              <li key={tech} className="skill-tag">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {project.liveUrl && (
          <DialogFooter className="modal-footer">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Buka demo <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  )
}
