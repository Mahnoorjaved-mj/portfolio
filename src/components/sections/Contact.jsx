import { Mail } from 'lucide-react'
import { contact } from '../data/content.js'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Contact() {
  const socials = [
    { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: contact.github, label: 'GitHub', Icon: GithubIcon },
  ]

  return (
    <Section id="contact" index="05" eyebrow="Contact" title="Get in touch" intro={contact.intro}>
      <Reveal className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-wide text-muted uppercase">Email</p>
          <p className="mt-1 font-display text-lg font-semibold break-all sm:text-2xl">{contact.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${contact.email}`} className="btn-primary">
            <Mail size={16} aria-hidden="true" />
            Send an email
          </a>
          <ul className="flex gap-2" aria-label="Profiles">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={20} />
                  <span className="sr-only">{label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
