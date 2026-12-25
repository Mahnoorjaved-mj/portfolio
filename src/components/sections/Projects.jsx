import { ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/content.js'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ExternalLink from '../ui/ExternalLink.jsx'
import ProjectVisual from '../ui/ProjectVisual.jsx'
import Section from '../ui/Section.jsx'

function ProjectCard({ project }) {
  const { name, tagline, tags = [], bullets, stack, dates, github, live } = project
  return (
    <article className="feat">
      <div>
        <div className="k">
          {tags.map((tag) => (
            <span key={tag} className="chip">
              <i aria-hidden="true" />
              {tag}
            </span>
          ))}
        </div>
        <h3>{name}</h3>
        <p className="t">{tagline}</p>
        <ul role="list" className="pts">
          {bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
        <ul role="list" className="m" aria-label={`${name} tech stack`}>
          {stack.map((tech) => (
            <li key={tech} className="tool">
              {tech}
            </li>
          ))}
        </ul>
        {dates && <p className="when">{dates}</p>}
        <div className="acts">
          {github && (
            <ExternalLink href={github} className="btn ink sm">
              <GithubIcon size={17} />
              View code
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          )}
          {live && (
            <ExternalLink href={live} className="text-link">
              Open live demo
              <ArrowUpRight size={16} aria-hidden="true" className="nudge" />
              <span className="sr-only">: {name}</span>
            </ExternalLink>
          )}
        </div>
      </div>
      <div className="visual">
        <ProjectVisual project={project} sizes="(max-width: 860px) calc(100vw - 80px), 620px" />
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      title="Projects I built end to end"
      intro="Analytics platforms and reports, from the data pipeline and models to the dashboards. Each card links to the code."
    >
      <ul role="list" className="stack">
        {projects.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
