import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { GraduationCap, Sparkles } from 'lucide-react'
import './DeveloperLaptop.css'

const englishCode = `const developer = {
  role: "Software Engineer",
  interests: [
    "Artificial Intelligence",
    "Full-Stack Development",
    "Cloud Computing"
  ],
  status: "Always learning"
};`


const frenchCode = `const developer = {
  role: "Génie logiciel",
  interests: [
    "Intelligence artificielle",
    "Développement full-stack",
    "Cloud Computing"
  ],
  status: "Toujours apprendre"
};`

export default function DeveloperLaptop() {
  const { t, i18n } = useTranslation()
  const code = i18n.language.startsWith('fr')
    ? frenchCode
    : englishCode
  const [typed, setTyped] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    let index = 0
    let pause = 0

    const timer = window.setInterval(() => {
      if (index <= code.length) {
        setTyped(code.slice(0, index))
        index++
      } else {
        pause++

        if (pause >= 80) {
          index = 0
          pause = 0
        }
      }
    }, 55)

    return () => window.clearInterval(timer)
  }, [code])

  return (
    <div
      className="developer-visual"
      onPointerMove={event => {
        const bounds = event.currentTarget.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width - 0.5
        const y = (event.clientY - bounds.top) / bounds.height - 0.5

        event.currentTarget.style.setProperty('--rotate-x', `${-y * 12}deg`)
        event.currentTarget.style.setProperty('--rotate-y', `${x * 12}deg`)
      }}
      onPointerLeave={event => {
        event.currentTarget.style.setProperty('--rotate-x', '0deg')
        event.currentTarget.style.setProperty('--rotate-y', '0deg')
      }}
    >
      <div className="laptop-backdrop" />

      <div className="laptop-orbit" />

      <span className="laptop-star star-one">✦</span>
      <span className="laptop-star star-two">✧</span>

      <div className="laptop-badge interests-badge">
        <Sparkles size={16} />
        {t('laptop.interests')}
      </div>

      <div className="laptop-position">
        <div className="laptop-floating">
          <div className="laptop-frame">
            <div className="laptop-screen">
              <div className="laptop-toolbar">
                <span className="window-dot red" />
                <span className="window-dot yellow" />
                <span className="window-dot green" />

                <span className="laptop-filename">
                  developer.ts
                </span>
              </div>

              <pre className="laptop-code" aria-hidden="true">
                {typed}
                <span className="typing-cursor">▌</span>
              </pre>

              <pre className="laptop-static-code">
                {code}
              </pre>
            </div>
          </div>

          <div className="laptop-base">
            <div className="laptop-notch" />
          </div>
        </div>
      </div>

      <div className="laptop-badge degree-badge">
        <GraduationCap size={25} />

        <div>
          <strong>{t('laptop.degree')}</strong>
          <p>{t('laptop.university')}</p>
        </div>
      </div>
    </div>
  )
}
