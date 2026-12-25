import { ArrowDown, Download, Mail } from 'lucide-react'
import { contact, profile } from '../../data/content.js'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import HeroChart from './HeroChart.jsx'
import Highlights from './Highlights.jsx'

const iconLinkClass =
  'inline-flex size-11 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-accent hover:text-accent'

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} className="relative">
      <div
        className="bg-dashboard pointer-events-none absolute inset-x-0 top-0 h-[60rem]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-8 sm:pt-12 lg:pb-20">
        <div className="panel overflow-hidden">
          {/* Window bar */}
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-5">
            <span className="flex items-center gap-2 label">
              <span aria-hidden="true" className="flex gap-1.5">
                <span className="size-2 rounded-full bg-line" />
                <span className="size-2 rounded-full bg-line" />
                <span className="size-2 rounded-full bg-accent" />
              </span>
              <span className="ml-1 hidden normal-case sm:inline">mahnoor-javed / profile</span>
            </span>
            <span className="flex items-center gap-2 label whitespace-nowrap">
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              {profile.location}
            </span>
          </div>

          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="p-6 sm:p-10 lg:py-14">
              <p className="label text-accent">{profile.subheadline}</p>
              <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                {profile.name}
              </h1>
              <p className="mt-4 font-display text-xl font-medium text-muted sm:text-2xl">
                {profile.headline}
              </p>

              <ul role="list" className="mt-6 flex flex-wrap gap-2" aria-label="Core tools">
                {profile.heroStack.map((tool) => (
                  <li key={tool} className="tag font-mono">
                    {tool}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#projects" className="btn-primary">
                  View Projects
                  <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a href={profile.cvUrl} download={profile.cvFileName} className="btn-secondary">
                  <Download size={16} aria-hidden="true" />
                  Download CV
                </a>
                <ul role="list" className="flex items-center gap-2 sm:ml-2" aria-label="Profiles">
                  <li>
                    <ExternalLink href={contact.github} className={iconLinkClass}>
                      <GithubIcon size={18} />
                      <span className="sr-only">GitHub</span>
                    </ExternalLink>
                  </li>
                  <li>
                    <ExternalLink href={contact.linkedin} className={iconLinkClass}>
                      <LinkedinIcon size={18} />
                      <span className="sr-only">LinkedIn</span>
                    </ExternalLink>
                  </li>
                  <li>
                    <a href={`mailto:${contact.email}`} className={iconLinkClass}>
                      <Mail size={18} aria-hidden="true" />
                      <span className="sr-only">Email</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-line bg-surface-2/50 p-4 sm:p-6 lg:border-t-0 lg:border-l">
              <HeroChart />
            </div>
          </div>
        </div>

        <Highlights />
      </div>
    </section>
  )
}
