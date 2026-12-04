import { useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'

interface NavbarProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({
  theme,
  toggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]">

      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">

        <a
          href="#home"
          className="text-2xl font-bold tracking-tight"
        >
          JP<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="rounded-lg border border-[var(--border)] p-2.5 transition-colors hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun size={18} />
            ) : (
              <Moon size={18} />
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="rounded-lg p-2 md:hidden"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-[var(--border)] px-6 py-4 md:hidden">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm text-[var(--muted)] hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

    </header>
  )
}
