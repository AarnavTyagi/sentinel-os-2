import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useNotification } from '@/hooks/useNotification'
import Notification from '@/components/Notification'
import './AuthLayout.css'

/**
 * Shell for unauthenticated routes — currently only wraps /login, but
 * exists as its own layout so any future auth-adjacent screen (e.g. a
 * password-reset page) slots in without touching MainLayout or the
 * router config.
 *
 * Also renders its own toast stack (mirroring MainLayout's) since
 * pre-login actions — like "Forgot password?" — need somewhere to
 * actually display a notification; MainLayout's stack only exists
 * once a user is authenticated and inside it.
 */
function AuthLayout() {
  const { isAuthenticated } = useAuth()
  const { notifications, dismiss } = useNotification()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <>
      <Outlet />
      <div className="auth-toast-stack">
        {notifications.map((n) => (
          <Notification key={n.id} {...n} onDismiss={dismiss} />
        ))}
      </div>
    </>
  )
}

export default AuthLayout