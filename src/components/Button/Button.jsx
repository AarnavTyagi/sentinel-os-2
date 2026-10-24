import { forwardRef } from 'react'
import './Button.css'

/**
 * Shared button primitive — every clickable action across Sentinel OS
 * (forms, table row actions, modal confirms, sidebar toggle excluded
 * since that one is intentionally bare/icon-only) should use this
 * rather than a raw <button>, so variant/size/state stay consistent.
 *
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success'
 * size:    'sm' | 'md' | 'lg'
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    fullWidth = false,
    loading = false,
    disabled = false,
    type = 'button',
    onClick,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      type={type}
      className={`btn btn--${variant} btn--${size} ${fullWidth ? 'btn--full' : ''} ${loading ? 'btn--loading' : ''}`}
      disabled={isDisabled}
      onClick={onClick}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="btn__spinner anim-spin" aria-hidden="true" />}

      {!loading && Icon && iconPosition === 'left' && (
        <span className="btn__icon">
          <Icon />
        </span>
      )}

      {!loading && <span className="btn__label">{children}</span>}

      {!loading && Icon && iconPosition === 'right' && (
        <span className="btn__icon">
          <Icon />
        </span>
      )}
    </button>
  )
})

export default Button