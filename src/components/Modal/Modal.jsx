import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { FiX } from 'react-icons/fi'
import './Modal.css'

/**
 * Shared modal shell — confirmations, forms (e.g. "Add Citizen",
 * "Resolve Complaint"), and detail drill-downs all render through this
 * rather than each page building its own overlay. Rendered via a portal
 * so its stacking context is never fought over by a page's own z-index.
 *
 * size: 'sm' | 'md' | 'lg'
 */
function Modal({ open, onClose, title, size = 'md', footer, children, closeOnOverlayClick = true }) {
  const dialogRef = useRef(null)
  const previouslyFocused = useRef(null)

  // Escape-to-close + basic focus trap entry point
  useEffect(() => {
    if (!open) return

    previouslyFocused.current = document.activeElement

    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose?.()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    // Move focus into the dialog for keyboard/screen-reader users
    requestAnimationFrame(() => {
      dialogRef.current?.focus()
    })

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      previouslyFocused.current?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  if (!open) return null

  return createPortal(
    <div
      className="modal-overlay anim-overlay-in"
      onClick={closeOnOverlayClick ? onClose : undefined}
    >
      <div
        className={`modal modal--${size} anim-modal-in`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          {title && (
            <h2 id="modal-title" className="modal__title">
              {title}
            </h2>
          )}
          <button className="modal__close" onClick={onClose} aria-label="Close dialog">
            <FiX />
          </button>
        </div>

        <div className="modal__body">{children}</div>

        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  )
}

export default Modal