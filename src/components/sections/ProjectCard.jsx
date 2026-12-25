import { CalendarDays, ExternalLink as ExternalLinkIcon } from 'lucide-react'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectImage from '../ui/ProjectImage.jsx'

export default function ProjectCard({ project }) {
  const { name, tagline, dates, stack, bullets, github, live, image, imageAlt } = project
  return (
    <article className="group flex h-full flex-col overflow-hidden card transition-shadow hover:shadow-[0_20px_50px_-30px] hover:shadow-accent/50">
      <div className="aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        <ProjectImage
          fileName={image}
          alt={imageAlt}
          className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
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

        <ul role="list" className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul role="list" className="mt-5 flex flex-wrap gap-1.5" aria-label={`${name} tech stack`}>
          {stack.map((tech) => (
            <li key={tech} className="tag px-2 py-0.5 font-mono text-[0.6875rem]">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {github && (
            <ExternalLink href={github} className="btn-secondary btn-sm">
              <GithubIcon size={16} />
              GitHub
              <span className="sr-only">: {name} source code</span>
            </ExternalLink>
          )}
          {live && (
            <ExternalLink href={live} className="btn-primary btn-sm">
              <ExternalLinkIcon size={16} aria-hidden="true" />
              Live
              <span className="sr-only">: {name} demo</span>
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  )
}
