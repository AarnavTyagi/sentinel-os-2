import './Loader.css'

/**
 * Shared loading indicator. Two distinct visual modes:
 *  - 'spinner' : small inline/blocking loads (button-adjacent, modal content, table refresh)
 *  - 'radar'   : full-page / route-level loads — ties back to the Sentinel
 *                "monitoring sweep" motif from the logo, rather than a generic spinner,
 *                so even the loading state carries the product's identity.
 *
 * size: 'sm' | 'md' | 'lg'
 */
function Loader({ mode = 'spinner', size = 'md', label, fullPage = false }) {
  const content =
    mode === 'radar' ? (
      <div className={`loader-radar loader-radar--${size}`}>
        <span className="loader-radar__ring loader-radar__ring--outer" />
        <span className="loader-radar__ring loader-radar__ring--mid" />
        <span className="loader-radar__sweep anim-radar-sweep" />
        <span className="loader-radar__dot" />
      </div>
    ) : (
      <span className={`loader-spinner loader-spinner--${size} anim-spin`} aria-hidden="true" />
    )

  const body = (
    <div className="loader" role="status" aria-live="polite">
      {content}
      {label && <span className="loader__label">{label}</span>}
      <span className="visually-hidden">Loading</span>
    </div>
  )

  if (fullPage) {
    return <div className="loader-fullpage anim-fade-in">{body}</div>
  }

  return body
}

export default Loader