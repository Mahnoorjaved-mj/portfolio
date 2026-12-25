import { ArrowRight, Download, Mail, MapPin } from 'lucide-react'
import { contact, profile } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import HeroChart from './HeroChart.jsx'
import Highlights from './Highlights.jsx'

const iconLinkClass =
  'inline-flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-accent'

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} className="relative overflow-hidden">
      <div className="bg-hero pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:pt-24 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          {/* The h1 is the LCP element, so the text column is not animated in. */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted shadow-sm">
              <MapPin size={14} aria-hidden="true" className="text-accent" />
              {profile.location}
            </p>

            <h1 className="mt-6 text-5xl font-bold tracking-tight text-ink sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
              {profile.name}
            </h1>
            <p className="mt-5 font-display text-xl font-semibold text-accent sm:text-2xl">
              {profile.headline}
            </p>
            <p className="mt-2 text-base text-muted sm:text-lg">{profile.subheadline}</p>

            <ul role="list" className="mt-6 flex flex-wrap gap-2" aria-label="Core tools">
              {profile.heroStack.map((tool) => (
                <li key={tool} className="tag bg-white">
                  {tool}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowRight size={16} aria-hidden="true" className="nudge" />
              </a>
              <a href={profile.cvUrl} download={profile.cvFileName} className="btn-secondary">
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </div>

            <ul role="list" className="mt-7 -ml-2.5 flex items-center gap-1" aria-label="Profiles">
              <li>
                <ExternalLink href={contact.github} className={iconLinkClass}>
                  <GithubIcon size={20} />
                  <span className="sr-only">GitHub</span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={contact.linkedin} className={iconLinkClass}>
                  <LinkedinIcon size={20} />
                  <span className="sr-only">LinkedIn</span>
                </ExternalLink>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={iconLinkClass}>
                  <Mail size={20} aria-hidden="true" />
                  <span className="sr-only">Email</span>
                </a>
              </li>
            </ul>
          </div>

          <HeroChart />
        </div>

        <Highlights />
      </div>
    </section>
  )
}
