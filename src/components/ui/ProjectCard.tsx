import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import {
  Code2,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  const { t } = useTranslation()
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">

      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} — ${t('extra.screenshot')}`}
          className="aspect-video w-full object-cover"
          loading="lazy"
        />
      )}

      <div className="p-6">
        <h3 className="text-xl font-bold">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
          {t(`projectData.${project.id}.description`, { defaultValue: project.description })}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map(technology => (
            <span
              key={technology}
              className="rounded-md border border-[var(--border)] px-3 py-1 text-xs"
            >
              {technology}
            </span>
          ))}
        </div>

        {expanded && (
          <div className="mt-6 border-t border-[var(--border)] pt-5">
            <p className="text-sm leading-7 text-[var(--muted)]">
              {t(`projectData.${project.id}.details`, { defaultValue: project.details })}
            </p>

            <h4 className="mb-3 mt-5 font-semibold">
              {t('extra.features')}
            </h4>

            <ul className="list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
              {project.features.map((feature, index) => (
                <li key={feature}>{t(`projectData.${project.id}.features.${index}`, { defaultValue: feature })}</li>
              ))}
            </ul>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
        >
          {expanded ? t('extra.less') : t('extra.details')}

          {expanded
            ? <ChevronUp size={16} />
            : <ChevronDown size={16} />}
        </button>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm"
            >
              <Code2 size={16} />
              {t('common.sourceCode')}
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              <ExternalLink size={16} />
              {t('common.liveDemo')}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
