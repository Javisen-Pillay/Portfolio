import '@fontsource/caveat/700.css'
import { ArrowRight, Code2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'
import ResumeButton from '../ui/ResumeButton'
import DeveloperLaptop from '../ui/DeveloperLaptop'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-10 pb-4 lg:grid-cols-[1.2fr_1fr]"
    >
      <div>
        <p
          className="mb-2 text-5xl font-bold text-[var(--accent)]"
          style={{
            fontFamily: 'Caveat, cursive',
            transform: 'rotate(-4deg)',
            transformOrigin: 'left center',
          }}
        >
          {t('hero.greeting')}
        </p>

        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          {profile.name}
        </h1>

        <h2 className="mt-4 text-xl text-[var(--accent)]">
          {t('hero.title')}
        </h2>

        <div className="mt-5 space-y-3 leading-7 text-[var(--muted)]">
          <p>{t('hero.intro1')}</p>
          <p>{t('hero.intro2')}</p>
          <p>{t('hero.intro3')}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm text-white"
          >
            {t('hero.viewProjects')}
            <ArrowRight size={18} />
          </a>

          <ResumeButton />

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-5 py-3 text-sm"
          >
            <Code2 size={18} />
            GitHub
          </a>
        </div>
      </div>

      <DeveloperLaptop />
    </section>
  )
}
