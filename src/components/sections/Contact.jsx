import { ArrowRight, Mail } from 'lucide-react'
import { contact } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const iconLinkClass =
  'inline-flex size-11 items-center justify-center rounded-lg border border-line bg-white text-ink shadow-sm transition-colors hover:border-accent hover:text-accent'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Get in touch" intro={contact.intro}>
      <Reveal className="panel overflow-hidden">
        {/* Soft blue wash behind the call to action */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(40rem_18rem_at_90%_0%,rgb(29_78_216/0.08),transparent_70%)]"
        />
        <div className="relative flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="min-w-0">
            <p className="label">Email</p>
            <p className="mt-2 font-display text-xl font-semibold break-all text-ink sm:text-3xl">
              {contact.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={`mailto:${contact.email}`} className="btn-primary">
              <Mail size={16} aria-hidden="true" />
              Send an email
              <ArrowRight size={16} aria-hidden="true" className="nudge" />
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
        </div>
      </Reveal>
    </Section>
  )
}
