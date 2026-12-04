import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-6 py-10">

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <h3 className="font-bold">{profile.name}</h3>

            <p className="mt-2 text-sm text-[var(--muted)]">
              {profile.title}
            </p>
          </div>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-3 text-sm hover:text-[var(--accent)]"
          >
            Back to top
            <ArrowUp size={16} />
          </a>
        </div>

        <nav
          aria-label="Footer navigation"
          className="mt-8 flex flex-wrap gap-5 text-sm text-[var(--muted)]"
        >
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
          <p>
            © {new Date().getFullYear()} {profile.name}.
            All rights reserved.
          </p>

          <p>
            Built with React & TypeScript.
          </p>
        </div>

      </div>
    </footer>
  )
}
