import { BrainCircuit, Code2, Cloud } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'

const interests = [
  {
    title: 'Artificial Intelligence',
    description:
      'Machine learning, intelligent agents, LLMs and AI-powered applications.',
    icon: BrainCircuit,
  },
  {
    title: 'Software Engineering',
    description:
      'Building reliable, scalable and user-friendly full-stack applications.',
    icon: Code2,
  },
  {
    title: 'Cloud & DevOps',
    description:
      'Containerization, automation, cloud infrastructure and CI/CD.',
    icon: Cloud,
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading title="About Me" />

      <div className="max-w-3xl space-y-5 leading-8 text-[var(--muted)]">
        <p>
          I'm a software engineering student at the
          University of Ottawa, originally from Mauritius,
          with experience in full-stack development and
          a growing interest in artificial intelligence.
        </p>

        <p>
          Through internships, university projects and
          personal projects, I've gained experience
          building applications, working with databases
          and integrating different technologies.
        </p>

        <p>
          I'm particularly interested in building
          intelligent software solutions that address
          real-world problems.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {interests.map(({ title, description, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <Icon
              size={28}
              className="mb-4 text-[var(--accent)]"
            />

            <h3 className="mb-3 font-semibold">
              {title}
            </h3>

            <p className="text-sm leading-6 text-[var(--muted)]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
