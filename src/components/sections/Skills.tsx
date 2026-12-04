import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { skillCategories } from '../../data/skills'
import SectionHeading from '../ui/SectionHeading'

export default function Skills() {
  const [search, setSearch] = useState('')

  const filteredCategories = skillCategories
    .map(category => ({
      ...category,
      skills: category.skills.filter(skill =>
        skill.toLowerCase().includes(
          search.trim().toLowerCase()
        )
      ),
    }))
    .filter(category => category.skills.length > 0)

  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading
        title="Technical Skills"
        subtitle="Technologies and tools I have worked with."
      />

      <div className="relative mb-8 max-w-md">
        <Search
          size={18}
          className="absolute left-4 top-3.5 text-[var(--muted)]"
        />

        <input
          type="search"
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search technologies..."
          aria-label="Search technical skills"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-11 text-sm"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Clear search"
            className="absolute right-4 top-3.5 text-[var(--muted)]"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div
        aria-live="polite"
        className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredCategories.map(category => (
          <article
            key={category.title}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <h3 className="mb-5 font-semibold text-[var(--accent)]">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-2">
              {category.skills.map(skill => (
                <span
                  key={skill}
                  className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <p role="status" className="py-10 text-center text-[var(--muted)]">
          No matching technologies found.
        </p>
      )}
    </section>
  )
}
