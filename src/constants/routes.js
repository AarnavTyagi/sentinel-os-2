import {
  FiGrid,
  FiAlertCircle,
  FiActivity,
  FiUsers,
  FiBarChart2,
  FiSettings,
} from 'react-icons/fi'
import { FaHospital } from 'react-icons/fa'

/**
 * Single source of truth for every authenticated route: path, label,
 * icon, and the page component to render. AppRoutes.jsx maps over this
 * to generate <Route> entries, and MainLayout reads it to resolve the
 * current page's title for the Navbar — so the router and the page
 * title can never drift out of sync with each other.
 *
 * Sidebar does NOT import from here directly — it uses
 * constants/sidebarItems.js instead, which is a deliberately separate
 * (but path-aligned) list, since the sidebar also needs badge counts
 * that don't belong on a routing config.
 */
export const routes = [
  { path: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { path: '/complaints', label: 'Complaints', icon: FiAlertCircle },
  { path: '/traffic', label: 'Traffic', icon: FiActivity },
  { path: '/hospitals', label: 'Hospitals', icon: FaHospital },
  { path: '/citizens', label: 'Citizens', icon: FiUsers },
  { path: '/analytics', label: 'Analytics', icon: FiBarChart2 },
  { path: '/settings', label: 'Settings', icon: FiSettings },
]