import { FiSearch, FiBell, FiSun, FiMoon, FiChevronDown } from 'react-icons/fi'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/hooks/useTheme'
import { useAuth } from '@/hooks/useAuth'
import { useAlerts } from '@/hooks/useAlerts'
import './Navbar.css'



function Navbar({ pageTitle = 'Dashboard' }) {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
    const { alerts, readIds, unreadCount, refresh, markRead, markAllRead } = useAlerts()
  const [menuOpen, setMenuOpen] = useState(false)
  const [alertsOpen, setAlertsOpen] = useState(false)
  const menuRef = useRef(null)
  const alertsRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
      if (alertsRef.current && !alertsRef.current.contains(e.target)) setAlertsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar__left">
        <h1 className="navbar__title">{pageTitle}</h1>
      </div>

      <div className="navbar__search">
        <FiSearch className="navbar__search-icon" aria-hidden="true" />
        <input type="text" placeholder="Search city services, complaints, citizens..." aria-label="Global search" />
      </div>

      <div className="navbar__right">
        <button
          className="navbar__icon-btn"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>

              <div className="navbar__alerts" ref={alertsRef}>
          <button
            className="navbar__icon-btn navbar__icon-btn--alert"
            onClick={() => {
              if (!alertsOpen) refresh()
              setAlertsOpen((o) => !o)
            }}
            aria-label={`Notifications, ${unreadCount} unread`}
            aria-expanded={alertsOpen}
          >
            <FiBell />
            {unreadCount > 0 && <span className="navbar__alert-badge">{unreadCount}</span>}
          </button>

          {alertsOpen && (
            <div className="navbar__alerts-panel anim-dropdown">
              <div className="navbar__alerts-header">
                <span>Alerts</span>
                {unreadCount > 0 ? (
                  <button type="button" className="navbar__alerts-markall" onClick={markAllRead}>
                    Mark all read
                  </button>
                ) : (
                  <span className="navbar__alerts-count">All read</span>
                )}
              </div>

              <div className="navbar__alerts-list">
                {alerts.length === 0 && <p className="navbar__alerts-empty">No active alerts</p>}
                {alerts.map((alert) => (
                  <button
                    type="button"
                    key={alert.id}
                    className={`navbar__alert-item navbar__alert-item--button ${
                      readIds.includes(alert.id) ? 'navbar__alert-item--read' : ''
                    }`}
                    onClick={() => {
                      markRead(alert.id)
                      setAlertsOpen(false)
                      navigate(alert.to)
                    }}
                  >
                    <span className={`navbar__alert-icon navbar__alert-icon--${alert.tone}`}>
                      <alert.icon />
                    </span>
                    <span className="navbar__alert-body">
                      <span className="navbar__alert-title">{alert.title}</span>
                      <span className="navbar__alert-message">{alert.message}</span>
                    </span>
                  </button>
                ))}
              </div>

              <p className="navbar__alerts-note">Computed from the sample city data</p>
            </div>
          )}
        </div>

        <div className="navbar__divider" />

        <div className="navbar__profile" ref={menuRef}>
          <button
            className="navbar__profile-trigger"
            onClick={() => setMenuOpen((open) => !open)}
            aria-haspopup="true"
            aria-expanded={menuOpen}
          >
            <span className="navbar__avatar">{user?.name ? user.name.charAt(0).toUpperCase() : 'A'}</span>
            <span className="navbar__profile-info">
              <span className="navbar__profile-name">{user?.name || 'Admin'}</span>
              <span className="navbar__profile-role">{user?.roleLabel || 'City Administrator'}</span>
            </span>
            <FiChevronDown className={`navbar__chevron ${menuOpen ? 'navbar__chevron--open' : ''}`} />
          </button>

          {menuOpen && (
            <div className="navbar__dropdown anim-dropdown">
              <button
                className="navbar__dropdown-item"
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/settings')
                }}
              >
                Profile
              </button>
              <button
                className="navbar__dropdown-item"
                onClick={() => {
                  setMenuOpen(false)
                  navigate('/settings')
                }}
              >
                Settings
              </button>
              <div className="navbar__dropdown-divider" />
              <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={logout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Navbar