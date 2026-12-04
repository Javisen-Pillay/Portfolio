import { useState } from 'react'
import { projects } from '../../data/projects'
import type { ProjectCategory } from '../../data/projects'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../ui/ProjectCard'

type Filter = 'All' | ProjectCategory

const filters: Filter[] = [
  'All',
  'AI',
  'Full Stack',
  'Machine Learning',
  'Cloud & DevOps',
]

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>('All')

  const filteredProjects = projects.filter(project =>
    activeFilter === 'All' ||
    project.categories.includes(activeFilter)
  )

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading
        title="Projects"
        subtitle="A selection of my personal software projects."
      />

      <div className="mb-8 flex flex-wrap gap-3">
        {filters.map(filter => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            className={`rounded-lg px-4 py-2 text-sm ${
              activeFilter === filter
                ? 'bg-blue-600 text-white'
                : 'border border-[var(--border)]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-6 md:grid-cols-2">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="py-10 text-[var(--muted)]">
          More projects coming soon.
        </p>
      )}
    </section>
  )
}
