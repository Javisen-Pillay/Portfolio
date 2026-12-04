import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experiences } from '../../data/experience'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading
        title="Professional Experience"
        subtitle="My experience building software in professional environments."
      />

      <div className="ml-3 space-y-8 border-l border-[var(--border)] pl-8">
        {experiences.map(experience => (
          <article
            key={experience.id}
            className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="absolute -left-[45px] top-6 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
              <Briefcase size={13} />
            </div>

            <h3 className="text-xl font-semibold">
              {experience.role}
            </h3>

            <p className="mt-1 font-medium text-[var(--accent)]">
              {experience.company}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <Calendar size={15} />
                {experience.period}
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {experience.location}
              </span>
            </div>

            <p className="mt-5 leading-7 text-[var(--muted)]">
              {experience.description}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
              {experience.achievements.map(achievement => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {experience.technologies.map(technology => (
                <span
                  key={technology}
                  className="rounded-md border border-[var(--border)] px-3 py-1 text-xs font-medium"
                >
                  {technology}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
