import { useEffect } from 'react'
import { FiCheckCircle, FiAlertTriangle, FiXCircle, FiInfo, FiX } from 'react-icons/fi'
import './Notification.css'

const ICON_MAP = {
  success: FiCheckCircle,
  warning: FiAlertTriangle,
  danger: FiXCircle,
  info: FiInfo,
}

/**
 * Single toast notification. Rendered by NotificationContext's provider,
 * which owns the actual list/queue — this component only knows how to
 * present one notification and report back when it wants to be dismissed
 * (either by the close button or its own auto-dismiss timer).
 *
 * type: 'success' | 'warning' | 'danger' | 'info'
 */
function Notification({ id, type = 'info', title, message, duration = 5000, onDismiss }) {
  const Icon = ICON_MAP[type] || FiInfo

  useEffect(() => {
    if (duration === 0) return // duration: 0 means "stays until manually dismissed"
    const timer = setTimeout(() => onDismiss(id), duration)
    return () => clearTimeout(timer)
  }, [id, duration, onDismiss])

  return (
    <div className={`notification notification--${type} anim-toast-in`} role="alert">
      <span className="notification__icon">
        <Icon />
      </span>

      <div className="notification__body">
        {title && <p className="notification__title">{title}</p>}
        {message && <p className="notification__message">{message}</p>}
      </div>

      <button className="notification__close" onClick={() => onDismiss(id)} aria-label="Dismiss notification">
        <FiX />
      </button>

      {duration > 0 && (
        <span
          className="notification__progress"
          style={{ animationDuration: `${duration}ms` }}
        />
      )}
    </div>
  )
}

export default Notification