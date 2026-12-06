import { useTranslation } from 'react-i18next'
import { projects } from '../../data/projects'
import ProjectCard from '../ui/ProjectCard'
import SectionHeading from '../ui/SectionHeading'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-6"
    >
      <SectionHeading
        title={t('projects.title')}
        subtitle={t('projects.subtitle')}
      />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map(project => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  )
}
