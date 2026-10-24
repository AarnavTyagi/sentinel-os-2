import { Link } from 'react-router-dom'
import { FiAlertTriangle, FiHome } from 'react-icons/fi'
import Button from '@/components/Button'
import './NotFound.css'

/**
 * 404 fallback — rendered by AppRoutes' catch-all route ("*") for any
 * URL that doesn't match a defined page. Kept intentionally simple:
 * a single clear action (back to Dashboard), matching the interface's
 * voice — direction, not decoration, per an empty/error state.
 */
function NotFound() {
  return (
    <div className="not-found">
      <div className="not-found__content anim-fade-in-up">
        <div className="not-found__icon-wrap">
          <FiAlertTriangle />
        </div>
        <span className="not-found__code text-mono">404</span>
        <h1 className="not-found__title">This zone isn't on the map</h1>
        <p className="not-found__message">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/dashboard">
          <Button variant="primary" size="lg" icon={FiHome}>
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  )
}

export default NotFound