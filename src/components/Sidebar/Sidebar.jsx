import { NavLink } from 'react-router-dom'
import { useState } from 'react'
import { FiChevronsLeft, FiChevronsRight, FiShield } from 'react-icons/fi'
import { sidebarItems } from '@/constants/sidebarItems'
import './Sidebar.css'

/**
 * Primary navigation rail — persists across all authenticated routes
 * inside MainLayout. Supports a collapsed "icon-only" mode for smaller
 * viewports or user preference, driven by local state here (not global
 * context, since it's a pure layout affordance, not app data).
 */
function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside className={`sidebar sidebar-transition ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__brand">
        <span className="sidebar__brand-icon">
          <FiShield />
        </span>
        {!collapsed && (
          <div className="sidebar__brand-text">
            <span className="sidebar__brand-name">Sentinel OS</span>
            <span className="sidebar__brand-tagline">Smart City Console</span>
          </div>
        )}
      </div>

      <nav className="sidebar__nav">
        {sidebarItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar__link-icon">
              <item.icon />
            </span>
            {!collapsed && <span className="sidebar__link-label">{item.label}</span>}
            {!collapsed && item.badge && (
              <span className={`sidebar__link-badge sidebar__link-badge--${item.badge.tone}`}>
                {item.badge.count}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <button
        className="sidebar__collapse-btn"
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <FiChevronsRight /> : <FiChevronsLeft />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </aside>
  )
}

export default Sidebar