import { useTranslation } from 'react-i18next'
import {
  Code2,
  ExternalLink,
  Compass,
  FileText,
} from 'lucide-react'

import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const { t } = useTranslation()
  const isTravel = project.id === 1
  const ProjectIcon = isTravel ? Compass : FileText

  return (
    <article
      className={`project-gallery-card ${
        isTravel ? 'project-travel' : 'project-papertrail'
      }`}
    >
      <div className="project-artwork">
        <div className="project-decoration project-decoration-one" />
        <div className="project-decoration project-decoration-two" />

        <div className="project-brand">
          <ProjectIcon size={76} strokeWidth={1.4} />

          <h3 className="project-brand-title">
            {project.title}
          </h3>
        </div>
      </div>

      <div className="project-overlay">
        <p className="project-description">
          {t(`projectData.${project.id}.description`, {
            defaultValue: project.description
          })}
        </p>

        <div className="project-actions">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Code2 size={17} />
              {t('common.sourceCode')}
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={17} />
              {t('common.liveDemo')}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
