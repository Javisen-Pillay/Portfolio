import { useState } from 'react'
import {
  GraduationCap,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

import { education } from '../../data/education'
import SectionHeading from '../ui/SectionHeading'

export default function Education() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading title="Education" />

      <article className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">

        <GraduationCap
          size={36}
          className="mb-5 text-[var(--accent)]"
        />

        <h3 className="text-xl font-bold">
          {education.institution}
        </h3>

        <p className="mt-2 font-medium">
          {education.degree}
        </p>

        <p className="mt-2 text-sm text-[var(--accent)]">
          {education.program}
        </p>

        <div className="mt-5 flex flex-wrap gap-5 text-sm text-[var(--muted)]">
          <span className="flex items-center gap-2">
            <Calendar size={16} />
            {education.period}
          </span>

          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {education.location}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          aria-controls="education-coursework"
          className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
        >
          {expanded
            ? 'Hide relevant coursework'
            : 'View relevant coursework'}

          {expanded
            ? <ChevronUp size={16} />
            : <ChevronDown size={16} />}
        </button>

        <div
          id="education-coursework"
          hidden={!expanded}
          className="mt-5 border-t border-[var(--border)] pt-5"
        >
          <div className="flex flex-wrap gap-2">
            {education.coursework.map(course => (
              <span
                key={course}
                className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
              >
                {course}
              </span>
            ))}
          </div>
        </div>
      </article>
    </section>
  )
}
