import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Code2,
  BrainCircuit,
  Layers3,
  Database,
  Cloud,
  FlaskConical,
} from 'lucide-react'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'

const nodes = [
  {
    en: 'Languages',
    fr: 'Langages',
    icon: Code2,
    x: 400,
    y: 55,
  },
  {
    en: 'AI & ML',
    fr: 'IA et ML',
    icon: BrainCircuit,
    x: 650,
    y: 140,
  },
  {
    en: 'Full Stack',
    fr: 'Full Stack',
    icon: Layers3,
    x: 650,
    y: 320,
  },
  {
    en: 'Databases',
    fr: 'Bases de données',
    icon: Database,
    x: 400,
    y: 405,
  },
  {
    en: 'Cloud & DevOps',
    fr: 'Cloud et DevOps',
    icon: Cloud,
    x: 150,
    y: 320,
  },
  {
    en: 'MLOps & Testing',
    fr: 'MLOps et tests',
    icon: FlaskConical,
    x: 150,
    y: 140,
  },
]

export default function Skills() {
  const { t, i18n } = useTranslation()
  const [active, setActive] = useState(0)

  const isFrench = i18n.language.startsWith('fr')
  const selected = skillCategories[active]

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-6"
    >
      <SectionHeading
        title={t('skills.title')}
        subtitle={
          isFrench
            ? 'Explorez mon écosystème technologique.'
            : 'Explore my technology ecosystem.'
        }
      />

      <div className="skills-explorer">
        <div className="skills-constellation">

          <svg
            className="skills-connections"
            viewBox="0 0 800 460"
            aria-hidden="true"
          >
            <circle
              cx="400"
              cy="230"
              r="155"
              className="skills-orbit"
            />

            {nodes.map((node, index) => (
              <line
                key={node.en}
                x1="400"
                y1="230"
                x2={node.x}
                y2={node.y}
                className={
                  active === index
                    ? 'skills-connection active'
                    : 'skills-connection'
                }
              />
            ))}
          </svg>

          <div className="skills-hub">
            <Code2 size={36} strokeWidth={1.5} />
            <span>
              {isFrench ? 'Mon Stack' : 'My Stack'}
            </span>
          </div>

          {nodes.map((node, index) => {
            const Icon = node.icon

            return (
              <button
                key={node.en}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={
                  active === index
                    ? 'skills-node active'
                    : 'skills-node'
                }
                style={{
                  left: `${node.x / 8}%`,
                  top: `${node.y / 4.6}%`,
                }}
              >
                <Icon size={25} strokeWidth={1.6} />

                <span>
                  {isFrench ? node.fr : node.en}
                </span>
              </button>
            )
          })}
        </div>

        <div
          className="skills-detail-panel"
          aria-live="polite"
        >
          <div key={active} className="skills-detail-content">
            <h3>
              {isFrench
                ? nodes[active].fr
                : nodes[active].en}
            </h3>

            <div className="skills-detail-tags">
              {selected.skills.map((skill, index) => (
                <span
                  key={skill}
                  className="skills-tech-tag"
                  style={{
                    animationDelay: `${index * 35}ms`,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
