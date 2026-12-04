import { useTranslation } from 'react-i18next'

export default function LanguageSwitch() {
  const { i18n } = useTranslation()
  const isFrench = i18n.language.startsWith('fr')

  return (
    <button
      type="button"
      onClick={() => {
        void i18n.changeLanguage(isFrench ? 'en' : 'fr')
      }}
      aria-label={
        isFrench
          ? 'Switch to English'
          : 'Passer en français'
      }
      className="rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm font-semibold transition-colors hover:text-[var(--accent)]"
    >
      {isFrench ? 'EN' : 'FR'}
    </button>
  )
}
