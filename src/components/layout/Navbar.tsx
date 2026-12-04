import { useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageSwitch from '../ui/LanguageSwitch'

interface NavbarProps {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

const links = [
  { key: 'experience', href: '#experience' },
  { key: 'projects', href: '#projects' },
  { key: 'skills', href: '#skills' },
  { key: 'contact', href: '#contact' },
]

export default function Navbar({
  theme,
  toggleTheme,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { t, i18n } = useTranslation()
  const isFrench = i18n.language.startsWith('fr')

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]">
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a href="#home" className="text-2xl font-bold">
          JP<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
            >
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitch />

          <button
            onClick={toggleTheme}
            aria-label={isFrench
              ? 'Changer le thème'
              : 'Change theme'}
            className="rounded-lg border border-[var(--border)] p-2.5 hover:text-[var(--accent)]"
          >
            {theme === 'dark'
              ? <Sun size={18} />
              : <Moon size={18} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={isFrench
              ? 'Menu de navigation'
              : 'Navigation menu'}
            className="rounded-lg p-2 md:hidden"
          >
            {menuOpen
              ? <X size={24} />
              : <Menu size={24} />}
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
              {t(`nav.${link.key}`)}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
