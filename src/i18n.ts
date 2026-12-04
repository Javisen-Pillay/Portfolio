import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import fr from './locales/fr.json'

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fr: { translation: fr },
  },
  lng: localStorage.getItem('portfolio-language') || 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', language => {
  localStorage.setItem('portfolio-language', language)
  document.documentElement.lang = language
})

document.documentElement.lang = i18n.language

export default i18n


function updateMetadata(language: string) {
  const isFrench = language.startsWith('fr')

  document.title = isFrench
    ? 'Javisen Katherasa Pillay | Génie logiciel et IA'
    : 'Javisen Katherasa Pillay | Software Engineering & AI'

  document.documentElement.lang = isFrench ? 'fr' : 'en'

  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      'content',
      isFrench
        ? 'Étudiant en génie logiciel à l’Université d’Ottawa, passionné par l’intelligence artificielle et le développement full-stack. Découvrez mes projets et mes expériences.'
        : 'Software Engineering student at the University of Ottawa passionate about artificial intelligence and full-stack development. Explore my projects and experience.'
    )
}

i18n.on('languageChanged', updateMetadata)
updateMetadata(i18n.language)
