import { useAuth } from '@/hooks/useAuth'
import Forbidden from '@/pages/Forbidden/Forbidden'

/**
 * Wraps a page. If the logged-in role lacks the permission,
 * the No Access page is shown instead of the page.
 */
function ProtectedRoute({ action, children }) {
  const { hasPermission } = useAuth()
  return hasPermission(action) ? children : <Forbidden />
}

export default ProtectedRoute