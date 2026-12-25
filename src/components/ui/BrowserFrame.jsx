/** Browser-style frame around a screenshot or illustration, with the project's real address. */
export default function BrowserFrame({ address, children, className = '' }) {
  return (
    <div className={`win ${className}`.trim()}>
      <div className="bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{address}</span>
      </div>
      <div className="shot">{children}</div>
    </div>
  )
}
