import { FiSearch, FiBell, FiSun, FiMoon, FiChevronDown, FiAlertTriangle, FiCheckCircle, FiActivity } from 'react-icons/fi'
import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/hooks/useTheme'
import { useAuth } from '@/hooks/useAuth'
import './Navbar.css'

const MOCK_ALERTS = [
  { id: 1, icon: FiAlertTriangle, tone: 'danger', title: 'Critical traffic incident', message: 'Highway Exit 12 — overturned cargo truck', time: '5 min ago' },
  { id: 2, icon: FiActivity, tone: 'warning', title: 'Hospital capacity warning', title2: '', message: 'Northgate Trauma Center below 10% bed availability', time: '22 min ago' },
  { id: 3, icon: FiCheckCircle, tone: 'success', title: 'Complaint resolved', message: 'CMP-0011 — malfunctioning traffic signal', time: '1 hr ago' },
]

function Navbar({ pageTitle = 'Dashboard' }) {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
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
            onClick={() => setAlertsOpen((o) => !o)}
            aria-label="Notifications"
            aria-expanded={alertsOpen}
          >
            <FiBell />
            <span className="navbar__alert-dot" />
          </button>

          {alertsOpen && (
            <div className="navbar__alerts-panel anim-dropdown">
              <div className="navbar__alerts-header">
                <span>Alerts</span>
                <span className="navbar__alerts-count">{MOCK_ALERTS.length} new</span>
              </div>
              <div className="navbar__alerts-list">
                {MOCK_ALERTS.map((alert) => (
                  <div className="navbar__alert-item" key={alert.id}>
                    <span className={`navbar__alert-icon navbar__alert-icon--${alert.tone}`}>
                      <alert.icon />
                    </span>
                    <div className="navbar__alert-body">
                      <p className="navbar__alert-title">{alert.title}</p>
                      <p className="navbar__alert-message">{alert.message}</p>
                      <p className="navbar__alert-time">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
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