import {
  Mail,
  Code2,
  ExternalLink,
  Briefcase,
} from 'lucide-react'

import { profile } from '../../data/profile'
import SectionHeading from '../ui/SectionHeading'
import ResumeButton from '../ui/ResumeButton'

export default function Contact() {
  const contacts = [
    {
      title: 'GitHub',
      description: 'Explore my projects and source code.',
      href: profile.github,
      icon: Code2,
    },
    {
      title: 'LinkedIn',
      description: 'Connect with me professionally.',
      href: profile.linkedin,
      icon: Briefcase,
    },
    {
      title: 'Email',
      description: 'Get in touch about opportunities.',
      href: profile.email ? `mailto:${profile.email}` : '',
      icon: Mail,
    },
  ].filter(contact => contact.href)

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <SectionHeading
        title="Let's Connect"
        subtitle="I'm always interested in learning, collaborating and exploring new opportunities."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {contacts.map(({ title, description, href, icon: Icon }) => (
          <a
            key={title}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-blue-500"
          >
            <div className="flex items-center justify-between">
              <Icon
                size={28}
                className="text-[var(--accent)]"
              />

              <ExternalLink
                size={16}
                className="text-[var(--muted)]"
              />
            </div>

            <h3 className="mt-5 font-semibold">
              {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              {description}
            </p>
          </a>
        ))}
      </div>

      <div className="mt-8">
        <ResumeButton />
      </div>
    </section>
  )
}
