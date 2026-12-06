import { useTranslation } from 'react-i18next'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-6"
    >
      <SectionHeading
        title={t('skills.title')}
        subtitle={t('skills.subtitle')}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(category => (
          <article
            key={category.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <h3 className="mb-4 font-semibold text-[var(--accent)]">
              {t(`categories.${category.title}`, {
                defaultValue: category.title
              })}
            </h3>

            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span
                  key={skill}
                  className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
