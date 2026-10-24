import { useState, useEffect } from 'react'
import { Outlet, useLocation, Navigate } from 'react-router-dom'
import { FiMenu } from 'react-icons/fi'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import Notification from '@/components/Notification'
import { useAuth } from '@/hooks/useAuth'
import { useNotification } from '@/hooks/useNotification'
import { routes } from '@/constants/routes'
import './MainLayout.css'

/**
 * Authenticated app shell — wraps every protected route (Dashboard,
 * Complaints, Traffic, Hospitals, Citizens, Analytics, Settings) with
 * the persistent Sidebar + Navbar. Also owns the route-guard redirect
 * to /login, and the mobile sidebar-drawer state that Sidebar.css
 * already had CSS ready for but no component was controlling yet.
 */
function MainLayout() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const { notifications, dismiss } = useNotification()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  // Close the mobile drawer automatically on every route change —
  // otherwise navigating from the drawer would leave it open over
  // the newly loaded page.
  useEffect(() => {
    setMobileNavOpen(false)
  }, [location.pathname])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  const currentRoute = routes.find((r) => r.path === location.pathname)
  const pageTitle = currentRoute?.label || 'Sentinel OS'

  return (
    <div className="main-layout">
      {mobileNavOpen && (
        <div className="main-layout__scrim anim-overlay-in" onClick={() => setMobileNavOpen(false)} />
      )}

      <div className={mobileNavOpen ? 'sidebar--open' : ''}>
        <Sidebar />
      </div>

      <div className="main-layout__content">
        <div className="main-layout__navbar-row">
          <button
            className="main-layout__mobile-toggle"
            onClick={() => setMobileNavOpen((o) => !o)}
            aria-label="Open navigation menu"
          >
            <FiMenu />
          </button>
          <Navbar pageTitle={pageTitle} />
        </div>

        <main className="main-layout__main">
          <Outlet />
        </main>
      </div>

      <div className="main-layout__toast-stack">
        {notifications.map((n) => (
          <Notification key={n.id} {...n} onDismiss={dismiss} />
        ))}
      </div>
    </div>
  )
}

export default MainLayout