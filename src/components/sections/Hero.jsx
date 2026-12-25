import { ArrowDown, Download, Mail, MapPin } from 'lucide-react'
import { contact, profile } from '../data/content.js'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import HeroChart from './HeroChart.jsx'

export default function Hero() {
  const links = [
    { href: contact.github, label: 'GitHub', Icon: GithubIcon },
    { href: contact.linkedin, label: 'LinkedIn', Icon: LinkedinIcon },
    { href: `mailto:${contact.email}`, label: 'Email', Icon: Mail },
  ]

  return (
    <section id="top" tabIndex={-1} aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24 lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
            <MapPin size={14} aria-hidden="true" className="text-accent" />
            {profile.location}
          </p>

          <h1 id="hero-title" className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 font-display text-xl font-medium sm:text-2xl">{profile.headline}</p>
          <p className="mt-2 text-base text-muted sm:text-lg">{profile.subheadline}</p>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Core tools">
            {profile.heroStack.map((s) => (
              <li key={s} className="tag font-mono">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href={profile.cvUrl} download={profile.cvFileName} className="btn-secondary">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <ul className="mt-8 -ml-2.5 flex items-center gap-1" aria-label="Profiles">
            {links.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-accent"
                >
                  <Icon size={20} aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <HeroChart />
      </div>
    </section>
  )
}
