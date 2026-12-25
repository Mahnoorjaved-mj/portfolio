import { projects } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import ProjectCard from './ProjectCard.jsx'

export default function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title="Selected work"
      intro="Analytics platforms and reports I have designed and built end to end, from data pipelines and models to dashboards."
    >
      <ul role="list" className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.name} delay={(i % 2) * 0.08}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
