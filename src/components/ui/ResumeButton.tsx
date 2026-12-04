import { Download } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '../../data/profile'

export default function ResumeButton() {
  const { t } = useTranslation()

  if (!profile.resume) return null

  return (
    <a
      href={profile.resume}
      download="Javisen-Pillay-Resume.pdf"
      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-5 py-3 text-sm font-medium hover:text-[var(--accent)]"
    >
      <Download size={18} />
      {t('common.resume')}
    </a>
  )
}
