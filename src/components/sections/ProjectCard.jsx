import { CalendarDays, ExternalLink as ExternalLinkIcon } from 'lucide-react'
import { getProjectImage } from '../../lib/projectImages.js'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectCover from '../ui/ProjectCover.jsx'
import ProjectImage from '../ui/ProjectImage.jsx'

const zoomOnHover =
  'motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]'

function Visual({ project, sizes }) {
  const { image, cover, imageAlt } = project
  if (image && getProjectImage(image)) {
    return (
      <ProjectImage
        fileName={image}
        alt={imageAlt}
        sizes={sizes}
        className={`size-full object-cover object-top ${zoomOnHover}`}
      />
    )
  }
  return <ProjectCover variant={cover} alt={imageAlt} className={zoomOnHover} />
}

export default function ProjectCard({ project, featured = false }) {
  const { name, tagline, dates, stack, bullets, github, live } = project

  return (
    <article
      className={`group panel flex h-full lift flex-col overflow-hidden hover:border-accent/40 ${
        featured ? 'lg:grid lg:grid-cols-[1.25fr_1fr]' : ''
      }`}
    >
      <div
        className={`aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 ${
          featured ? 'lg:aspect-auto lg:h-full lg:border-r lg:border-b-0' : ''
        }`}
      >
        <Visual
          project={project}
          sizes={
            featured
              ? '(min-width: 72rem) 600px, (min-width: 64rem) 55vw, (min-width: 40rem) calc(100vw - 64px), calc(100vw - 40px)'
              : undefined
          }
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {featured && (
            <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
              Featured project
            </span>
          )}
          {dates && (
            <span className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <CalendarDays size={14} aria-hidden="true" />
              {dates}
            </span>
          )}
        </div>

        <h3 className={`mt-3 font-semibold tracking-tight ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {name}
        </h3>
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
