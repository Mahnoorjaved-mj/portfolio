import { projects } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const indexOf = (project) => projects.indexOf(project)

  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work"
      intro="Analytics platforms and reports I have designed and built end to end, from data pipelines and models to dashboards."
    >
      <ul role="list" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project) => (
          <Reveal as="li" key={project.name} className="md:col-span-2 lg:col-span-3">
            <ProjectCard project={project} index={indexOf(project)} featured />
          </Reveal>
        ))}
        {rest.map((project, i) => (
          <Reveal as="li" key={project.name} delay={(i % 3) * 0.06}>
            <ProjectCard project={project} index={indexOf(project)} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
