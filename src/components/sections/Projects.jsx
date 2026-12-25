import { CalendarDays, ExternalLink } from 'lucide-react'
import { projects } from '../data/content.js'
import { GithubIcon } from './BrandIcons.jsx'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

function ProjectCard({ project }) {
  const { name, tagline, dates, stack, bullets, github, live, image, imageAlt } = project
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_20px_50px_-30px] hover:shadow-accent/50">
      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        <img
          src={image}
          alt={imageAlt}
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl font-semibold tracking-tight">{name}</h3>
          {dates && (
            <p className="flex items-center gap-1.5 pt-1 font-mono text-xs text-muted">
              <CalendarDays size={14} aria-hidden="true" />
              {dates}
            </p>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-accent">{tagline}</p>

        <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
          {bullets.map((b) => (
            <li key={b} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${name} tech stack`}>
          {stack.map((s) => (
            <li key={s} className="tag px-2 py-0.5 font-mono text-[0.6875rem]">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
              <GithubIcon size={16} />
              GitHub
              <span className="sr-only">: {name} source code (opens in a new tab)</span>
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="btn-primary btn-sm">
              <ExternalLink size={16} aria-hidden="true" />
              Live
              <span className="sr-only">: {name} demo (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work"
      intro="Analytics platforms and reports I have designed and built end to end, from data pipelines and models to dashboards."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 2) * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
