import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { projects } from '../../data/content.js'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectVisual from '../ui/ProjectVisual.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

function ProjectRow({ project, index }) {
  const { name, tagline, tags = [], bullets, stack, dates, github, live } = project
  const flip = index % 2 === 1
  return (
    <article
      id={`project-${name.toLowerCase()}`}
      className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      {/* Visual on a soft lime backdrop */}
      <Reveal className={flip ? 'lg:order-last' : ''}>
        <div className="group rounded-[2rem] bg-gradient-to-br from-accent-soft via-accent-tint to-white p-4 sm:p-6">
          <div className="overflow-hidden rounded-2xl shadow-[var(--shadow-lift)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1.5">
            <ProjectVisual project={project} sizes="(max-width: 1024px) 90vw, 540px" />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <p className="text-sm font-extrabold tracking-wider text-accent-ink">
          {String(index + 1).padStart(2, '0')}
          {project.featured && ' · Featured'}
        </p>
        <h3 className="mt-2 text-3xl font-extrabold sm:text-4xl">{name}</h3>
        <p className="mt-2 text-lg font-semibold text-soft">{tagline}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <ul role="list" className="mt-5 space-y-2.5">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-soft">
              <span aria-hidden="true" className="mt-2.5 size-2 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul role="list" className="mt-5 flex flex-wrap gap-2" aria-label={`${name} tech stack`}>
          {stack.map((tech) => (
            <li key={tech} className="chip-plain">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {github && (
            <ExternalLink href={github} className="btn btn-ink btn-sm">
              <GithubIcon size={17} />
              View code
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          )}
          {live && (
            <ExternalLink href={live} className="btn btn-lime btn-sm">
              Live demo
              <ArrowUpRight size={17} aria-hidden="true" className="nudge" />
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          )}
          {dates && (
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute">
              <CalendarDays size={15} aria-hidden="true" />
              {dates}
            </span>
          )}
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Analytics platforms I built end to end"
      intro="From the data pipeline and models to the dashboards people use. Each project links to its code."
      className="band"
    >
      <ul role="list" className="space-y-20 sm:space-y-28">
        {projects.map((project, index) => (
          <li key={project.name}>
            <ProjectRow project={project} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
