import './Card.css'

/**
 * Generic glass-panel container — the base surface for almost every
 * piece of content in Sentinel OS (chart wrappers, form sections, list
 * containers, settings panels). StatCard is a distinct, more opinionated
 * component built on top of this pattern, not a variant of it, which is
 * why it gets its own folder rather than living inside Card.
 */
function Card({
  children,
  title,
  subtitle,
  actions,
  padding = 'md',
  hoverable = false,
  className = '',
  ...rest
}) {
  return (
    <div
      className={`card glass-card card--padding-${padding} ${hoverable ? 'hover-lift' : ''} ${className}`}
      {...rest}
    >
      {(title || actions) && (
        <div className="card__header">
          <div className="card__heading">
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="card__actions">{actions}</div>}
        </div>
      )}

      <div className="card__body">{children}</div>
    </div>
  )
}

export default Card