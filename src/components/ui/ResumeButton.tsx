import { Download } from 'lucide-react'
import { profile } from '../../data/profile'

export default function ResumeButton() {
  if (!profile.resume) return null

  return (
    <a
      href={profile.resume}
      download="Javisen-Pillay-Resume.pdf"
      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-5 py-3 text-sm font-medium hover:text-[var(--accent)]"
    >
      <Download size={18} />
      Download Resume
    </a>
  )
}
