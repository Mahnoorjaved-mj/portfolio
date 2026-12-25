import { getProjectImage } from '../../lib/projectImages.js'
import ProjectCover from './ProjectCover.jsx'
import ProjectImage from './ProjectImage.jsx'

/** A project's real screenshot, or its illustration when none exists, in a rounded 16:10 frame. */
export default function ProjectVisual({ project, sizes, eager = false, className = '' }) {
  const { image, cover, imageAlt } = project
  return (
    <div className={`aspect-[16/10] overflow-hidden rounded-2xl bg-surface-2 ${className}`}>
      {image && getProjectImage(image) ? (
        <ProjectImage
          fileName={image}
          alt={imageAlt}
          sizes={sizes}
          eager={eager}
          className="size-full object-cover object-top"
        />
      ) : (
        <ProjectCover variant={cover} alt={imageAlt} />
      )}
    </div>
  )
}
