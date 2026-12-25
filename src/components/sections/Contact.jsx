import { Mail } from 'lucide-react'
import { contact } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const iconLinkClass =
  'inline-flex size-11 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:border-accent hover:text-accent'

export default function Contact() {
  return (
    <Section id="contact" index="05" eyebrow="Contact" title="Get in touch" intro={contact.intro}>
      <Reveal className="flex flex-col gap-6 card p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="min-w-0">
          <p className="font-mono text-xs tracking-wide text-muted uppercase">Email</p>
          <p className="mt-1 font-display text-lg font-semibold break-all sm:text-2xl">{contact.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${contact.email}`} className="btn-primary">
            <Mail size={16} aria-hidden="true" />
            Send an email
          </a>
          <ul role="list" className="flex gap-2" aria-label="Profiles">
            <li>
              <ExternalLink href={contact.linkedin} className={iconLinkClass}>
                <LinkedinIcon size={20} />
                <span className="sr-only">LinkedIn</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={contact.github} className={iconLinkClass}>
                <GithubIcon size={20} />
                <span className="sr-only">GitHub</span>
              </ExternalLink>
            </li>
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
