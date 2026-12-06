import { useTranslation } from 'react-i18next'
import { Briefcase, Calendar, MapPin } from 'lucide-react'
import { experiences } from '../../data/experience'
import SectionHeading from '../ui/SectionHeading'

export default function Experience() {
  const { t } = useTranslation()
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-6 py-6"
    >
      <div className="scroll-reveal">
        <SectionHeading
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />
      </div>

      <div className="ml-3 space-y-8 border-l border-[var(--border)] pl-8">
        {experiences.map((experience, index) => (
          <article
            key={experience.id}
            style={{ transitionDelay: `${Math.min(index, 3) * 100}ms` }}
            className="scroll-reveal relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <div className="absolute -left-[45px] top-6 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
              <Briefcase size={13} />
            </div>

            <h3 className="text-xl font-semibold">
              {t(`experienceData.${experience.id}.role`, { defaultValue: experience.role })}
            </h3>

            <p className="mt-1 font-medium text-[var(--accent)]">
              {t(`experienceData.${experience.id}.company`, { defaultValue: experience.company })}
            </p>

            <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--muted)]">
              <span className="flex items-center gap-2">
                <Calendar size={15} />
                {t(`experienceData.${experience.id}.period`, { defaultValue: experience.period })}
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={15} />
                {t(`experienceData.${experience.id}.location`, { defaultValue: experience.location })}
              </span>
            </div>

            <p className="mt-5 leading-7 text-[var(--muted)]">
              {t(`experienceData.${experience.id}.description`, { defaultValue: experience.description })}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
              {experience.achievements.map((achievement, index) => (
                <li key={achievement}>{t(`experienceData.${experience.id}.achievements.${index}`, { defaultValue: achievement })}</li>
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
