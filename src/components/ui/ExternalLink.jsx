/**
 * Link that opens in a new tab. Appends the same visually hidden hint everywhere,
 * so links to the same destination always share one accessible name.
 */
export default function ExternalLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
