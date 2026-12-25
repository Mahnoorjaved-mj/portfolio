/**
 * Dashboard tile. Optional header bar with a monospace title (left) and meta (right).
 */
export default function Panel({
  as: Tag = 'div',
  title,
  meta,
  className = '',
  bodyClassName = '',
  children,
}) {
  return (
    <Tag className={`panel ${className}`}>
      {(title || meta) && (
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-5">
          {title && (
            <span className="flex items-center gap-2 label">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              {title}
            </span>
          )}
          {meta && <span className="label">{meta}</span>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </Tag>
  )
}
