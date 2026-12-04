import { ArrowRight, Code2 } from 'lucide-react'
import { profile } from '../../data/profile'
import ResumeButton from '../ui/ResumeButton'

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[80vh] max-w-6xl flex-col justify-center px-6 py-20"
    >
      <h1 className="text-5xl font-bold md:text-7xl">
        {profile.name}
      </h1>

      <h2 className="mt-5 text-2xl text-[var(--accent)]">
        {profile.title}
      </h2>

      <p className="mt-6 max-w-2xl leading-8 text-[var(--muted)]">
        I'm a software engineering student at the University
        of Ottawa, originally from Mauritius, with professional
        experience in full-stack development and a strong
        interest in artificial intelligence and cloud computing.
        I enjoy learning new technologies and building software
        that solves real-world problems.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          View Projects
          <ArrowRight size={18} />
        </a>

        <ResumeButton />

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-5 py-3"
        >
          <Code2 size={18} />
          GitHub
        </a>
      </div>
    </section>
  )
}
