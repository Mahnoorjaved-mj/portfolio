import { getProjectImage } from '../../lib/projectImages.js'
import { projectAddress } from '../../lib/projectAddress.js'
import BrowserFrame from './BrowserFrame.jsx'
import ProjectCover from './ProjectCover.jsx'
import ProjectImage from './ProjectImage.jsx'

/** A project's real screenshot (or its illustration when none exists) inside a browser frame. */
export default function ProjectVisual({ project, sizes, eager = false, className }) {
  const { image, cover, imageAlt } = project
  return (
    <BrowserFrame address={projectAddress(project)} className={className}>
      {image && getProjectImage(image) ? (
        <ProjectImage fileName={image} alt={imageAlt} sizes={sizes} eager={eager} />
      ) : (
        <ProjectCover variant={cover} alt={imageAlt} />
      )}
    </BrowserFrame>
  )
}
