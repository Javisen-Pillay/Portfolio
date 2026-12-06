import { useEffect } from 'react'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Experience from './components/sections/Experience'
import Projects from './components/sections/Projects'
import Skills from './components/sections/Skills'
import Contact from './components/sections/Contact'

export default function App() {
  useEffect(() => {
    const elements = document.querySelectorAll('.scroll-reveal')

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0,
        rootMargin: '0px 0px 0px 0px',
      }
    )

    elements.forEach(element => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      elements.forEach(element => {
        element.classList.remove('reveal-ready')
      })
    }
  }, [])

  return (
    <div className="min-h-screen">
      <a href="#main-content" className="skip-link">
        Skip to content / Aller au contenu
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />

        <Experience />

        <div className="scroll-reveal">
          <Projects />
        </div>

        <div className="scroll-reveal">
          <Skills />
        </div>

        <div className="scroll-reveal">
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  )
}