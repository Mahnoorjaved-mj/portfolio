import { getProjectImage } from '../../lib/projectImages.js'

// Default card width at each breakpoint (max-w-6xl container; 3 columns from lg, 2 from md),
// so the browser picks the smallest adequate file from the srcset.
const DEFAULT_SIZES =
  '(min-width: 72rem) 365px, (min-width: 64rem) calc(33vw - 32px), (min-width: 48rem) calc(50vw - 40px), (min-width: 40rem) calc(100vw - 64px), calc(100vw - 40px)'

/** Responsive, lazy-loaded screenshot (AVIF/WebP with JPEG fallback). Below the fold, so no fetchpriority. */
export default function ProjectImage({ fileName, alt, className, sizes = DEFAULT_SIZES }) {
  const picture = getProjectImage(fileName)
  if (!picture) return null

  const { sources, img } = picture
  return (
    <picture>
      {Object.entries(sources).map(([format, srcSet]) => (
        <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
      ))}
      <img
        src={img.src}
        alt={alt}
        width={img.w}
        height={img.h}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  )
}
