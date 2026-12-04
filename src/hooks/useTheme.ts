import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('portfolio-theme')

    if (saved === 'light' || saved === 'dark') {
      return saved
    }

    return 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(current =>
      current === 'dark' ? 'light' : 'dark'
    )
  }

  return { theme, toggleTheme }
}
